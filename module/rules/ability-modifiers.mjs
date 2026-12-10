import { featKey } from "./feat-state.mjs";
import { modifier, originModifiers, skillTargets } from "./ability-origin-modifiers.mjs";
import { prestigeAbility } from "./ability-prestige-modifiers.mjs";

// One Noble regional selection grants one increment to its listed targets.
// Country names are keys here, independently of the sheet's legacy choice values.
const countries = {
  Auvrenne: ["broadsword huntingbow heavylance", "ride"],
  "Corvayne League": ["broadsword armingsword", "", "parry"],
  Sorenza: ["broadsword huntingbow", "knowledgeHistory"],
  Hohenmark: ["pike crossbow", "professionSoldier diplomacy"],
  Valcera: ["dagger shortsword poniard", "", "save.ref"],
  Skarnholm: ["battleaxe nordhimerdoubleaxe nordheimirdoubleaxe", "knowledgeArcana", "save.fort"],
  Sembara: ["warspear huntingbow", "performRitual craftAlchemy"],
  Kharveti: ["warhammer", "climb survival knowledgeDungeoneering senseMotive diplomacy"],
  Varazan: ["sabre", "knowledgeLocal perception ride survival appraise"],
  Tazir: ["kukri armingsword", "knowledgeLocal appraise diplomacy"],
  Nesaret: ["stygianlongbow stygianbow", "knowledgeArcana", "magicAttack"],
  Kashara: ["tulwar", "diplomacy knowledgeNobility gatherInformation senseMotive"],
  Lianshu: ["", "knowledge*", "magicAttack"],
  Hyboria: ["broadsword huntingbow heavylance warspear", ""],
  Hyrkania: ["hyrkanianlongbow hyrkanianbow scimitar tulwar", "intimidate ride"],
  Khitai: ["", "knowledge*", "magicAttack"],
  Kush: ["warspear huntingbow", "performRitual craftAlchemy"],
  Shem: ["shemitelongbow shemitebow scimitar", "bluff senseMotive", "save.fort"],
  Stygia: ["stygianlongbow stygianbow", "handleAnimal knowledgeArcana", "magicAttack"],
  Vendhya: ["lightlance scimitar", "diplomacy knowledgeNobility gatherInformation senseMotive"],
  Zamora: ["dagger shortsword poniard", "", "save.ref"],
  Zingara: ["broadsword armingsword", "", "parry"]
};

const abilityName = row => String(row.ruleName || row.name || "").trim();
const progression = row => String(row.progressionName || row.name || "");
const printedRank = row => Number(progression(row).match(/\+(\d+)/)?.[1]) || 1;
const allDefences = ["dodge", "parry"];
const allAttacks = ["attack.melee", "attack.ranged"];
const allSaves = ["save.fort", "save.ref", "save.will"];
const mountedSkills = skillTargets("handleAnimal ride");
const charismaSkills = skillTargets("bluff challenge diplomacy gatherInformation disguise handleAnimal intimidate perform*");

function passive(targets, value, type = "") {
  return [modifier(targets, value, type)];
}

function regional(country) {
  const rules = countries[country];
  if (!rules) return [];
  const [weapons, skills, stat] = rules;
  const targets = weapons ? weapons.split(" ").map(w => "weapon.attack." + w) : [];
  if (skills) targets.push(...skillTargets(skills));
  if (stat) targets.push(stat);
  return passive(targets, 1);
}

const listedWeaponNames = {
  bowhunting: "huntingbow", lanceheavy: "heavylance", lancelight: "lightlance",
  swordarming: "armingsword", swordshort: "shortsword", swordwar: "warsword", spearwar: "warspear",
  bowhyrkanian: "hyrkanianbow", bowshemite: "shemitebow", bowstygian: "stygianbow"
};

function weaponKey(name) {
  const key = featKey(name);
  return listedWeaponNames[key] ?? key;
}

