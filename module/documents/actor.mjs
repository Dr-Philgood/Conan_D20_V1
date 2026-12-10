import { CONAN } from "../config.mjs";
import { currentClassFeatureName, currentLanguageName, findRegionalOrigin } from "../data/origin-names.mjs";
import { abilityMod, clampNumber } from "../helpers/utils.mjs";
import { createDefaultClassRow, getActorClassRows, getActorClassTotals, normalizeActorClasses } from "../data/common.mjs";
import { CONAN_CLASS_OPTIONS, CONAN_CLASS_SKILLS, CONAN_CUSTOM_CLASS_SKILL_GROUPS } from "../data/classes.mjs";
import { CONAN_CONDITIONS, getDefaultConditionState } from "../data/conditions.mjs";
import { rollFormula } from "../dice/rolls.mjs";
import { calculateEncumbrance } from "../rules/encumbrance.mjs";
import { combatFeatState, FEAT_ADJUSTMENT_TARGETS, featAdjustments, featKey, featRowKey, hasActiveFeat, initialFeatActive, powerAttackDamage } from "../rules/feat-state.mjs";
import { effectiveFeatRows, getAbilityRows } from "../data/ability-rows.mjs";
import { prospectiveAbilitySystem } from "../data/actor-update.mjs";
import { classAbilityHTML, findClassAbility } from "../data/class-features.mjs";
import { getAbilityModifiers } from "../rules/ability-modifiers.mjs";
import { getCombatFury } from "../rules/combat-fury.mjs";
import { FEAT_SKILL_TASKS, getDerivedFeatModifiers } from "../rules/derived-feats.mjs";
import { applicableFeatCircumstances } from "../rules/feat-circumstances.mjs";
import { weaponFeatModifiers } from "../rules/combat-feats.mjs";

// Permanent damage lookup table keyed by the final 2d6 + damage-over-threshold result.
const PERMANENT_DAMAGE_RESULTS = [
  { min: -Infinity, max: -1, key: "noEffect", label: "No Effect" },
  { min: 0, max: 0, key: "minorScar", label: "Minor Scar" },
  { min: 1, max: 3, key: "impressiveScar", label: "Impressive Scar" },
  { min: 4, max: 7, key: "painfulWound", label: "Painful Wound" },
  { min: 8, max: 10, key: "slowlyHealingWound", label: "Slowly Healing Wound" },
  { min: 11, max: 11, key: "hideousScar", label: "Hideous Scar" },
  { min: 12, max: 12, key: "limbDamaged", label: "Limb Damaged" },
  { min: 13, max: 13, key: "agonisingWound", label: "Agonising Wound" },
  { min: 14, max: 14, key: "sensoryOrganDamaged", label: "Sensory Organ Damaged" },
  { min: 15, max: 15, key: "organDamage", label: "Organ Damage" },
  { min: 16, max: 16, key: "excessiveBloodLoss", label: "Excessive Blood Loss" },
  { min: 17, max: 17, key: "limbMaimed", label: "Limb Maimed" },
  { min: 18, max: 18, key: "sensoryOrganMaimed", label: "Sensory Organ Maimed" },
  { min: 19, max: 19, key: "organRupture", label: "Organ Rupture" },
  { min: 20, max: Infinity, key: "headTrauma", label: "Head Trauma" }
];

function getIterativeBabBonuses(baseAttackBonus, step = 5) {
  const bab = clampNumber(baseAttackBonus);
  const attackCount = Math.max(1, Math.min(4, Math.floor((bab - 1) / 5) + 1));
  return Array.from({ length: attackCount }, (_value, index) => bab - index * step);
}

function formatSignedBonus(value) {
  const bonus = clampNumber(value);
  return bonus >= 0 ? `+${bonus}` : `${bonus}`;
}

function getFirstD20Result(roll) {
  const die = roll?.dice?.find((dieTerm) => dieTerm.faces === 20);
  return die?.results?.find((result) => result.active !== false)?.result ?? null;
}

function getCriticalParts(critical) {
  const text = String(critical ?? "").toLowerCase().replace(/\u00d7/g, "x");
  const multiplierMatch = text.match(/x\s*(\d+)/);
  const rangeMatch = text.match(/(\d+)\s*[-\u2013\u2014]\s*20/);

  return {
    threatMin: rangeMatch ? Number(rangeMatch[1]) : 20,
    multiplier: multiplierMatch ? Math.max(1, Number(multiplierMatch[1])) : 2
  };
}

function isRollableDamage(damage) {
  const text = String(damage ?? "").trim();
  return text && !["-", "\u2014"].includes(text);
}

function multiplyDamageFormula(formula, multiplier) {
  const cleanFormula = String(formula ?? "").trim();
  const count = Math.max(1, clampNumber(multiplier));
  return Array.from({ length: count }, () => `(${cleanFormula})`).join(" + ");
}

function parseModifierLimit(value) {
  const text = String(value ?? "").trim();
  if (!text || text === "-" || text === "\u2014") return null;
  const parsed = Number(text.replace("+", ""));
  return Number.isFinite(parsed) ? parsed : null;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function trackerNotesText(html) {
  // The Item editor stores HTML, while the actor's tracker uses a plain textarea.
  const template = document.createElement("template");
  template.innerHTML = html ?? "";
  for (const cell of template.content.querySelectorAll("tr > :is(th, td) + :is(th, td)")) {
    cell.before(" | ");
  }
  for (const element of template.content.querySelectorAll("br, hr, p, div, li, tr, h1, h2, h3, h4, h5, h6")) {
    element.after("\n");
  }
  return template.content.textContent.trim();
}

function getRollTooltip(roll) {
  const dieResults = (roll?.dice ?? [])
    .map((die) => {
      const results = (die.results ?? [])
        .filter((result) => result.active !== false)
        .map((result) => result.result)
        .join(", ");
      return results ? `d${die.faces}: ${results}` : "";
    })
    .filter(Boolean);

  return [roll?.formula, ...dieResults, `Total: ${roll?.total ?? ""}`].filter(Boolean).join("\n");
}

function legacySkillBonus(skills, key) {
  const skill = skills?.[key];
  if (!skill) return 0;
  return clampNumber(skill.ranks) + clampNumber(skill.misc);
}

function getActorClassSkillSets(classRows = []) {
  const skills = new Set();
  const customGroups = new Set();

  for (const classRow of classRows) {
    for (const skillKey of CONAN_CLASS_SKILLS[classRow.classKey] ?? []) skills.add(skillKey);
    for (const group of CONAN_CUSTOM_CLASS_SKILL_GROUPS[classRow.classKey] ?? []) customGroups.add(group);
  }

  return { skills, customGroups };
}

function getActiveConditionModifiers(conditions = {}) {
  const mods = {
    abilities: { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0 },
    abilityChecks: 0,
    attacks: 0,
    meleeAttack: 0,
    rangedAttack: 0,
    weaponDamage: 0,
    saves: 0,
    skillsAll: 0,
    skills: {},
    strengthDexteritySkills: 0,
    defense: 0,
    dodge: 0,
    parry: 0,
    initiative: 0,
    halfSpeed: false,
    ignoreDexDefense: false,
    disableDefenses: false,
    notes: []
  };

  for (const [key, active] of Object.entries(conditions ?? {})) {
    if (!active) continue;
    const condition = CONAN_CONDITIONS[key];
    const effects = condition?.effects ?? {};
    if (!condition) continue;

    for (const [abilityKey, value] of Object.entries(effects.abilities ?? {})) {
      mods.abilities[abilityKey] = clampNumber(mods.abilities[abilityKey]) + clampNumber(value);
    }
    for (const [skillKey, value] of Object.entries(effects.skills ?? {})) {
      mods.skills[skillKey] = clampNumber(mods.skills[skillKey]) + clampNumber(value);
    }

    mods.abilityChecks += clampNumber(effects.abilityChecks);
    mods.attacks += clampNumber(effects.attacks);
    mods.meleeAttack += clampNumber(effects.meleeAttack);
    mods.rangedAttack += clampNumber(effects.rangedAttack);
    mods.weaponDamage += clampNumber(effects.weaponDamage);
    mods.saves += clampNumber(effects.saves);
    mods.skillsAll += clampNumber(effects.skillsAll);
    mods.strengthDexteritySkills += clampNumber(effects.strengthDexteritySkills);
    mods.defense += clampNumber(effects.defense);
    mods.dodge += clampNumber(effects.dodge);
    mods.parry += clampNumber(effects.parry);
    mods.initiative += clampNumber(effects.initiative);
    mods.halfSpeed ||= Boolean(effects.halfSpeed);
    mods.ignoreDexDefense ||= Boolean(effects.ignoreDexDefense);
    mods.disableDefenses ||= Boolean(effects.disableDefenses);
    mods.notes.push({ key, label: condition.label, summary: condition.summary });
  }

  return mods;
}

function normalizeRulesName(value) {
  return String(value ?? "").toLowerCase().replace(/[^a-z0-9]+/g, "");
}

function chooseFeatRollOption(title, prompt, choices) {
  return new Promise(resolve => {
    const options = Object.entries(choices).map(([key, label]) =>
      `<option value="${escapeHtml(key)}">${escapeHtml(label)}</option>`).join("");
    new Dialog({
      title,
      content: `<label>${escapeHtml(prompt)} <select name="feat-roll-choice">${options}</select></label>`,
      buttons: {
        roll: { label: "Roll", callback: html => resolve(html.find('[name="feat-roll-choice"]').val()) },
        cancel: { label: "Cancel", callback: () => resolve(null) }
      },
      default: "roll",
      close: () => resolve(null)
    }).render(true);
  });
}

async function rollCircumstances(title, options, existingBonuses = {}) {
  if (!options.length) return { bonus: 0, label: "" };
  return new Promise(resolve => {
    const groups = new Map();
    for (const [index, option] of options.entries()) {
      if (!groups.has(option.feat)) groups.set(option.feat, []);
      groups.get(option.feat).push(index);
    }
    const choices = [...groups.values()].map(indices => {
      const type = indices.length === 1 ? "checkbox" : "radio";
      const name = "feat-choice-" + indices[0];
      const lines = indices.map(index => {
        const option = options[index];
        return `<label style="display:block"><input type="${type}" name="${name}" value="${index}"> ${escapeHtml(option.feat)} ${formatSignedBonus(option.value)} · ${escapeHtml(option.label)}</label>`;
      });
      if (type === "radio") lines.unshift(`<label style="display:block"><input type="radio" name="${name}" value="-1" checked> No modifier from ${escapeHtml(options[indices[0]].feat)}</label>`);
      return lines.join("");
    }).join("");
    new Dialog({
      title, content: `<fieldset><legend>Which conditions apply to this roll?</legend>${choices}</fieldset>`,
      buttons: {
        roll: { label: "Roll", callback: html => {
          const selected = Array.from(html.find("input:checked"), input => options[Number(input.value)]).filter(Boolean);
          // Use only the highest positive bonus of each non-stacking type, including bonuses already on the sheet.
          const byType = new Map();
          for (const option of selected) {
            const stacks = !option.type || ["untyped", "dodge", "circumstance"].includes(option.type);
            const key = option.value < 0 || stacks ? option.feat : option.type;
            const prev = byType.get(key);
            if (!prev || option.value > prev.value) byType.set(key, option);
          }
          const applied = [...byType.entries()].map(([key, option]) => ({
            ...option, value: existingBonuses[key] ? Math.max(0, option.value - existingBonuses[key]) : option.value
          })).filter(option => option.value !== 0);
          resolve({ bonus: applied.reduce((total, option) => total + option.value, 0),
            label: applied.map(option => option.feat + " " + formatSignedBonus(option.value)).join(", ") });
        } },
        cancel: { label: "Cancel", callback: () => resolve(null) }
      },
      default: "roll", close: () => resolve(null)
    }).render(true);
  });
}

function legacyFeatPath(row) {
  return {
    toughness: "system.combat.featToggles.toughness.ranks",
    powerattack: "system.combat.featToggles.powerAttack.active",
    pointblankshot: "system.combat.featToggles.pointBlankShot.active",
    rapidshot: "system.combat.featToggles.rapidShot.active"
  }[featRowKey(row)];
}

function mergeBonusTypes(...sources) {
  const result = {};
  for (const source of sources) {
    for (const [type, value] of Object.entries(source)) result[type] = Math.max(result[type] ?? 0, value);
  }
  return result;
}

function incrementalBonus(mods, target, alreadyIncluded = {}, item) {
  const overlap = Object.entries(mods.typedBonuses(target, item)).reduce((total, [type, bonus]) =>
    total + Math.min(bonus, alreadyIncluded[type] ?? 0), 0);
  return mods.bonus(target, item) - overlap;
}

function customSkillTarget(group, name) {
  const family = { knowledge: "knowledge", performs: "perform", crafts: "craft", professions: "profession", others: "" }[group] ?? "";
  let words = String(name ?? "").match(/[A-Za-z0-9]+/g) ?? [];
  if (words[0]?.toLowerCase() === family) words = words.slice(1);
  const suffix = words.map(word => word[0].toUpperCase() + word.slice(1).toLowerCase()).join("");
  return "skill." + (family || suffix[0]?.toLowerCase() || "") + (family ? suffix : suffix.slice(1));
}

export class ConanActor extends Actor {
  async _preUpdate(changes, options, user) {
    const result = await super._preUpdate(changes, options, user);
    if (result === false) return false;
    const patch = changes.system;
    if (!patch || !["feats", "abilitySettings", "classes", "details"].some(key => key in patch)) return result;
    const before = this.toObject().system;
    const after = prospectiveAbilitySystem(before, patch);
    const temporaryHp = system => {
      const abilities = getAbilityRows(system);
      const fury = getCombatFury(effectiveFeatRows(system.feats, abilities), abilities);
      const level = Math.max(getActorClassTotals(system.classes, this.type).level || 0, system.details?.level || 0);
      return level * fury.con / 2;
    };
    const grant = temporaryHp(after);
    if (temporaryHp(before) === grant) return result;
    // Award temporary Constitution HP exactly once. Subtract the actual grant on expiry;
    // actors imported with an already-active row may never have received it.
    const previous = this.system.combat.featToggles?.fightingMadnessHp ?? 0;
    const current = changes.system.combat?.hp?.value ?? this.system.combat.hp.value;
    foundry.utils.setProperty(changes, "system.combat.hp.value", Number(current) + grant - previous);
    foundry.utils.setProperty(changes, "system.combat.featToggles.fightingMadnessHp", grant);
    return result;
  }

  prepareDerivedData() {
    super.prepareDerivedData();

    const system = this.system;

    // Normalize editable class rows before derived stats read from them.
    system.classes = normalizeActorClasses(system.classes, this.type);
    const classSkillSets = getActorClassSkillSets(system.classes);
    system.conditions = { ...getDefaultConditionState(), ...(system.conditions ?? {}) };
    const conditionMods = getActiveConditionModifiers(system.conditions);
    const classTotals = this.getClassTotals();
    // Older feat rows defaulted to Active even when their Combat switch was off.
    // Present the old switch state until the player explicitly toggles the owned row.
    for (const row of system.feats ?? []) {
      if (!row.ruleName && !row.activationInitialized && row.active !== false) {
        row.active = initialFeatActive({ name: row.name, system: row }, system);
      }
    }
    const abilityRows = getAbilityRows(system);
    const featRules = this._featRules = {
      feats: effectiveFeatRows(system.feats, abilityRows), classes: system.classes, skills: system.skills,
      combat: system.combat, details: system.details, conditions: system.conditions
    };
    const stance = combatFeatState(featRules, classTotals.bab);
    const equippedArmor = this.items.filter(item => item.type === "armor" && item.system.equipped);
    const featMods = getDerivedFeatModifiers(featRules, equippedArmor);
    const fury = this._fury = getCombatFury(featRules.feats, abilityRows);
    if (fury.active) stance.expertise = 0;

    // Ability modifiers are derived from ability scores every prepare cycle.
    for (const [abilityKey, ability] of Object.entries(system.abilities)) {
      const madness = fury[abilityKey] ?? 0;
      ability.mod = abilityMod(clampNumber(ability.value) + clampNumber(conditionMods.abilities[abilityKey]) + madness);
    }

    // Massive damage is Constitution; permanent damage uses Constitution plus STR and DEX modifiers.
    system.combat.massiveDamage ??= { total: 0 };
    system.combat.massiveDamage.total = clampNumber(system.abilities.con.value) + fury.con;
    system.combat.threshold.total =
      clampNumber(system.abilities.con.value) + fury.con +
      clampNumber(system.abilities.str.mod) +
      clampNumber(system.abilities.dex.mod);

    const abilityMods = this._abilityModifiers = getAbilityModifiers(abilityRows, { system, equippedArmor, furyActive: fury.active });
    const adjustments = this._rollAdjustments = featAdjustments([...(system.feats ?? []), ...abilityRows]);
    for (const target of Object.keys(FEAT_ADJUSTMENT_TARGETS)) {
      adjustments[target] = (adjustments[target] ?? 0) + incrementalBonus(abilityMods, target, this._featBonusTypes(target));
    }
    const injuryMods = this._getInjuryModifiers();
    const hpRolled = system.classes.reduce((sum, row) => sum + clampNumber(row.hpRolled), 0);
    const hpLevel = Math.max(clampNumber(system.details.level), clampNumber(classTotals.level));
    const toughnessHp = stance.ownsToughness ? (stance.toughness ? Math.min(10, hpLevel) : 0) : stance.legacyToughness;
    system.combat.hp.max = Math.max(0, hpRolled + clampNumber(system.abilities.con.mod) * hpLevel + toughnessHp + (adjustments["hp.max"] ?? 0));

    // Base save and attack values come from the class progression table.
    if (system.saves?.fort) system.saves.fort.base = clampNumber(classTotals.fort);
    if (system.saves?.ref) system.saves.ref.base = clampNumber(classTotals.ref);
    if (system.saves?.will) system.saves.will.base = clampNumber(classTotals.will);

    if (system.combat?.attack?.melee) {
      system.combat.attack.melee.base = clampNumber(classTotals.bab);
    }

    if (system.combat?.attack?.ranged) {
      system.combat.attack.ranged.base = clampNumber(classTotals.bab);
    }

    if (system.combat?.dodge) {
      system.combat.dodge.base = 10 + clampNumber(classTotals.dodge);
    }

    if (system.combat?.parry) {
      system.combat.parry.base = 10 + clampNumber(classTotals.parry);
    }

    if (system.combat?.magicAttack) {
      system.combat.magicAttack.base = clampNumber(classTotals.magicAttack);
      system.combat.magicAttack.total =
        clampNumber(system.combat.magicAttack.base) +
        clampNumber(system.combat.magicAttack.misc) + (adjustments.magicAttack ?? 0) +
        clampNumber(system.abilities.cha?.mod);
    }

    this._prepareSorceryDifficulties();

    system.resources ??= {};
    system.resources.wealth ??= { gold: 0, silver: 0, copper: 0, totalSilver: 0, notes: "" };
    system.resources.wealth.totalSilver =
      (clampNumber(system.resources.wealth.gold) * 10) +
      clampNumber(system.resources.wealth.silver) +
      (clampNumber(system.resources.wealth.copper) / 10);

    // Total saving throws combine class base, misc bonus, ability modifier, and injuries.
    for (const [key, save] of Object.entries(system.saves)) {
      const abilityKey = save.ability || CONAN.saves[key]?.ability;
      const mod = system.abilities[abilityKey]?.mod ?? 0;
      const extraFort = key === "fort" ? injuryMods.fortitude : 0;
      save.total =
        clampNumber(save.base) +
        clampNumber(save.misc) +
        clampNumber(mod) +
        clampNumber(extraFort) +
        clampNumber(conditionMods.saves) + (featMods.saves[key] ?? 0) +
        (adjustments["save." + key] ?? 0) + (key === "will" ? fury.will : 0);
    }

    // Equipped armor contributes both damage reduction and armor check penalty.

    const armorPenalty = equippedArmor.reduce((sum, item) => {
      const value = clampNumber(item.system.armorPenalty);
      return sum + (value > 0 ? -value : value);
    }, 0);
    const armorMaxDexLimits = equippedArmor
      .map((item) => parseModifierLimit(item.system.maxDexBonus))
      .filter((value) => value !== null);
    const armorMaxDex = armorMaxDexLimits.length ? Math.min(...armorMaxDexLimits) : null;

    const armorDr = equippedArmor.reduce(
      (sum, item) => sum + clampNumber(item.system.damageReduction),
      0
    );

    if (system.movement?.encumbrance) {
      const carriedWeight = this.items.reduce((sum, item) => {
        const quantity = item.type === "gear" ? clampNumber(item.system.quantity, 1) : 1;
        const weight = item.system.weight;
        return sum + (clampNumber(weight) * quantity);
      }, 0);
      const encumbrance = calculateEncumbrance({
        strength: clampNumber(system.abilities.str.value) + clampNumber(conditionMods.abilities.str) + fury.str,
        carriedWeight,
        baseSpeed: clampNumber(system.movement?.speed?.base) + abilityMods.bonus("baseSpeed")
      });

      system.movement.encumbrance.current = encumbrance.current;
      system.movement.encumbrance.light = encumbrance.light;
      system.movement.encumbrance.medium = encumbrance.medium;
      system.movement.encumbrance.heavy = encumbrance.heavy;
      system.movement.encumbrance.load = encumbrance.load;
      system.movement.encumbrance.maxDex = encumbrance.maxDex === null ? "" : `+${encumbrance.maxDex}`;
      system.movement.encumbrance.checkPenalty = encumbrance.checkPenalty;
      const movementFeat = featMods.movement(encumbrance.load);
      system.movement.encumbrance.speed = movementFeat.speed
        ? calculateEncumbrance({ strength: clampNumber(system.abilities.str.value) + clampNumber(conditionMods.abilities.str) + fury.str,
          carriedWeight, baseSpeed: clampNumber(system.movement.speed.base) + abilityMods.bonus("baseSpeed") + movementFeat.speed }).speed
        : encumbrance.speed;
      system.movement.encumbrance.runMultiplier = movementFeat.runMultiplier ?? encumbrance.runMultiplier;
      system.movement.encumbrance.liftOverhead = encumbrance.liftOverhead;
      system.movement.encumbrance.liftOffGround = encumbrance.liftOffGround;
      system.movement.encumbrance.pushDrag = encumbrance.pushDrag;
    }

    const loadPenalty = clampNumber(system.movement?.encumbrance?.checkPenalty);
    system.combat.armorCheckPenalty = Math.min(armorPenalty, loadPenalty);
    system.combat.damageReduction.armor = armorDr;
    system.combat.damageReduction.total =
      clampNumber(system.combat.damageReduction.armor) +
      clampNumber(system.combat.damageReduction.misc) + featMods.dr + (adjustments.dr ?? 0);

    if (system.movement?.speed) {
      const armorSpeed = Math.max(
        0,
        clampNumber(system.movement.speed.base) + abilityMods.bonus("baseSpeed") + featMods.movement(system.movement.encumbrance?.load).speed + clampNumber(system.movement.speed.armor)
      );
      const encumbranceSpeed = clampNumber(system.movement?.encumbrance?.speed, armorSpeed);
      const speedTotal = Math.max(
        0,
        Math.min(armorSpeed, encumbranceSpeed) + clampNumber(system.movement.speed.misc) + (adjustments.speed ?? 0) + fury.speed
      );
      system.movement.speed.total = conditionMods.halfSpeed ? Math.floor(speedTotal / 2) : speedTotal;
    }

    // Final combat numbers shown on the overview tab.
    const loadMaxDex = parseModifierLimit(system.movement?.encumbrance?.maxDex);
    const maxDexLimits = [armorMaxDex, loadMaxDex].filter((value) => value !== null);
    const maxDex = maxDexLimits.length ? Math.min(...maxDexLimits) : null;
    const dexMod = clampNumber(system.abilities.dex.mod);
    const cappedDexMod = maxDex === null ? dexMod : Math.min(dexMod, maxDex);
    const dexDefenseMod = conditionMods.ignoreDexDefense
      ? Math.min(0, clampNumber(system.abilities.dex.mod))
      : cappedDexMod;

    const lightFooted = featMods.lightFooted(system.movement?.encumbrance?.current ?? 0);
    system.combat.dodge.total = conditionMods.disableDefenses
      ? 0
      : clampNumber(system.combat.dodge.base) +
        clampNumber(system.combat.dodge.misc) +
        dexDefenseMod +
        clampNumber(injuryMods.dodge) +
        clampNumber(conditionMods.defense) +
        clampNumber(conditionMods.dodge) + (conditionMods.ignoreDexDefense ? 0 : featMods.dodge + lightFooted) + stance.expertise - stance.reckless +
        (adjustments.dodge ?? 0) + fury.dodge;

    system.combat.parry.total = conditionMods.disableDefenses
      ? 0
      : clampNumber(system.combat.parry.base) +
        clampNumber(system.combat.parry.misc) +
        clampNumber(system.abilities.str.mod) +
        clampNumber(conditionMods.defense) +
        clampNumber(conditionMods.parry) + featMods.parry + stance.expertise - stance.reckless +
        (adjustments.parry ?? 0) + fury.parry;

    system.combat.initiative.total =
      clampNumber(system.abilities.dex.mod) +
      clampNumber(system.combat.initiative.misc) +
      clampNumber(conditionMods.initiative) + featMods.initiative + (adjustments.initiative ?? 0);

    system.combat.attack.melee.total =
      clampNumber(system.combat.attack.melee.base) +
      clampNumber(system.combat.attack.melee.misc) +
      clampNumber(system.abilities.str.mod) +
      clampNumber(injuryMods.allAttacks) +
      clampNumber(injuryMods.meleeAttack) -
      stance.powerAttack - stance.expertise + (adjustments["attack.melee"] ?? 0) +
      clampNumber(conditionMods.attacks) +
      clampNumber(conditionMods.meleeAttack);

    system.combat.attack.ranged.total =
      clampNumber(system.combat.attack.ranged.base) +
      clampNumber(system.combat.attack.ranged.misc) +
      clampNumber(system.abilities.dex.mod) +
      clampNumber(injuryMods.allAttacks) +
      clampNumber(injuryMods.rangedAttack) +
      (adjustments["attack.ranged"] ?? 0) +
      clampNumber(conditionMods.attacks) +
      clampNumber(conditionMods.rangedAttack);

    // Skill totals combine ranks, misc, ability, armor penalty, and injury modifiers.
    for (const [key, skill] of Object.entries(system.skills)) {
      skill.classSkill = classSkillSets.skills.has(key) || featMods.classSkills.has(key);
      const abilityKey = skill.keyAbility || CONAN.skills[key]?.ability;
      const abilityValue = system.abilities[abilityKey]?.mod ?? 0;
      const armorCheckPenalty = skill.armorCheck
        ? system.combat.armorCheckPenalty * (Number(skill.armorCheckMultiplier) || 1)
        : 0;

      let extra =
        clampNumber(injuryMods.allSkills) +
        clampNumber(conditionMods.skillsAll) +
        clampNumber(conditionMods.skills[key]);
      if (["str", "dex"].includes(abilityKey)) extra += clampNumber(conditionMods.strengthDexteritySkills);

      if (key === "diplomacy") {
        extra +=
          clampNumber(injuryMods.diplomacy) +
          clampNumber(injuryMods.gatherInformation) +
          clampNumber(injuryMods.speech) +
          legacySkillBonus(system.skills, "gatherInformation");
      }
      if (key === "disguise") extra += clampNumber(injuryMods.disguise);
      if (key === "intimidate") extra += clampNumber(injuryMods.intimidate) + clampNumber(injuryMods.speech);
      if (key === "acrobatics") {
        extra += clampNumber(injuryMods.balance) + legacySkillBonus(system.skills, "jump");
      }
      if (key === "perception") {
        extra +=
          clampNumber(injuryMods.listen) +
          clampNumber(injuryMods.search) +
          clampNumber(injuryMods.spot) +
          legacySkillBonus(system.skills, "search");
      }
      if (key === "bluff" || key === "handleAnimal" || key === "challenge") extra += clampNumber(injuryMods.speech);
      if (key === "stealth") extra += lightFooted;

      skill.total =
        clampNumber(skill.ranks) +
        clampNumber(skill.misc) +
        clampNumber(abilityValue) +
        clampNumber(armorCheckPenalty) +
        extra + featMods.skillBonus(key, CONAN.skills[key]?.label) + (adjustments["skill." + key] ?? 0);
    }

    this._prepareCustomSkills(featMods);
  }

  _prepareCustomSkills(featMods) {
    // Custom skill families follow the same total pattern as core skills.
    const groups = ["professions", "crafts", "performs", "knowledge", "others"];
    const injuryMods = this._getInjuryModifiers();
    const classSkillSets = getActorClassSkillSets(this.system.classes);

    for (const group of groups) {
      const entries = this.system.customSkills?.[group] ?? [];
      for (const entry of entries) {
        entry.classSkill = classSkillSets.customGroups.has(group);
        const abilityModValue = this.system.abilities[entry.keyAbility]?.mod ?? 0;
        const armorCheckPenalty = entry.armorCheck ? this.system.combat.armorCheckPenalty : 0;
        let extra = 0;

        if (group === "performs") extra += clampNumber(injuryMods.perform) + clampNumber(injuryMods.speech);

        entry.total =
          clampNumber(entry.ranks) +
          clampNumber(entry.misc) +
          clampNumber(abilityModValue) +
          clampNumber(armorCheckPenalty) +
          extra + featMods.skillBonus(group, entry.name) + this._abilityModifiers.bonus(customSkillTarget(group, entry.name));
      }
    }
  }

  _hasActiveFeat(featName) {
    return hasActiveFeat(this._featRules?.feats ?? this.system.feats, featName);
  }

  _featBonusTypes(target) {
    if (target === "save.will" && this._fury?.active) return { morale: this._fury.will };
    if (target === "skill.senseMotive" && this._hasActiveFeat("Snap Judgement")) {
      const noble = this.system.classes?.some(row => row.classKey === "noble" && row.level > 0);
      return { competence: noble || this._hasActiveFeat("Noble Blood") ? 6 : 4 };
    }
    return {};
  }

  _existingBonusTypes(target, item) {
    return mergeBonusTypes(this._featBonusTypes(target), this._abilityModifiers.typedBonuses(target, item));
  }

  _rollConditions(target, item) {
    return [...applicableFeatCircumstances(this._featRules, target), ...this._abilityModifiers.circumstances(target, item)];
  }

  _getSorceryStyleMagicAttackBonus(style) {
    if (this._fury?.active) return 0;
    const normalizedStyle = normalizeRulesName(style);
    let bonus = 0;

    if (normalizedStyle === "curses" && this._hasActiveFeat("Hexer")) bonus += 2;
    if (normalizedStyle === "summoning" && this._hasActiveFeat("Summoner")) bonus += 2;

    return bonus;
  }

  _getSorceryDifficultyParts(entry = {}) {
    const magicAttackTotal = clampNumber(this.system.combat?.magicAttack?.total);
    const styleBonus = this._getSorceryStyleMagicAttackBonus(entry.style);
    const range = String(entry.range ?? "").split("(")[0].trim().toLowerCase();
    const deliveryFeat = { "evil eye": "Improved Evil Eye", touch: "Touch of Power" }[range];
    const rangeBonus = deliveryFeat && this._hasActiveFeat(deliveryFeat) && !this._fury?.active ? 1 : 0;
    const total = magicAttackTotal + styleBonus + rangeBonus;
    const bonuses = [];

    if (styleBonus && normalizeRulesName(entry.style) === "curses") bonuses.push("Hexer +2");
    if (styleBonus && normalizeRulesName(entry.style) === "summoning") bonuses.push("Summoner +2");
    if (rangeBonus) bonuses.push(`${deliveryFeat} +1`);

    return {
      total,
      formula: `1d20 ${formatSignedBonus(total)}`,
      label: bonuses.length
        ? `Magic Attack ${formatSignedBonus(magicAttackTotal)}, ${bonuses.join(", ")}`
        : `Magic Attack ${formatSignedBonus(magicAttackTotal)}`
    };
  }

  _getTargetDefenseSummary() {
    const targets = [...(game.user?.targets ?? [])];
    if (targets.length !== 1) return null;

    const target = targets[0];
    const actor = target.actor;
    if (!actor?.system?.combat) return null;

    return {
      name: target.name ?? actor.name,
      dodge: clampNumber(actor.system.combat.dodge?.total),
      parry: clampNumber(actor.system.combat.parry?.total)
    };
  }

  _prepareSorceryDifficulties() {
    for (const group of ["spells", "rituals"]) {
      for (const entry of this.system.sorcery?.[group] ?? []) {
        const difficulty = this._getSorceryDifficultyParts(entry);
        entry.difficulty = `${difficulty.formula} (${difficulty.label})`;
      }
    }
  }

  _getInjuryModifiers() {
    // Collapse active injury penalty objects into one modifier set.
    const totals = {
      allAttacks: 0,
      allSkills: 0,
      meleeAttack: 0,
      meleeDamage: 0,
      rangedAttack: 0,
      dodge: 0,
      fortitude: 0,
      diplomacy: 0,
      disguise: 0,
      gatherInformation: 0,
      perform: 0,
      intimidate: 0,
      balance: 0,
      listen: 0,
      search: 0,
      spot: 0,
      speech: 0
    };

    for (const injury of this.system.injuries ?? []) {
      if (!injury.active) continue;
      for (const [key, value] of Object.entries(injury.penalties ?? {})) {
        if (key === "gatherInformation" && clampNumber(injury.penalties.diplomacy)) continue;
        if (key === "search" && clampNumber(injury.penalties.spot)) continue;
        totals[key] = clampNumber(totals[key]) + clampNumber(value);
      }
    }

    return totals;
  }

  getRollData() {
    // Add a clone of system data so formulas can safely reference actor stats.
    const data = super.getRollData();
    data.system = foundry.utils.deepClone(this.system);
    return data;
  }

  async rollAbility(abilityKey) {
    // Roll a basic d20 ability check.
    const ability = this.system.abilities[abilityKey];
    if (!ability) return null;

    const label = game.i18n.localize(CONAN.abilities[abilityKey].label);
    const conditionMods = getActiveConditionModifiers(this.system.conditions);
    const key = "check." + abilityKey;
    const context = await rollCircumstances(label, this._rollConditions(key), this._existingBonusTypes(key));
    if (!context) return null;
    return rollFormula({
      actor: this,
      formula: `1d20 + ${clampNumber(ability.mod) + clampNumber(conditionMods.abilityChecks) + (this._rollAdjustments[key] ?? 0) + context.bonus}`,
      flavor: `${label} Check${context.label ? " · " + context.label : ""}`
    });
  }

  async rollSave(saveKey) {
    // Roll a d20 saving throw using the prepared total.
    const save = this.system.saves[saveKey];
    if (!save) return null;

    const label = game.i18n.localize(CONAN.saves[saveKey].label);
    const target = "save." + saveKey;
    const context = await rollCircumstances(label, this._rollConditions(target), this._existingBonusTypes(target));
    if (!context) return null;
    return rollFormula({
      actor: this,
      formula: `1d20 + ${save.total + context.bonus}`,
      flavor: `${label} Save${context.label ? " · " + context.label : ""}`
    });
  }

  async rollSkill(skillKey) {
    // Roll one of the built-in skills from the skills tab.
    const skill = this.system.skills[skillKey];
    if (!skill) return null;

    const label = CONAN.skills[skillKey]?.label ?? skillKey;
    const armor = this.items.filter(item => item.type === "armor" && item.system.equipped);
    const mods = getDerivedFeatModifiers(this._featRules, armor);
    const tasks = FEAT_SKILL_TASKS[skillKey] ?? {};
    let bonus = 0;
    let taskLabel = "";
    const target = "skill." + skillKey;
    let existing = this._existingBonusTypes(target);
    let circumstanceOptions = this._rollConditions(target);
    if (Object.keys(tasks).some(key => mods.skillTaskBonus(skillKey, key) ||
        this._abilityModifiers.bonus("task." + skillKey + "." + key) ||
        this._rollConditions("task." + skillKey + "." + key).length)) {
      const chosen = await chooseFeatRollOption(label, "Which task is this check for?", { ...tasks, other: "Other use" });
      if (!chosen) return null;
      bonus = chosen === "other" ? 0 : mods.skillTaskBonus(skillKey, chosen);
      taskLabel = chosen === "other" ? "" : ` (${tasks[chosen]})`;
      const task = "task." + skillKey + "." + chosen;
      bonus += incrementalBonus(this._abilityModifiers, task, existing);
      existing = mergeBonusTypes(existing, this._existingBonusTypes(task));
      circumstanceOptions = circumstanceOptions.concat(this._rollConditions(task));
    }
    const context = await rollCircumstances(label, circumstanceOptions, existing);
    if (!context) return null;
    return rollFormula({
      actor: this,
      formula: `1d20 + ${skill.total + bonus + context.bonus}`,
      flavor: `${label}${taskLabel} Skill Check${context.label ? " · " + context.label : ""}`
    });
  }

  async rollCustomSkill(group, skillId) {
    // Roll a user-created skill-family entry.
    const entry = (this.system.customSkills?.[group] ?? []).find((s) => s.id === skillId);
    if (!entry) return null;

    const groupLabel = {
      professions: "Profession",
      crafts: "Craft",
      performs: "Perform",
      knowledge: "Knowledge",
      others: "Skill"
    }[group] ?? "Skill";

    const label = `${groupLabel} (${entry.name || "Unnamed"})`;
    const specialty = String(entry.name || "").replace(/^knowledge\s*\(/i, "").replace(/\)$/, "").trim();
    const target = group === "knowledge" ? "skill.knowledge" + specialty.replace(/^./, c => c.toUpperCase()).replace(/\s+/g, "") : "skill." + groupLabel.toLowerCase();
    const specialtyTarget = customSkillTarget(group, entry.name);
    const options = [...applicableFeatCircumstances(this._featRules, target), ...this._abilityModifiers.circumstances(specialtyTarget)];
    const context = await rollCircumstances(label, options, this._existingBonusTypes(specialtyTarget));
    if (!context) return null;

    return rollFormula({
      actor: this,
      formula: `1d20 + ${clampNumber(entry.total) + context.bonus}`,
      flavor: `${label} Skill Check${context.label ? " · " + context.label : ""}`
    });
  }

  async addCustomSkill(group) {
    // Add a blank custom skill row with the default ability for its group.
    const path = `system.customSkills.${group}`;
    const entries = foundry.utils.deepClone(foundry.utils.getProperty(this, path) ?? []);
    entries.push({
      id: foundry.utils.randomID(),
      name: "",
      keyAbility: group === "professions" ? "wis" : group === "performs" ? "cha" : "int",
      ranks: 0,
      misc: 0,
      classSkill: false,
      pinned: false,
      armorCheck: false,
      trainedOnly: false,
      total: 0
    });
    return this.update({ [path]: entries });
  }

  async addSorceryEntry(group) {
    // Add one blank row to a sorcery list such as styles, spells, or rituals.
    const path = `system.sorcery.${group}`;
    const entries = foundry.utils.deepClone(foundry.utils.getProperty(this, path) ?? []);
    entries.push({
      id: foundry.utils.randomID(),
      name: "",
      style: "",
      source: "",
      ppCost: "",
      castingTime: "",
      range: "",
      duration: "",
      components: "",
      castingCheck: "",
      difficulty: "",
      prepared: false,
      notes: ""
    });
    return this.update({ [path]: entries });
  }

  async addSorceryItem(item) {
    // Convert a dropped Sorcery compendium item into the matching actor sorcery tracker row.
    if (!item || item.type !== "sorcery") return null;

    const category = item.system.category || "spell";
    const group =
      category === "style"
        ? "styles"
        : category === "ritual"
          ? "rituals"
          : category === "component"
            ? "components"
            : category === "sacrifice"
              ? "sacrifices"
              : "spells";
    const path = `system.sorcery.${group}`;
    const entries = foundry.utils.deepClone(foundry.utils.getProperty(this, path) ?? []);

    const style = item.system.style ?? "";
    if (entries.some((entry) => entry.name === item.name && (category === "style" || (entry.style ?? "") === style))) {
      ui.notifications?.info(`${item.name} is already on ${this.name}'s sorcery tab.`);
      return null;
    }

    const requirements = trackerNotesText(item.system.requirements);
    const notes = [
      trackerNotesText(item.system.description),
      requirements && `Requirements\n${requirements}`,
      trackerNotesText(item.system.notes)
    ].filter(Boolean).join("\n\n");

    entries.push({
      id: foundry.utils.randomID(),
      name: item.name,
      style,
      source: item.system.source ?? "",
      ppCost: item.system.ppCost ?? "",
      castingTime: item.system.castingTime ?? "",
      range: item.system.range ?? "",
      duration: item.system.duration ?? "",
      components: item.system.components ?? "",
      castingCheck: item.system.difficulty ?? "",
      difficulty: item.system.difficulty ?? "",
      prepared: item.system.prepared ?? false,
      notes
    });

    await this.update({ [path]: entries });
    ui.notifications?.info(`${item.name} added to ${this.name}'s sorcery tab.`);
    return entries.at(-1);
  }

  async addFeatItem(item) {
    // Convert a dropped Feat compendium item into a Feats tab tracker row.
    if (!item || item.type !== "feat") return null;

    const path = "system.feats";
    const entries = foundry.utils.deepClone(foundry.utils.getProperty(this, path) ?? []);

    const source = item.system.source ?? "";
    const repeatable = item.system.repeatable ?? false;
    const nameKey = normalizeRulesName(item.name);
    if (!repeatable && entries.some((entry) =>
      featRowKey(entry) === nameKey && (!entry.source || entry.source === source || item.pack === "conan.feats")
    )) {
      ui.notifications?.info(`${item.name} is already on ${this.name}'s feats tab.`);
      return null;
    }

    const noteSections = [trackerNotesText(item.system.description)];
    for (const [field, label] of [["benefit", "Benefit"], ["normal", "Normal"], ["special", "Special"]]) {
      const text = trackerNotesText(item.system[field]);
      if (text) noteSections.push(`${label}\n${text}`);
    }

    entries.push({
      id: foundry.utils.randomID(),
      name: item.name,
      type: item.system.category ?? "General",
      source,
      level: 0,
      bonus: item.system.prerequisites ?? "",
      soldierBonus: item.system.soldierBonus ?? false,
      repeatable,
      ruleName: item.pack === "conan.feats" ? item.name : "",
      activationInitialized: true,
      selection: "",
      active: initialFeatActive(item, this.system),
      notes: noteSections.filter(Boolean).join("\n\n")
    });

    const legacyPath = legacyFeatPath(entries.at(-1));
    const update = { [path]: entries };
    if (legacyPath) update[legacyPath] = nameKey === "toughness" ? 0 : false;
    await this.update(update);
    ui.notifications?.info(`${item.name} added to ${this.name}'s feats tab.`);
    return entries.at(-1);
  }

  async applyRegionalOrigin(origin, source) {
    const known = findRegionalOrigin(origin?.name);
    const name = known?.name ?? origin?.name ?? "";
    const language = currentLanguageName(origin?.primaryLanguage ?? known?.primaryLanguage ?? "");
    const favored = new Set(origin?.favoredClasses ?? known?.favoredClasses ?? []);
    const classes = foundry.utils.deepClone(this.system.classes ?? []);
    const update = {
      "system.details.race": name,
      "system.details.originGroup": origin?.group ?? known?.group ?? "",
      "system.details.primaryLanguage": language,
      "system.classes": classes.map((row) => ({ ...row, favored: favored.has(CONAN_CLASS_OPTIONS[row.classKey]) }))
    };
    const languages = this.system.social?.languages ?? [];
    if (language && !languages.some((entry) => currentLanguageName(entry.name) === language)) {
      update["system.social.languages"] = [...foundry.utils.deepClone(languages), {
        id: foundry.utils.randomID(), name: language, type: "Native", source: source ?? "",
        level: 0, bonus: "", active: true, notes: "Primary language from regional origin."
      }];
    }
    await this.update(update);
    return name;
  }

  async addOptionItem(item) {
    if (!item || item.type !== "option") return null;

    const category = item.system.category;
    const data = item.system.data ?? {};

    if (category === "class") {
      const classKey = data.key;
      if (!classKey) return null;
      if ((this.system.classes ?? []).some((row) => row.classKey === classKey)) {
        ui.notifications?.info(`${item.name} is already one of ${this.name}'s classes.`);
        return null;
      }
      return this.addClassRow(classKey);
    }

    if (category === "origin") {
      const name = await this.applyRegionalOrigin({ ...data, name: item.name }, item.system.source);
      ui.notifications?.info(`${name} applied to ${this.name}.`);
      return name;
    }

    if (category === "language") {
      const path = "system.social.languages";
      const entries = foundry.utils.deepClone(foundry.utils.getProperty(this, path) ?? []);
      const language = currentLanguageName(item.name);
      if (entries.some((entry) => currentLanguageName(entry.name) === language)) return null;
      entries.push({
        id: foundry.utils.randomID(),
        name: language,
        type: data.group ?? item.system.subtype ?? "",
        source: item.system.source ?? "",
        level: 0,
        bonus: data.spokenIn ?? "",
        active: true,
        notes: item.system.description ?? ""
      });
      return this.update({ [path]: entries });
    }

    if (category === "maneuver") {
      const path = "system.combat.maneuvers";
      const entries = foundry.utils.deepClone(foundry.utils.getProperty(this, path) ?? []);
      if (entries.some((entry) => entry.name === item.name && entry.source === item.system.source)) return null;
      const notes = [
        data.action ? `<strong>Action:</strong> ${data.action}` : "",
        data.limits ? `<strong>Limits:</strong> ${data.limits}` : "",
        item.system.description
      ].filter(Boolean).join("<hr>");
      entries.push({
        id: foundry.utils.randomID(),
        name: item.name,
        type: data.subtype ?? item.system.subtype ?? "",
        source: item.system.source ?? "",
        level: 0,
        bonus: data.resolution ?? item.system.prerequisites ?? "",
        active: true,
        notes
      });
      return this.update({ [path]: entries });
    }

    if (category === "classFeature") {
      const path = "system.feats";
      const entries = foundry.utils.deepClone(foundry.utils.getProperty(this, path) ?? []);
      const type = data.className ? `${data.className} feature` : "Class feature";
      const name = currentClassFeatureName(item.name, type);
      const source = item.system.source ?? "";
      if (entries.some(entry => currentClassFeatureName(entry.name, entry.type) === name && entry.source === source)) return null;
      const feature = findClassAbility(data.classKey, name, Number.parseInt(data.levels, 10));
      entries.push({
        id: foundry.utils.randomID(),
        name,
        type,
        source,
        level: Number.parseInt(data.levels, 10) || 0,
        bonus: item.system.prerequisites ?? "",
        active: true,
        notes: item.system.description?.trim() || classAbilityHTML(feature?.description)
      });
      return this.update({ [path]: entries });
    }

    if (category === "skill") {
      const skillKey = data.actorSkillKey;
      if (skillKey && this.system.skills?.[skillKey]) {
        await this.update({ [`system.skills.${skillKey}.pinned`]: true });
        ui.notifications?.info(`${item.name} pinned on ${this.name}'s Skills tab.`);
        return skillKey;
      }

      const group = data.actorSkillGroup || "others";
      const path = `system.customSkills.${group}`;
      const entries = foundry.utils.deepClone(foundry.utils.getProperty(this, path) ?? []);
      if (entries.some((entry) => entry.name === item.name)) return null;
      entries.push({
        id: foundry.utils.randomID(),
        name: item.name,
        keyAbility: String(data.ability ?? "int").slice(0, 3).toLowerCase(),
        ranks: 0,
        misc: 0,
        classSkill: false,
        pinned: false,
        armorCheck: Boolean(data.armorCheck),
        trainedOnly: Boolean(data.trainedOnly),
        total: 0
      });
      return this.update({ [path]: entries });
    }

    ui.notifications?.info(`${item.name} is a reference entry and was not added to the actor.`);
    return null;
  }

  async addTrackerEntry(path) {
    // Add a blank row to a generic actor tracker such as feats or languages.
    const entries = foundry.utils.deepClone(foundry.utils.getProperty(this, path) ?? []);
    entries.push({
      id: foundry.utils.randomID(),
      name: "",
      type: "",
      source: "",
      level: 0,
      bonus: "",
      active: true,
      notes: ""
    });
    return this.update({ [path]: entries });
  }

  async removeTrackerEntry(path, entryId) {
    // Remove one row from a generic actor tracker.
    const entries = foundry.utils.deepClone(foundry.utils.getProperty(this, path) ?? []);
    const update = { [path]: entries.filter(entry => entry.id !== entryId) };
    const removed = entries.find(entry => entry.id === entryId);
    const legacyPath = path === "system.feats" && removed && legacyFeatPath(removed);
    if (legacyPath) update[legacyPath] = featRowKey(removed) === "toughness" ? 0 : false;
    return this.update(update);
  }

  async removeSorceryEntry(group, entryId) {
    // Remove a sorcery row by its generated ID.
    const path = `system.sorcery.${group}`;
    const entries = foundry.utils.deepClone(foundry.utils.getProperty(this, path) ?? []);
    return this.update({ [path]: entries.filter((entry) => entry.id !== entryId) });
  }

  async removeCustomSkill(group, skillId) {
    // Remove a custom skill row by its generated ID.
    const path = `system.customSkills.${group}`;
    const entries = foundry.utils.deepClone(foundry.utils.getProperty(this, path) ?? []);
    const filtered = entries.filter((entry) => entry.id !== skillId);
    return this.update({ [path]: filtered });
  }

  async rollInitiativeCheck() {
    // Roll initiative as a normal d20 check with the prepared initiative total.
    const label = game.i18n.localize("CONAN.Roll.Initiative");
    const context = await rollCircumstances(label, this._rollConditions("initiative"), this._existingBonusTypes("initiative"));
    if (!context) return null;
    return rollFormula({
      actor: this,
      formula: `1d20 + ${this.system.combat.initiative.total + context.bonus}`,
      flavor: [label, context.label].filter(Boolean).join(" · ")
    });
  }

  async rollMagicAttack() {
    // Roll a magic attack check from the sorcery tab.
    const context = await rollCircumstances("Magic Attack", this._rollConditions("magicAttack"), this._existingBonusTypes("magicAttack"));
    if (!context) return null;
    return rollFormula({
      actor: this,
      formula: `1d20 + ${this.system.combat.magicAttack.total + context.bonus}`,
      flavor: ["Magic Attack", context.label].filter(Boolean).join(" · ")
    });
  }

  async rollSorceryDifficulty(group, entryId) {
    // Roll the spell or ritual difficulty set by the caster's magic attack roll.
    const entry = (this.system.sorcery?.[group] ?? []).find((row) => row.id === entryId);
    if (!entry) return null;

    let delivery = entry.range ?? "";
    if (/\bor\b/i.test(delivery.split("(")[0]) && !this._fury?.active) {
      const choices = {};
      if (/\btouch\b/i.test(delivery) && this._hasActiveFeat("Touch of Power")) choices.touch = "Touch";
      if (/\bevil eye\b/i.test(delivery) && this._hasActiveFeat("Improved Evil Eye")) choices.eye = "Evil Eye";
      if (Object.keys(choices).length) {
        const selected = await chooseFeatRollOption("Spell delivery", "Which range are you using?", { ...choices, other: "Other listed range" });
        if (!selected) return null;
        delivery = choices[selected] ?? "";
      }
    }
    const difficulty = this._getSorceryDifficultyParts({ style: entry.style, range: delivery });
    const label = entry.name || "Sorcery";

    return rollFormula({
      actor: this,
      formula: difficulty.formula,
      flavor: `${label} Difficulty (${difficulty.label})`
    });
  }

  async spendPowerPoint() {
    const current = clampNumber(this.system.sorcery?.powerPoints?.value);
    return this.update({ "system.sorcery.powerPoints.value": Math.max(0, current - 1) });
  }

  async recoverPowerPoint() {
    const current = clampNumber(this.system.sorcery?.powerPoints?.value);
    const max = clampNumber(this.system.sorcery?.powerPoints?.max);
    return this.update({ "system.sorcery.powerPoints.value": Math.min(max, current + 1) });
  }

  async spendFatePoint() {
    const current = clampNumber(this.system.resources?.fate?.value);
    return this.update({ "system.resources.fate.value": Math.max(0, current - 1) });
  }

  async recoverFatePoint() {
    const current = clampNumber(this.system.resources?.fate?.value);
    return this.update({ "system.resources.fate.value": current + 1 });
  }

  async rollCorruptionCheck() {
    const modifier = clampNumber(this.system.sorcery?.corruption?.score);
    return rollFormula({
      actor: this,
      formula: `1d20 + ${modifier}`,
      flavor: "Corruption Check"
    });
  }

  getWeaponAttackSequence(itemId) {
    const item = this.items.get(itemId);
    if (!item || item.type !== "weapon") return [];

    const parts = this._getWeaponAttackParts(item);
    const baseAttacks = getIterativeBabBonuses(parts.baseBab, parts.weaponFeats.unarmedRoutine ? 2 : 5);
    const attacks = parts.rapidShot ? [baseAttacks[0], ...baseAttacks] : baseAttacks;

    return attacks.map((bab, index) => {
      const total =
        bab +
        parts.misc +
        parts.abilityMod +
        parts.itemBonus +
        parts.injuryBonus +
        parts.featAttackBonus +
        parts.conditionAttackBonus +
        parts.rapidShotPenalty;
      return {
        index,
        bab,
        total,
        label: formatSignedBonus(total),
        rapid: parts.rapidShot && index === 0
      };
    });
  }

  _withinPointBlankRange() {
    // With no measurable target, enabling Point Blank Shot declares that its range applies.
    const targets = [...(globalThis.game?.user?.targets ?? [])];
    const grid = globalThis.canvas?.grid;
    if (targets.length !== 1 || !grid?.measurePath) return true;
    const tokens = this.getActiveTokens?.() ?? [];
    const controlled = tokens.filter(token => token.controlled);
    const source = controlled.length === 1 ? controlled[0] : tokens.length === 1 ? tokens[0] : null;
    const target = targets[0];
    const unit = String(grid.units ?? "").toLowerCase().replace(/\.$/, "");
    const feet = { ft: 1, feet: 1, foot: 1, m: 3.28084, metres: 3.28084, meters: 3.28084 }[unit];
    if (!source?.center || !target?.center || !feet) return true;
    const point = token => ({ x: token.center.x, y: token.center.y, elevation: token.document?.elevation ?? 0 });
    const distance = grid.measurePath([point(source), point(target)]).distance;
    return !Number.isFinite(distance) || distance * feet <= (this._hasActiveFeat("Eagle Eye") ? 60 : 30);
  }

  _weaponTargets(item, action) {
    const ranged = ["ranged", "thrown"].includes(item.system.attackType);
    return [action + (ranged ? ".ranged" : ".melee"), "weapon." + action + "." + featKey(item.name)];
  }

  async _weaponCondition(item, action) {
    const targets = this._weaponTargets(item, action);
    return rollCircumstances(item.name + " " + action, targets.flatMap(target => this._rollConditions(target, item)),
      mergeBonusTypes(...targets.map(target => this._existingBonusTypes(target, item))));
  }

  async _weaponRollContext(item, rollDamage) {
    const attack = await this._weaponCondition(item, "attack");
    if (!attack) return null;
    const damage = rollDamage ? await this._weaponCondition(item, "damage") : { bonus: 0, label: "" };
    return damage ? { attack, damage } : null;
  }

  _getWeaponAttackParts(item) {
    const isRangedAttack = item.system.attackType === "ranged" || item.system.attackType === "thrown";
    const isMeleeAttack = item.system.attackType === "melee";
    const injuryMods = this._getInjuryModifiers();
    const conditionMods = getActiveConditionModifiers(this.system.conditions);
    const stance = combatFeatState(this._featRules);
    const powerAttackValue = isMeleeAttack ? stance.powerAttack : 0;
    const pointBlankShotBonus = isRangedAttack && stance.pointBlankShot && this._withinPointBlankRange() ? 1 : 0;
    const rapidShotPenalty = stance.rapidShot && isRangedAttack ? -2 : 0;
    const expertise = isMeleeAttack && !this._fury?.active ? stance.expertise : 0;
    const [target, weaponTarget] = this._weaponTargets(item, "attack");
    const customAttack = this._rollAdjustments[target] + incrementalBonus(this._abilityModifiers, weaponTarget, this._existingBonusTypes(target), item);

    const weaponFeats = weaponFeatModifiers(this._featRules, item);
    const canFinesse = item.system.finesse && isMeleeAttack && !this._fury?.active;
    const usePanache = weaponFeats.panache && !canFinesse;
    const abilityModValue =
      canFinesse
        ? clampNumber(this.system.abilities.dex.mod)
        : isRangedAttack
          ? clampNumber(this.system.abilities.dex.mod)
          : clampNumber(this.system.abilities[usePanache ? "cha" : "str"].mod);

    const attackData = isRangedAttack
      ? this.system.combat.attack.ranged
      : this.system.combat.attack.melee;

    const injuryBonus =
      clampNumber(injuryMods.allAttacks) +
      (isRangedAttack ? clampNumber(injuryMods.rangedAttack) : clampNumber(injuryMods.meleeAttack));

    return {
      isRangedAttack,
      baseBab: clampNumber(attackData.base),
      misc: clampNumber(attackData.misc),
      abilityMod: abilityModValue,
      itemBonus: clampNumber(item.system.attackBonus),
      injuryBonus,
      conditionAttackBonus:
        clampNumber(conditionMods.attacks) +
        (isRangedAttack ? clampNumber(conditionMods.rangedAttack) : clampNumber(conditionMods.meleeAttack)),
      featAttackBonus: pointBlankShotBonus - powerAttackValue - expertise + customAttack + weaponFeats.attack,
      weaponFeats,
      usePanache,
      expertise,
      customAttack,
      rapidShotPenalty,
      powerAttackValue,
      pointBlankShotBonus,
      rapidShot: stance.rapidShot && isRangedAttack
    };
  }

  async _buildWeaponAttackMessageData(itemId, attackIndex = 0, { fullAttack = false, showAttackNumber = false, rollDamage = true, context } = {}) {
    const item = this.items.get(itemId);
    if (!item || item.type !== "weapon") return null;

    context ??= await this._weaponRollContext(item, rollDamage);
    if (!context) return null;
    const parts = this._getWeaponAttackParts(item);
    const attacks = getIterativeBabBonuses(parts.baseBab, fullAttack && parts.weaponFeats.unarmedRoutine ? 2 : 5);
    const sequence = fullAttack && parts.rapidShot ? [attacks[0], ...attacks] : attacks;
    const selectedIndex = Math.max(0, Math.min(sequence.length - 1, clampNumber(attackIndex)));
    const iterativeBab = sequence[selectedIndex];
    const total =
      iterativeBab +
      parts.misc +
      parts.abilityMod +
      parts.itemBonus +
      parts.injuryBonus +
      parts.featAttackBonus +
      parts.conditionAttackBonus + context.attack.bonus +
      (fullAttack ? parts.rapidShotPenalty : 0);
    const attackLabel = showAttackNumber && sequence.length > 1 ? ` #${selectedIndex + 1}` : "";
    const featLabels = [...parts.weaponFeats.attackLabels];
    if (parts.usePanache) featLabels.push("Weapon Panache (CHA)");
    if (fullAttack && parts.weaponFeats.unarmedRoutine) featLabels.push("Unarmed Multi-Attack");
    if (parts.expertise) featLabels.push(`Combat Expertise -${parts.expertise}`);
    if (parts.customAttack) featLabels.push(`Roll modifiers ${formatSignedBonus(parts.customAttack)}`);
    if (context.attack.label) featLabels.push(context.attack.label);
    if (parts.powerAttackValue) featLabels.push(`Power Attack -${parts.powerAttackValue}`);
    if (parts.pointBlankShotBonus) featLabels.push("Point Blank Shot");
    if (fullAttack && parts.rapidShot) featLabels.push("Rapid Shot");
    const featText = featLabels.length ? `, ${featLabels.join(", ")}` : "";
    const armorPiercing = clampNumber(item.system.armorPiercing) + this._abilityModifiers.bonus("weapon.ap." + featKey(item.name), item) +
      this._abilityModifiers.bonus(parts.isRangedAttack ? "ap.ranged" : "ap.melee", item);

    const attackFlavor = `${item.name} Attack${attackLabel}${armorPiercing ? ` (AP ${armorPiercing})` : ""}${featText}`;
    const attackFormula = `1d20 + ${total}`;
    const attackRoll = await new Roll(attackFormula, this.getRollData()).evaluate({ async: true });
    const rows = [{
      label: `Attack${attackLabel}`,
      formula: attackFormula,
      total: attackRoll.total,
      tooltip: getRollTooltip(attackRoll),
      note: attackFlavor
    }];
    const rolls = [attackRoll];

    if (rollDamage) {
      const damageRoll = await this._evaluateWeaponDamageRoll(item, { attackLabel, fullAttack, context: context.damage });
      if (damageRoll) {
        rows.push(damageRoll.row);
        rolls.push(damageRoll.roll);
      }
    }

    const criticalData = await this._getCriticalThreatMessageData(item, {
      attackLabel,
      attackTotal: total,
      attackRoll, fullAttack, damageContext: context.damage
    });
    if (criticalData) {
      rows.push(...criticalData.rows);
      rolls.push(...criticalData.rolls);
    }

    return {
      item,
      title: `${item.name} Attack${attackLabel}`,
      rows,
      rolls
    };
  }

  async _createWeaponRollMessage({ title, rows, rolls }) {
    if (!rows?.length) return null;

    const rowHtml = rows.map((row) => `
      <tr>
        <th>${escapeHtml(row.label)}</th>
        <td>${escapeHtml(row.formula)}</td>
        <td><strong class="conan-roll-total" title="${escapeHtml(row.tooltip || row.total)}">${escapeHtml(row.total)}</strong></td>
      </tr>
      ${row.note ? `<tr><td colspan="3" class="conan-roll-note">${escapeHtml(row.note)}</td></tr>` : ""}
    `).join("");

    return ChatMessage.create({
      speaker: ChatMessage.getSpeaker({ actor: this }),
      flavor: title,
      content: `
        <div class="conan-roll-card">
          <h2>${escapeHtml(title)}</h2>
          <table>
            <tbody>${rowHtml}</tbody>
          </table>
        </div>
      `,
      rolls
    });
  }

  async rollWeaponAttack(itemId, attackIndex = 0, { fullAttack = false, showAttackNumber = false, rollDamage = true } = {}) {
    // Roll an embedded weapon attack and damage into one chat card.
    const messageData = await this._buildWeaponAttackMessageData(itemId, attackIndex, { fullAttack, showAttackNumber, rollDamage });
    if (!messageData) return null;
    return this._createWeaponRollMessage(messageData);
  }

  async rollWeaponFullAttack(itemId) {
    const item = this.items.get(itemId);
    if (item?.type !== "weapon") return null;
    const context = await this._weaponRollContext(item, true);
    if (!context) return null;
    const sequence = this.getWeaponAttackSequence(itemId);
    const allRows = [];
    const allRolls = [];
    let itemName = "";

    for (const attack of sequence) {
      const messageData = await this._buildWeaponAttackMessageData(itemId, attack.index, {
        fullAttack: true,
        showAttackNumber: true, context
      });
      if (!messageData) continue;
      itemName = messageData.item.name;
      allRows.push(...messageData.rows);
      allRolls.push(...messageData.rolls);
    }

    if (!allRows.length) return null;
    const message = await this._createWeaponRollMessage({
      title: `${itemName} Full Attack`,
      rows: allRows,
      rolls: allRolls
    });
    if (message && weaponFeatModifiers(this._featRules, this.items.get(itemId)).unarmedRoutine && !this.system.conditions?.fatigued) {
      await this.update({ "system.conditions.fatigued": true });
    }
    return message;
  }

  _getWeaponDamageParts(item, { fullAttack = false, context } = {}) {
    const strMod = clampNumber(this.system.abilities.str.mod);
    const stance = combatFeatState(this._featRules);
    const weaponFeats = weaponFeatModifiers(this._featRules, item);
    const hammerblow = fullAttack && weaponFeats.hammerblow && stance.powerAttack > 0;
    let bonus = 0;

    if (item.system.attackType === "melee") {
      if (item.system.handedness === "two" || hammerblow) bonus = Math.floor(strMod * 1.5);
      else if (item.system.handedness === "off") bonus = Math.floor(strMod / 2);
      else bonus = strMod;
    } else if (item.system.attackType === "thrown") {
      bonus = strMod;
    }

    const conditionMods = getActiveConditionModifiers(this.system.conditions);
    const isRangedAttack = item.system.attackType === "ranged" || item.system.attackType === "thrown";
    const powerDamage = hammerblow ? 2 * stance.powerAttack : powerAttackDamage(item, stance.powerAttack);
    const pointBlankShotDamage = isRangedAttack && stance.pointBlankShot && this._withinPointBlankRange() ? 1 : 0;
    const [target, weaponTarget] = this._weaponTargets(item, "damage");
    const customDamage = this._rollAdjustments[target] + incrementalBonus(this._abilityModifiers, weaponTarget, this._existingBonusTypes(target), item);
    const recklessDamage = item.system.attackType === "melee" ? stance.reckless : 0;
    const totalBonus = bonus + powerDamage + pointBlankShotDamage + customDamage + weaponFeats.damage + (recklessDamage || 0) + clampNumber(conditionMods.weaponDamage) + (context?.bonus ?? 0);
    const formula = totalBonus ? `${weaponFeats.baseDamage} ${formatSignedBonus(totalBonus)}` : weaponFeats.baseDamage;
    const featLabels = [...weaponFeats.damageLabels];
    if (recklessDamage) featLabels.push(`Reckless Attack +${recklessDamage}`);
    if (hammerblow) featLabels.push("Hammerblow");
    if (weaponFeats.dieFeat) featLabels.push(weaponFeats.dieFeat);
    if (powerDamage) featLabels.push(`Power Attack +${powerDamage}`);
    if (customDamage) featLabels.push(`Roll modifiers ${formatSignedBonus(customDamage)}`);
    if (context?.label) featLabels.push(context.label);
    if (pointBlankShotDamage) featLabels.push("Point Blank Shot +1");
    if (conditionMods.weaponDamage) featLabels.push(`Conditions ${formatSignedBonus(conditionMods.weaponDamage)}`);
    const featText = featLabels.length ? `, ${featLabels.join(", ")}` : "";

    return { formula, featText };
  }

  _weaponDamageFormula(item, {fullAttack, context, multiplier = 1, includeExtraDice = true} = {}) {
    const parts = this._getWeaponDamageParts(item, { fullAttack, context });
    const base = multiplier > 1 ? multiplyDamageFormula(parts.formula, multiplier) : parts.formula;
    const dice = includeExtraDice ? this._abilityModifiers.damageDice(item, { fullAttack, finesse: !this._fury?.active && Boolean(item.system.finesse) }) : [];
    return {
      formula: [base, ...dice.map(d => d.formula)].join(" + "),
      note: [parts.featText.replace(/^, /, ""), ...dice.map(d => d.label + " +" + d.formula)].filter(Boolean).join(", ")
    };
  }

  async _evaluateWeaponDamageRoll(item, { attackLabel = "", critical = false, multiplier = 2, criticalLabel = "", fullAttack = false, context } = {}) {
    if (!item || item.type !== "weapon") return null;
    if (!isRollableDamage(item.system.damage)) return null;

    const { formula, note: modifierNote } = this._weaponDamageFormula(item, { fullAttack, context, multiplier: critical ? multiplier : 1, includeExtraDice: !critical });
    const label = critical ? (criticalLabel || `Critical x${multiplier}`) : `Damage${attackLabel}`;
    const damageType = item.system.damageType ? `Damage Type: ${item.system.damageType}` : "";
    const note = [damageType, modifierNote].filter(Boolean).join(", ");
    const roll = await new Roll(formula, this.getRollData()).evaluate({ async: true });

    return {
      roll,
      row: {
        label,
        formula,
        total: roll.total,
        tooltip: getRollTooltip(roll),
        note
      }
    };
  }

  async _getCriticalThreatMessageData(item, { attackLabel = "", attackTotal = 0, attackRoll = null, fullAttack = false, damageContext } = {}) {
    const naturalRoll = getFirstD20Result(attackRoll);
    if (!naturalRoll) return null;

    const critical = getCriticalParts(item.system.critical);
    const { threatFactor } = weaponFeatModifiers(this._featRules, item);
    const threatMin = Math.max(2, 21 - (21 - critical.threatMin) * threatFactor);
    if (naturalRoll < threatMin) return null;

    const targetDefense = this._getTargetDefenseSummary();
    const attackResult = clampNumber(attackRoll?.total);
    const isNaturalTwenty = naturalRoll === 20;
    const threatHitsTarget = targetDefense
      ? attackResult >= targetDefense.dodge || attackResult >= targetDefense.parry
      : true;

    // Natural 20 always threatens. Expanded ranges only threaten when the attack hits.
    if (!isNaturalTwenty && !threatHitsTarget) return null;

    const targetText = targetDefense
      ? ` vs ${targetDefense.name} (Dodge ${targetDefense.dodge}, Parry ${targetDefense.parry})`
      : " (compare this roll to the target's Defence)";
    const confirmationFormula = `1d20 + ${clampNumber(attackTotal)}`;
    const confirmation = await new Roll(confirmationFormula, this.getRollData()).evaluate({ async: true });
    const rows = [{
      label: `Critical Confirmation${attackLabel}`,
      formula: confirmationFormula,
      total: confirmation.total,
      tooltip: getRollTooltip(confirmation),
      note: `${item.name}${targetText}${threatFactor > 1 ? ` · ${threatFactor === 3 ? "Greater" : "Improved"} Critical (${threatMin}–20)` : ""}`
    }];
    const rolls = [confirmation];
    const extraDamageRolls = Math.max(1, critical.multiplier - 1);
    const criticalDamage = await this._evaluateWeaponDamageRoll(item, {
      attackLabel,
      critical: true,
      fullAttack,
      multiplier: extraDamageRolls,
      criticalLabel: `Critical Extra Damage x${critical.multiplier}`, context: damageContext
    });

    if (!targetDefense) {
      rows[0].note += ", use extra damage only if confirmation hits";
      if (criticalDamage) {
        rows.push(criticalDamage.row);
        rolls.push(criticalDamage.roll);
      }
      return { rows, rolls };
    }

    const confirmationNatural = getFirstD20Result(confirmation);
    const confirmed =
      confirmationNatural === 20 ||
      confirmation.total >= targetDefense.dodge ||
      confirmation.total >= targetDefense.parry;
    if (!confirmed) {
      rows[0].note += ", not confirmed; ignore extra critical damage";
      if (criticalDamage) {
        rows.push(criticalDamage.row);
        rolls.push(criticalDamage.roll);
      }
      return { rows, rolls };
    }

    rows[0].note += ", confirmed";
    if (criticalDamage) {
      rows.push(criticalDamage.row);
      rolls.push(criticalDamage.roll);
    }

    return { rows, rolls };
  }

  async rollWeaponDamage(itemId, { attackLabel = "", critical = false, multiplier = 2, criticalLabel = "" } = {}) {
    // Roll weapon damage and add Strength based on melee/thrown handedness rules.
    const item = this.items.get(itemId);
    if (!item || item.type !== "weapon") return null;
    if (!isRollableDamage(item.system.damage)) return null;

    const context = await this._weaponCondition(item, "damage");
    if (!context) return null;
    const { formula, note } = this._weaponDamageFormula(item, { context, multiplier: critical ? multiplier : 1 });
    const criticalText = critical ? ` ${criticalLabel || `Critical x${multiplier}`}` : "";

    return rollFormula({
      actor: this,
      formula,
      flavor: `${item.name}${criticalText} Damage${attackLabel}${item.system.damageType ? ` (${item.system.damageType})` : ""}${note ? ", " + note : ""}`
    });
  }

  static getPermanentDamageResult(total) {
    // Resolve a permanent damage total to its table entry.
    return PERMANENT_DAMAGE_RESULTS.find((entry) => total >= entry.min && total <= entry.max);
  }

  static randomFromTable(size) {
    // Uniform 1-based table roll helper for injury locations.
    return Math.ceil(CONFIG.Dice.randomUniform() * size);
  }

  static createPermanentDamageEntry(resultKey, damage = 0) {
    // Build the injury record that may be stored on the actor after a damage check.
    const entry = {
      id: foundry.utils.randomID(),
      label: "",
      location: "",
      healDc: 0,
      bedRest: "",
      notes: "",
      active: true,
      slowlyHealingDamage: 0,
      penalties: {
        allAttacks: 0,
        allSkills: 0,
        meleeAttack: 0,
        meleeDamage: 0,
        rangedAttack: 0,
        dodge: 0,
        fortitude: 0,
        diplomacy: 0,
        disguise: 0,
        gatherInformation: 0,
        perform: 0,
        intimidate: 0,
        balance: 0,
        listen: 0,
        search: 0,
        spot: 0,
        speech: 0
      }
    };

    switch (resultKey) {
      case "noEffect":
        entry.label = "No Effect";
        entry.notes = "Superficial wound only.";
        entry.active = false;
        break;
      case "minorScar":
        entry.label = "Minor Scar";
        entry.notes = "Small permanent scar.";
        break;
      case "impressiveScar":
        entry.label = "Impressive Scar";
        entry.notes = "Visible scar; +1 circumstance bonus to Diplomacy and Intimidate against combat-hardened characters.";
        break;
      case "painfulWound":
        entry.label = "Painful Wound";
        entry.healDc = 18;
        entry.bedRest = "Until treated";
        entry.notes = "Until treated, suffer -1 to all attack and skill rolls.";
        entry.penalties.allAttacks = -1;
        entry.penalties.allSkills = -1;
        break;
      case "slowlyHealingWound":
        entry.label = "Slowly Healing Wound";
        entry.slowlyHealingDamage = damage;
        entry.notes = `Record ${damage} damage separately; it heals at only 1 hit point per full night of rest.`;
        break;
      case "hideousScar":
        entry.label = "Hideous Scar";
        entry.notes = "If visible, -1 to Diplomacy, Disguise, and Perform.";
        entry.penalties.diplomacy = -1;
        entry.penalties.disguise = -1;
        entry.penalties.perform = -1;
        break;
      case "limbDamaged": {
        const limbRoll = this.randomFromTable(6);
        const limbMap = { 1: "Left Hand", 2: "Right Hand", 3: "Left Arm", 4: "Right Arm", 5: "Left Leg", 6: "Right Leg" };
        entry.label = "Limb Damaged";
        entry.location = limbMap[limbRoll];
        entry.healDc = 20;
        entry.bedRest = "8 hours";
        if (limbRoll <= 2) entry.notes = `${entry.location}: -2 to any skill or attack roll using that hand.`;
        else if (limbRoll <= 4) {
          entry.notes = `${entry.location}: no shield on that arm; -2 to attack and damage rolls from melee weapons held by that arm.`;
          entry.penalties.meleeAttack = -2;
          entry.penalties.meleeDamage = -2;
        } else {
          entry.notes = `${entry.location}: -5 ft. Speed and -1 Dodge until treated.`;
          entry.penalties.dodge = -1;
        }
        break;
      }
      case "agonisingWound":
        entry.label = "Agonising Wound";
        entry.healDc = 22;
        entry.bedRest = "Until treated";
        entry.notes = "Treated as Painful Wound but -3 to all attack and skill rolls.";
        entry.penalties.allAttacks = -3;
        entry.penalties.allSkills = -3;
        break;
      case "sensoryOrganDamaged": {
        const organRoll = this.randomFromTable(4);
        const organMap = { 1: "Eye", 2: "Ear", 3: "Nose", 4: "Mouth" };
        entry.label = "Sensory Organ Damaged";
        entry.location = organMap[organRoll];
        entry.healDc = 22;
        entry.bedRest = "24 hours";
        if (organRoll === 1) {
          entry.notes = "Eye injured: -2 ranged attack and Perception.";
          entry.penalties.rangedAttack = -2;
          entry.penalties.spot = -2;
        } else if (organRoll === 2) {
          entry.notes = "Ear injured: -2 Balance and Listen.";
          entry.penalties.balance = -2;
          entry.penalties.listen = -2;
        } else if (organRoll === 3) {
          entry.notes = "Nose injured: -1 to all skill checks.";
          entry.penalties.allSkills = -1;
        } else {
          entry.notes = "Mouth injured: -2 to skill checks or abilities requiring speech.";
          entry.penalties.speech = -2;
        }
        break;
      }
      case "organDamage":
        entry.label = "Organ Damage";
        entry.healDc = 20;
        entry.bedRest = "1 week";
        entry.notes = "Until treated: -2 Fortitude saves; natural healing at half rate.";
        entry.penalties.fortitude = -2;
        break;
      case "excessiveBloodLoss":
        entry.label = "Excessive Blood Loss";
        entry.healDc = 15;
        entry.bedRest = "None";
        entry.notes = "Bleeding: lose 1 hp per combat round (1 hp/minute outside combat) until staunched. Tourniquet takes 2d4 rounds or cauterize with 5 damage worth of fire/intense heat.";
        break;
      case "limbMaimed": {
        const limbRoll = this.randomFromTable(6);
        const limbMap = { 1: "Left Hand", 2: "Right Hand", 3: "Left Arm", 4: "Right Arm", 5: "Left Leg", 6: "Right Leg" };
        entry.label = "Limb Maimed";
        entry.location = limbMap[limbRoll];
        entry.healDc = 25;
        entry.bedRest = "1 month";
        if (limbRoll <= 4) {
          entry.notes = `${entry.location}: -10 to skill, attack, or damage rolls using that limb; no shields on that arm.`;
          entry.penalties.allAttacks = -10;
        } else {
          entry.notes = `${entry.location}: 50% Speed penalty and -4 Dodge.`;
          entry.penalties.dodge = -4;
        }
        break;
      }
      case "sensoryOrganMaimed": {
        const organRoll = this.randomFromTable(4);
        const organMap = { 1: "Eyes", 2: "Ears", 3: "Nose", 4: "Mouth" };
        entry.label = "Sensory Organ Maimed";
        entry.location = organMap[organRoll];
        entry.healDc = 26;
        entry.bedRest = "1 month";
        if (organRoll === 1) entry.notes = "Eyes maimed: temporarily blinded.";
        else if (organRoll === 2) {
          entry.notes = "Ears maimed: -4 Balance and staggered.";
          entry.penalties.balance = -4;
        } else if (organRoll === 3) {
          entry.notes = "Nose maimed: -2 to all skill checks and 2d3 temporary Charisma damage.";
          entry.penalties.allSkills = -2;
        } else {
          entry.notes = "Mouth maimed: -5 to speech-related checks.";
          entry.penalties.speech = -5;
        }
        break;
      }
      case "organRupture":
        entry.label = "Organ Rupture";
        entry.healDc = 25;
        entry.bedRest = "1 month";
        entry.notes = "As Organ Damage, but -5 Fortitude saves and lose 1 temporary Constitution per day until bed rest begins.";
        entry.penalties.fortitude = -5;
        break;
      case "headTrauma":
        entry.label = "Head Trauma";
        entry.notes = "Immediate Massive Damage save; if survived, stunned for 1 round and staggered for 2d6 hours.";
        break;
    }

    return entry;
  }

  async rollPermanentDamageCheck({ damage, autoTrigger = false, maxWeaponDamage = false, physical = true, living = true } = {}) {
    // Apply the optional permanent damage rule and create an injury when triggered.
    if (!this.system.optionalRules.permanentDamage) return null;
    if (!physical || !living) return null;

    const threshold = clampNumber(this.system.combat.threshold.total);
    const trigger = Boolean(maxWeaponDamage || clampNumber(damage) > threshold || autoTrigger);
    if (!trigger) return null;

    const diff = clampNumber(damage) - threshold;
    const roll = await new Roll(`2d6 + ${diff}`).evaluate({ async: true });
    const total = roll.total;
    const result = this.constructor.getPermanentDamageResult(total);
    const injury = this.constructor.createPermanentDamageEntry(result.key, damage);

    if (result.key !== "noEffect") {
      const injuries = foundry.utils.deepClone(this.system.injuries ?? []);
      injuries.push(injury);
      await this.update({ "system.injuries": injuries });
    }

    await roll.toMessage({
      speaker: ChatMessage.getSpeaker({ actor: this }),
      flavor: `Permanent Damage Check for ${this.name}: ${result.label}${injury.location ? ` (${injury.location})` : ""}`
    });

    return { roll, result, injury };
  }

  async removeInjury(injuryId) {
    // Permanently delete an injury row from the actor.
    const injuries = foundry.utils.deepClone(this.system.injuries ?? []).filter((i) => i.id !== injuryId);
    return this.update({ "system.injuries": injuries });
  }

  async toggleInjury(injuryId) {
    // Enable or disable an injury's penalties without deleting the record.
    const injuries = foundry.utils.deepClone(this.system.injuries ?? []);
    const injury = injuries.find((i) => i.id === injuryId);
    if (!injury) return null;
    injury.active = !injury.active;
    return this.update({ "system.injuries": injuries });
  }

  getClassRows() {
    // Return class rows with their per-level progression data attached.
    return getActorClassRows(this.system.classes, this.type);
  }

  getClassTotals() {
    // Return summed class-derived values across all class rows.
    return getActorClassTotals(this.system.classes, this.type);
  }

  async addClassRow(classKey) {
    // Add a new class row, defaulting to a sensible class by actor type.
    const current = Array.isArray(this.system.classes)
      ? foundry.utils.deepClone(this.system.classes)
      : [];
    current.push(createDefaultClassRow(classKey ?? (this.type === "npc" ? "soldier" : "barbarian")));
    return this.update({ "system.classes": current });
  }


}