function formation(row) {
  const selection = row.selections?.[0] ?? abilityName(row).replace(/^Formation Combat\s*[-–—]\s*/i, "");
  const base = selection.replace(/^Improved\s+/i, "");
  const improved = base !== selection;
  const rank = improved ? 2 : 1;
  const bonus = (targets, value, type = "circumstance", armour) =>
    ({...modifier(targets, value, type), armour});
  const bow = item => /bow|arbalest/i.test(item.name);
  const spear = item => /spear/i.test(item.name);
  const thrown = item => item.system?.attackType === "thrown";
  const oneHand = item => item.system?.attackType === "melee" && item.system?.handedness === "one";
  let effects;
  switch (base) {
    case "Heavy Cavalry":
      effects = [bonus(improved ? ["ap.melee", "damage.melee"] : ["ap.melee"], rank, "circumstance", "mediumHeavy")];
      break;
    case "Heavy Infantry":
      effects = [bonus(["damage.melee"], rank, "circumstance", "mediumHeavy")];
      if (improved) effects.push(bonus(["parry"], 2, "", "mediumHeavyShield"));
      break;
    case "Light Cavalry":
      effects = [bonus(improved ? allAttacks : ["attack.melee"], rank, "circumstance", "light")];
      break;
    case "Skirmisher":
      effects = [bonus(allDefences, rank, "circumstance", "light")];
      if (improved) effects.push(bonus(["initiative"], 2, "", "light"));
      break;
    case "Fighting Spirit":
      effects = [bonus(["save.fort", "save.will"], rank, "")];
      break;
    case "Hoplite":
      effects = improved
        ? [bonus(["parry"], 2), {...bonus(["weapon.damage.*"], 1), weapon: spear}]
        : [{...bonus(["weapon.attack.*"], 1), weapon: spear}];
      break;
    case "Hurler":
      effects = [{...bonus([improved ? "weapon.ap.*" : "weapon.attack.*"], 2), weapon: thrown}];
      break;
    case "Volley Support":
      effects = [{...bonus([improved ? "weapon.ap.*" : "weapon.attack.*"], 2), weapon: bow}];
      break;
    case "Tortoise Heavy Infantry":
      // Front-facing Defence and DR apply only against the attacks described.
      effects = improved ? [bonus(["parry"], 3), {...bonus(["weapon.attack.*"], 2), weapon: oneHand}]
        : [bonus(["parry", "dr"], 2)];
      break;
    case "Advancing Infantry":
      effects = improved ? [bonus(["dr"], 2), bonus(["damage.melee"], 1)]
        : [bonus(["parry"], 2), modifier(["attack.melee"], 1, "", "Attacking an adjacent enemy in the formation")];
      break;
    default:
      return {effects: []};
  }
  // Improved supplemental formations grant different benefits, whereas the
  // five core formations upgrade the amounts of their basic versions.
  const core = ["Heavy Cavalry", "Heavy Infantry", "Light Cavalry", "Skirmisher", "Fighting Spirit"].includes(base);
  return {family: "formation." + (core ? base : selection), rank, effects, temporary: true,
    hint: "Switch on while the allied soldiers, distance, facing, mount and equipment requirements in the description are met. Apply directional defences only against the qualifying attack."};
}

function definition(row) {
  const name = abilityName(row);
  const grant = progression(row);
  const level = Number(row.level) || 1;
  const raw = name.split(":")[0].trim();
  if (row.kind === "origin") {
    if (raw === "Knife in the Dark") return sneak("origin", 1);
    return { effects: originModifiers[raw] ?? [] };
  }
  const cls = row.classKey;
  const key = featKey(name);
  const rank = printedRank(row);
  // Higher active replacement tiers supersede lower active tiers of the same class.
  const tier = (family, effects, settings = {}) => ({family: cls + "." + family, rank: level, effects, ...settings});
  const condition = (targets, value, label, type) => [modifier(targets, value, type, label)];
  if (["soldier", "warlord"].includes(cls) && /^Formation Combat/.test(grant)) return formation(row);
  if (cls === "nomad" && key === "commonthreat") {
    const value = level >= 20 ? 6 : Math.floor(level / 4) + 1;
    const threat = row.choiceNotes?.[0] || "the chosen threat";
    return tier("commonThreat." + featKey(threat), [
      ...condition(skillTargets("senseMotive survival"), value, "Outside combat against " + threat),
      ...condition(["task.perception.spot", "task.perception.listen"], value, "Outside combat against " + threat),
      ...condition(["weapon.attack.*", "weapon.damage.*"], value, "Against " + threat + ", within your Charisma target limit")
    ]);
  }
  if (["borderer", "nomad"].includes(cls) && /Favoured Terrain/.test(grant) && !/Common Threat/i.test(name)) {
    const effects = [
      modifier(skillTargets("stealth perception survival"), rank, "circumstance"),
      modifier(["dodge"], rank, "dodge")
    ];
    if (rank >= 2) effects.push(modifier(["speed"], rank >= 4 ? 20 : 10, "circumstance"));
    return {family: cls + ".occupiedTerrain", rank, temporary: true, effects: effects.map(effect => ({...effect, armour:"light"})),
      hint: "Switch on in the selected terrain while wearing light or no armour. Uses the highest active terrain rank for this class."};
  }
  if (cls === "noble") {
    const country = name.match(/^Special Regional Feature\s*[-–—]\s*(.+)$/i)?.[1];
    if (country) return {effects: regional(country), incremental: true};
    if (/\bEntertainer$/i.test(name)) return {effects: passive(skillTargets("perform*"), 2, "competence")};
    if (/\bComeliness$/i.test(name)) return {effects: condition(charismaSkills, 2, "Appearance matters to this Charisma-based skill check", "circumstance")};
    if (/\bSecrets$/i.test(name)) return {effects: condition(skillTargets("diplomacy intimidate"), 4, "Using the secret against its subject, once this session", "circumstance")};
  }
  if (["thief", "pirate", "dancingSavage"].includes(cls) && /^Sneak Attack \+/i.test(grant) &&
      !/Dispatching Blow|Parting Blow/i.test(name)) return sneak(cls, rank, level);
  if (cls === "temptress" && /Sneak Attack/i.test(name) && /Secret Art/i.test(grant)) {
    return sneak(cls, level >= 17 ? 4 : level >= 11 ? 3 : level >= 7 ? 2 : 1, level);
  }
  if (["barbarian", "martialDisciple"].includes(cls) && /^Damage Reduction\b/i.test(grant)) {
    const dr = Number(grant.match(/(\d+)\s*\/\s*-/)?.[1]) || Math.min(4, Math.floor((level - 10) / 3) + 1);
    // These class DR sources do not expressly stack with one another.
    return {family: "classDamageReduction", rank: dr, effects: passive(["dr"], dr)};
  }
  if (["thief", "barbarian"].includes(cls) && /^Trap Sense\b/i.test(grant)) {
    return tier("trapSense", [...condition(["save.ref"], rank, "Avoiding a trap"), ...passive(["dodge"], rank, "dodge")], {
      temporary: true,
      hint: "Switch on while resolving a trap attack. Adds Dodge Defence and offers the Reflex bonus to avoid the trap."
    });
  }
  if (cls === "barbarian" && key === "fearless") return {effects: condition(["save.will"], 2, "Resisting fear, including Terror", "resistance")};
  if (cls === "barbarian" && key === "culturalweapon" && row.choiceNotes?.[0]) {
    const weapon = weaponKey(row.choiceNotes[0]);
    const group = {axe:"axe", axes:"axe", sword:"sword", swords:"sword", spear:"spear", spears:"spear"}[weapon];
    const eligible = item => group ? weaponKey(item.name).includes(group) : weaponKey(item.name) === weapon;
    return tier("culturalWeapon", [{...modifier(["weapon.attack.*", "weapon.damage.*"], level >= 7 ? 3 : 1), weapon: eligible}], {
      hint: "Matches the weapon in the class choice. Adds the appropriate tier to attacks and damage; resolve the later critical improvements using the description."
    });
  }
  if (cls === "martialDisciple") {
    if (/^Acrobatics\b/.test(grant)) return tier("acrobatics", passive(skillTargets("balance jump tumble"), rank));
    if (key === "speedofthehare" || key === "speedofthewind") return {effects: passive(["baseSpeed"], 30)};
    if (key === "disciplineddefence") return {effects: [{...modifier(allDefences, positiveWisdom), armour: "light"}]};
    if (key === "disciplinedblow") return {effects: passive(allAttacks, positiveWisdom)};
  }
  if (cls === "nomad" && /^Nomad Charge\b/.test(grant)) {
    return tier("charge", condition(["weapon.attack.*", "weapon.damage.*"], rank, "Making a charge on foot or mounted", "circumstance"));
  }
  if (cls === "pirate") {
    if (key === "partingblow") return tier("partingBlow", [], {temporary:true,
      damageDice: item => item.system?.handedness === "one" && item.system?.attackType === "melee" ? rank + "d6" : null,
      hint:"Switch on for an attack of opportunity with a one-handed weapon to add the current tier's extra dice."});
    if (/^Poison Resistance\b/.test(grant)) return tier("poisonResistance", condition(["save.fort"], rank, "Resisting poison, drugs or alcohol", "resistance"));
    if (/^Ferocious Attack\b/.test(grant)) {
      const bonus = level >= 19 ? 8 : level >= 13 ? 6 : level >= 7 ? 4 : 2;
      return tier("ferocious", [...passive(["initiative", "attack.melee", "damage.melee"], bonus), ...passive(allDefences, -bonus)], {
        temporary: true, blocksSneak: true,
        hint: "Switch on for the declared first round. Applies the initiative, melee attack, melee damage and Defence changes and suppresses sneak dice."
      });
    }
    if (/^Seamanship\b/.test(grant)) return tier("seamanship", [
      ...passive(skillTargets("climb professionSailor useRope balance"), rank, "circumstance"),
      ...passive(allDefences, rank, "circumstance")
    ], {temporary: true, hint: "Switch on aboard a ship or boat at sea to apply the listed skills and Defence bonuses."});
  }
  if (cls === "temptress") {
    if (/^Seductive Art\b/.test(grant)) return tier("seductiveArt", [
      ...passive(skillTargets("diplomacy gatherInformation intimidate perform* senseMotive"), rank, "competence"),
      {...modifier(["magicAttack"],rank,"competence"), requiresActiveSelection:"Sorcery"}
    ]);
    if (key.includes("selfdefence") && key.endsWith("flexibility")) {
      const die = level >= 17 ? 8 : level >= 7 ? 6 : 4;
      return tier("flexibility", [], {temporary:true,
        damageDice: (item, {finesse}, system) => finesse && item.system?.attackType === "melee" &&
          !system.feats?.some(f => f.active !== false && featKey(f.ruleName || f.name) === "fightingmadness") ? "1d" + die : null,
        hint: "Switch on when finesse fighting. Adds the tier's extra damage die to a qualifying finesse weapon without multiplying it on a critical hit."});
    }
    if (key.includes("selfdefence") && key.endsWith("anatomyknowledge")) {
      const tierBonus = level >= 17 ? 3 : level >= 7 ? 2 : 1;
      return tier("anatomy", [...passive(["skill.heal"], tierBonus * 2),
        ...condition(["weapon.damage.*"], tierBonus, "Damage during a full-round attack action")]);
    }
    if (key.includes("selfdefence") && key.endsWith("avoidance")) {
      const tierBonus = level >= 17 ? 3 : level >= 7 ? 2 : 1;
      return tier("avoidance", passive(["dodge"], tierBonus), {hint:"Adds the normal Dodge bonus. When fighting defensively the printed bonus doubles."});
    }
    if (["comeliness", "exquisite", "glorious"].includes(key)) {
      const value = key === "glorious" ? 6 : key === "exquisite" ? 4 : 2;
      return tier("appearance", condition(charismaSkills, value, "Appearance matters to this Charisma-based skill check", "circumstance"));
    }
    if (key === "admirers") return {effects: condition(skillTargets("gatherInformation"), 2, "Gathering information around your social clique")};
  }
  if (cls === "thief") {
    if (/^Sneak Attack Style\b/.test(grant) && row.choiceNotes?.[0]) {
      const weapon = weaponKey(row.choiceNotes[0]);
      if (key.includes("weaponprecision")) return {incremental: true, effects: passive(["weapon.ap." + weapon], 2)};
      return {family:"style." + weapon, styleWeapon: weapon, effects: [],
        hint: "On a qualifying sneak attack with this weapon, the active Thief sneak damage uses d8s and the attack gains +1 circumstance."};
    }
    if (key.endsWith("sorcerousprotection")) return {effects: condition(allSaves, 2, "Against a spell or spell-like effect", "resistance")};
    if (key.endsWith("jackofalltrades")) return {effects: passive(skillTargets("craft* profession*"), 2)};
    if (/Poison Resistance/i.test(name)) return {effects: condition(["save.fort"], 5, "Against a nonmagical poison")};
  }
  if (cls === "scholar" && key === "monasticmeditationanimalistpeace") return {
    effects: passive(mountedSkills, 5), temporary:true,
    hint:"Switch on after the reflection and PP cost. Switch off at the end of the day or when you attack an animal."
  };
  if (cls === "houseAgent" && /^Shadowing\b/.test(grant)) return tier("shadowing",
    condition(skillTargets("climb stealth jump ride swim survival"), rank, "Following someone in a crowded urban setting; Survival only while tracking"));
  if (cls === "agentOfTheCrown" && /^Interrogation\b/.test(grant)) return tier("interrogation",
    condition(skillTargets("bluff diplomacy intimidate"), rank, "Interrogating the subject for withheld information or an admission"));
  if (cls === "agentOfTheCrown" && /\bInformant$/i.test(name)) return {effects: condition(skillTargets("gatherInformation"), 5, "Consulting your informant", "circumstance")};
  if (cls === "gunderlandPikeman") {
    if (key === "pikemastery") return {incremental: true, effects: passive(["weapon.attack.pike", "weapon.attack.gunderlandpike", "weapon.damage.pike", "weapon.damage.gunderlandpike"], 1)};
    if (key === "supremebravery") return {effects: condition(["save.will"], 3, "Resisting fear", "bravery")};
  }
  if (cls === "poitainianKnight" && /^Horsemanship\b/.test(grant)) return tier("horsemanship", [
    ...passive(mountedSkills, rank), ...condition(["weapon.attack.*"], rank, "Attacking while mounted")
  ]);
  if (cls === "pitFighter" && /^Maximise Protection\b/.test(grant)) {
    return tier("protection", [{...modifier(["dr"], rank), armour: "lightOrMediumWorn"}]);
  }
  if (cls === "merchantPrince" && /^Hard Bargain\b/.test(grant) && rank <= 3) {
    return tier("hardBargain", passive(skillTargets("appraise bluff diplomacy senseMotive"), rank));
  }
  return prestigeAbility(row) ?? {effects: []};
}

function positiveWisdom({ system }) {
  return Math.max(0, Number(system?.abilities?.wis?.mod) || 0);
}

function sneak(source, dice, level = 1) {
  return {
    family: "sneak." + source, rank: level, sneakDice: dice, temporary: true, effects: [],
    hint: "Switch on for a qualifying sneak attack. Adds the extra damage dice once, including on a critical hit. Check range, armour and target eligibility."
  };
}

export function abilityDefaultActive(row) {
  return !definition(row).temporary;
}

export function abilityAutomation(row) {
  const def = definition(row);
  if (def.hint) return def.hint;
  if (def.effects.some(effect => effect.condition)) return "Offers the qualifying modifier on the relevant roll while active.";
  return def.effects.length ? "Applies the listed numerical modifiers to the matching sheet totals or rolls while active." : "";
}

function armourMatches(restriction, worn, shield) {
  if (restriction === "none") return !worn.length;
  if (restriction === "light") return worn.every(group => /light/i.test(group));
  if (restriction === "lightOrMediumWorn") return worn.length > 0 && worn.every(group => /light|medium/i.test(group));
  if (restriction === "mediumHeavy" || restriction === "mediumHeavyShield") {
    return worn.some(group => /medium|heavy/i.test(group)) && (restriction !== "mediumHeavyShield" || shield);
  }
  return true;
}

function matches(targets, target) {
  const key = target.replace(/^(weapon\.(?:ap|damage|attack)\.)(.+)$/i, (_, prefix, name) => prefix + weaponKey(name)).toLowerCase();
  return targets.some(entry => {
    const pattern = entry.toLowerCase();
    return pattern.endsWith("*") ? key.startsWith(pattern.slice(0, -1)) : key === pattern;
  });
}

const stackingTypes = new Set(["", "untyped", "circumstance", "dodge"]);

export function getAbilityModifiers(rows, {system = {}, equippedArmor = [], furyActive = false} = {}) {
  const learned = new Map();
  for (const row of rows ?? []) {
    const def = definition(row);
    if (!(row.active ?? !def.temporary)) continue;
    if (!def.effects.length && !def.sneakDice && !def.styleWeapon && !def.damageDice) continue;
    const family = def.family ?? (def.incremental ? row.id : row.kind + "." + (row.classKey ?? row.originId) + "." + abilityName(row));
    if (learned.has(family) && (learned.get(family).rank ?? 0) >= (def.rank ?? 0)) continue;
    learned.set(family, {...def, row});
  }
  const worn = equippedArmor.filter(i => !/shield|buckler/i.test(i.system?.category || i.name)).map(i => i.system?.category ?? "");
  const hasShield = equippedArmor.some(i => /shield|buckler/i.test(i.system?.category || i.name));
  const sources = [...learned.values()];
  const blocksSneak = furyActive || sources.some(def => def.blocksSneak);
  const styles = new Set(sources.map(def => def.styleWeapon).filter(Boolean));
  const hasThiefSneak = !blocksSneak && sources.some(def => def.sneakDice && def.row.classKey === "thief");
  const entries = [];
  for (const def of sources) {
    if (hasThiefSneak && def.styleWeapon) entries.push({
      ...modifier(["weapon.attack." + def.styleWeapon], 1, "circumstance"), feat: def.row.name
    });
    for (const effect of def.effects) {
      if (!armourMatches(effect.armour, worn, hasShield)) continue;
      if (effect.requiresActiveSelection && !(rows ?? []).some(row => row.active !== false &&
        row.classKey === def.row.classKey && row.selections?.includes(effect.requiresActiveSelection))) continue;
      if (effect.type === "dodge" && system.conditions?.blinded) continue;
      const value = typeof effect.value === "function" ? effect.value({system, rows}) : effect.value;
      if (value) entries.push({...effect, value, feat: def.row.name});
    }
  }
  const eligible = (entry, target, item) => matches(entry.targets, target) && (!entry.weapon || (item && entry.weapon(item, system, rows)));
  const direct = (target, item) => entries.filter(entry => !entry.condition && eligible(entry, target, item));
  const typed = effects => {
    const result = {};
    for (const entry of effects) {
      if (entry.value > 0 && !stackingTypes.has(entry.type)) result[entry.type] = Math.max(result[entry.type] ?? 0, entry.value);
    }
    return result;
  };
  return {
    typedBonuses(target, item) {
      return typed(direct(target, item));
    },
    bonus(target, item) {
      const fixed = direct(target, item);
      const additional = Object.values(typed(fixed)).reduce((n, value) => n + value, 0);
      return fixed.reduce((n, entry) => n + (entry.value < 0 || stackingTypes.has(entry.type) ? entry.value : 0), additional);
    },
    circumstances(target, item) {
      return entries.filter(entry => entry.condition && eligible(entry, target, item))
        .map(({ feat, condition: label, value, type }) => ({feat, label, value, type}));
    },
    damageDice(item, attack = {}) {
      if (!item) return [];
      const dice = [];
      for (const def of sources) {
        let formula = def.damageDice?.(item, attack, system);
        if (def.sneakDice && !blocksSneak) {
          const style = def.row.classKey === "thief" && styles.has(weaponKey(item.name));
          formula = def.sneakDice + (style ? "d8" : "d6");
        }
        if (formula) dice.push({formula, label: def.row.name});
      }
      return dice;
    }
  };
}
