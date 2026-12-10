// Actor sheet: prepares class rows/totals for the Classes tab and wires sheet buttons.

import { CONAN } from "../config.mjs";
import { CONAN_CONDITIONS } from "../data/conditions.mjs";
import { createDefaultClassRow, getActorClassRows, getActorClassTotals, getClassSelectOptions, getDefaultActorClassRows } from "../data/common.mjs";
import { getAbilityRows } from "../data/ability-rows.mjs";
import { CONAN_LANGUAGES, CONAN_LEVEL_PROGRESSION, CONAN_ORIGINS } from "../data/generated-master-data.mjs";
import { findRegionalOrigin } from "../data/origin-names.mjs";
import { FEAT_ADJUSTMENT_TARGETS, featKey, featRowKey } from "../rules/feat-state.mjs";
import { adeptCastingTime, getFeatAutomation, hasFeatSelection } from "../rules/feat-automation.mjs";

const ABILITY_KEYS = ["str", "dex", "con", "int", "wis", "cha"];

function clampPointBuyScore(value) {
  return Math.max(3, Math.min(18, Math.trunc(Number(value) || 10)));
}

function getPointBuyCost(score) {
  const value = clampPointBuyScore(score);
  if (value < 10) return value - 10;

  let cost = 0;
  for (let current = 11; current <= value; current += 1) {
    cost += current > 14 ? 2 : 1;
  }
  return cost;
}

function getPointBuyData(abilities = {}, pool = 28) {
  const scores = ABILITY_KEYS.map((key) => {
    const score = clampPointBuyScore(abilities[key]?.value);
    return {
      key,
      short: CONAN.abilities[key].short,
      label: game.i18n.localize(CONAN.abilities[key].label),
      value: score,
      cost: getPointBuyCost(score)
    };
  });
  const spent = scores.reduce((total, score) => total + score.cost, 0);

  return {
    pool,
    scores,
    spent,
    remaining: pool - spent
  };
}

function coerceIntegerUpdate(formData, path, fallback = 0) {
  if (!(path in formData)) return;
  const value = Number(formData[path]);
  formData[path] = Number.isFinite(value) ? Math.trunc(value) : fallback;
}

function coerceMatchingIntegerUpdates(formData, patterns, actor) {
  for (const path of Object.keys(formData)) {
    if (!patterns.some((pattern) => pattern.test(path))) continue;
    coerceIntegerUpdate(formData, path, foundry.utils.getProperty(actor, path) ?? 0);
  }
}

function collectTrackerUpdates(formData, actor, tracker) {
  const prefix = tracker + ".";
  const paths = Object.keys(formData).filter(path => path.startsWith(prefix));
  if (!paths.length) return;
  const rows = foundry.utils.deepClone(foundry.utils.getProperty(actor, tracker) ?? []);
  const rowsById = new Map(rows.map(row => [row.id, row]));
  let changed = false;
  for (const path of paths) {
    const [index, ...parts] = path.slice(prefix.length).split(".");
    const row = rowsById.get(formData[`${prefix}${index}.id`]);
    if (!row || parts[0] === "id") continue;
    if (parts[0] === "adjustments" && !row.adjustments?.[parts[1]]) continue;
    const field = parts.join(".");
    if (foundry.utils.getProperty(row, field) === formData[path]) continue;
    if (tracker === "system.feats" && field === "active") row.activationInitialized = true;
    foundry.utils.setProperty(row, field, formData[path]);
    changed = true;
  }
  // Foundry replaces an ArrayField as a unit. Keep hidden fields and rows added since render.
  for (const path of paths) delete formData[path];
  if (changed) formData[tracker] = rows;
}

export class ConanActorSheet extends ActorSheet {
  static get defaultOptions() {
    // Main sheet window layout and Foundry tab wiring.
    return foundry.utils.mergeObject(super.defaultOptions, {
      classes: ["conan", "sheet", "actor"],
      template: "systems/conan/templates/actor/character-sheet.hbs",
      width: 980,
      height: 820,
      scrollY: [".sheet-body"],
      tabs: [
        {
          navSelector: ".sheet-tabs",
          contentSelector: ".sheet-body",
          initial: "overview"
        }
      ]
    });
  }

  get template() {
    // Characters and NPCs use separate templates, but share this controller.
    return this.actor.type === "npc"
      ? "systems/conan/templates/actor/npc-sheet.hbs"
      : "systems/conan/templates/actor/character-sheet.hbs";
  }

  async _onChangeInput(event) {
    // Search and item controls manage their own state rather than submitting the actor form.
    if (event.target.matches("[data-sheet-filter], [data-sheet-filter-mode], [data-ability-control], .item-equipped, .item-quantity, .toggle-skill-pin, .toggle-weapon-pin, .weapon-critical-input, .origin-select, .point-buy-score, .point-buy-pool")) return;
    return super._onChangeInput(event);
  }

  _getSubmitData(updateData = {}) {
    const formData = super._getSubmitData(updateData);

    coerceMatchingIntegerUpdates(formData, [
      /^system\.abilities\.[^.]+\.value$/,
      /^system\.classes\.\d+\.(level|hpRolled)$/,
      /^system\.combat\.(hp\.(value|max)|initiative\.misc|dodge\.misc|parry\.misc|damageReduction\.misc)$/,
      /^system\.combat\.attack\.(melee|ranged)\.misc$/,
      /^system\.combat\.featToggles\.(powerAttack\.value|toughness\.ranks)$/,
      /^system\.details\.(level|xp)$/,
      /^system\.feats\.\d+\.(amount|adjustments\.\d+\.value)$/,
      /^system\.movement\.speed\.(base|armor|misc)$/,
      /^system\.resources\.(fate\.value|wealth\.(gold|silver|copper))$/,
      /^system\.saves\.(fort|ref|will)\.misc$/,
      /^system\.skills\.[^.]+\.(ranks|misc)$/,
      /^system\.customSkills\.[^.]+\.\d+\.(ranks|misc)$/
    ], this.actor);

    collectTrackerUpdates(formData, this.actor, "system.feats");
    for (const group of ["styles", "spells", "rituals", "components", "sacrifices"]) {
      collectTrackerUpdates(formData, this.actor, `system.sorcery.${group}`);
    }
    return formData;
  }

  async getData(options = {}) {
    const context = await super.getData(options);

    // Split embedded items into inventory sections for the inventory tab.
    const items = {
      weapons: this.actor.items
        .filter((item) => item.type === "weapon")
        .map((item) => ({
          id: item.id,
          name: item.name,
          system: item.system,
          attackSequence: this.actor.getWeaponAttackSequence(item.id)
        })),
      armor: this.actor.items
        .filter((item) => item.type === "armor")
        .map((item) => ({
          id: item.id,
          name: item.name,
          system: item.system
        })),
      gear: this.actor.items
        .filter((item) => item.type === "gear")
        .map((item) => ({ id: item.id, name: item.name, system: item.system.toObject() }))
    };
    const skills = Object.entries(CONAN.skills).map(([key, value]) => ({
      key,
      label: value.label,
      data: this.actor.system.skills[key]
    }));
    const customSkillGroups = this.actor.system.customSkills ?? {
      professions: [], crafts: [], performs: [], knowledge: [], others: []
    };
    const pinnedCustomSkills = Object.entries(customSkillGroups).flatMap(([group, entries]) =>
      (entries ?? [])
        .filter((entry) => entry.pinned)
        .map((entry) => ({
          group,
          id: entry.id,
          label: entry.name || group,
          data: entry
        }))
    );

    // Always derive class rows/totals from actor data so multiclass UI stays in sync.
    const classRows = getActorClassRows(this.actor.system.classes ?? [], this.actor.type);
    const classTotals = getActorClassTotals(this.actor.system.classes ?? [], this.actor.type);
    const abilityRows = getAbilityRows(this.actor.system);
    const classFeatureRows = abilityRows.filter(ability => ability.kind === "class");
    for (const row of classRows) {
      row.abilitiesAtLevel = classFeatureRows.filter(ability => ability.classKey === row.classKey && ability.level === row.level);
    }
    const speedBase = Math.max(0, Math.trunc(Number(this.actor.system.movement?.speed?.base) || 0));
    const speedArmor = Math.trunc(Number(this.actor.system.movement?.speed?.armor) || 0);
    const conditions = Object.entries(CONAN_CONDITIONS).map(([key, condition]) => ({
      key,
      ...condition,
      active: Boolean(this.actor.system.conditions?.[key])
    }));
    const actorLevel = Math.max(1, Number(classTotals.level) || Number(this.actor.system.details.level) || 1);
    const levelProgression = CONAN_LEVEL_PROGRESSION.find((entry) => entry.level === actorLevel) ?? null;
    const selectedOrigin = findRegionalOrigin(this.actor.system.details.race);
    const skillGroupLabels = { professions: "Professions", crafts: "Crafts", performs: "Perform", knowledge: "Knowledge", others: "Other Skills" };
    const equippedWeapons = items.weapons.filter((weapon) => weapon.system.equipped);
    const feats = this.actor.system.feats ?? [];
    const ownedFeats = new Set(feats.map(featRowKey));
    const manualCombatFeats = {
      powerAttack: !ownedFeats.has(featKey("Power Attack")),
      pointBlankShot: !ownedFeats.has(featKey("Point Blank Shot")),
      rapidShot: !ownedFeats.has(featKey("Rapid Shot")),
      toughness: !ownedFeats.has(featKey("Toughness"))
    };
    const powerAttacks = feats.filter(feat => featRowKey(feat) === featKey("Power Attack"));
    const powerAttackRow = powerAttacks.find(feat => feat.active !== false) ?? powerAttacks[0];

    return {
      ...context,
      isCharacter: this.actor.type === "character",
      classSummary: classRows.map((row) => `${row.derived.classLabel} ${row.level}`).join(" / "),
      hasSorcery: Boolean(this.actor.system.sorcery?.powerPoints?.max || this.actor.system.sorcery?.styles?.length || this.actor.system.sorcery?.spells?.length),
      quickWeapons: items.weapons.filter((weapon) => weapon.system.pinned).length
        ? items.weapons.filter((weapon) => weapon.system.pinned)
        : equippedWeapons,
      skillGroups: Object.entries(customSkillGroups).map(([key, entries]) => ({ key, label: skillGroupLabels[key] ?? key, entries })),
      config: CONAN,
      system: this.actor.system,
      items,
      injuries: this.actor.system.injuries ?? [],
      customSkills: customSkillGroups,
      sorcery: {
        ...this.actor.system.sorcery,
        ...Object.fromEntries(["spells", "rituals"].map(group => [group,
          (this.actor.system.sorcery?.[group] ?? []).map(entry => ({ ...entry, adeptTime: adeptCastingTime(feats, entry) }))]))
      },
      feats: feats.map(feat => ({
        ...feat,
        active: feat.active !== false,
        automation: getFeatAutomation(feat),
        showSelection: Boolean(feat.repeatable || feat.selection || hasFeatSelection(feat)),
        configurePowerAttack: feat === powerAttackRow,
        configureExpertise: featRowKey(feat) === featKey("Combat Expertise"),
        configureReckless: featRowKey(feat) === featKey("Reckless Attack")
      })),
      featAdjustmentTargets: FEAT_ADJUSTMENT_TARGETS,
      manualCombatFeats,
      hasManualCombatFeats: Object.values(manualCombatFeats).some(Boolean),
      conditions,
      activeConditionNotes: conditions.filter((condition) => condition.active),
      social: this.actor.system.social ?? {},
      resources: this.actor.system.resources ?? {},
      movement: this.actor.system.movement ?? {},
      overviewSpeed: {
        armored: Math.max(0, speedBase + speedArmor)
      },
      abilities: Object.entries(CONAN.abilities).map(([key, value]) => ({
        key,
        label: game.i18n.localize(value.label),
        short: value.short,
        data: this.actor.system.abilities[key]
      })),
      saves: Object.entries(CONAN.saves).map(([key, value]) => ({
        key,
        label: game.i18n.localize(value.label),
        data: this.actor.system.saves[key]
      })),
      skills,
      pinnedSkills: skills.filter((skill) => skill.data?.pinned),
      pinnedCustomSkills,
      pinnedWeapons: items.weapons.filter((weapon) => weapon.system.pinned),
      classSelectOptions: getClassSelectOptions(),
      classRows,
      classTotals,
      classFeatureRows,
      originTraitRows: abilityRows.filter(ability => ability.kind === "origin"),
      canEditAbilitySettings: this.isEditable && this.actor.isOwner,
      originOptions: CONAN_ORIGINS,
      selectedOrigin,
      hasCustomOrigin: Boolean(this.actor.system.details.race && !selectedOrigin),
      languageOptions: CONAN_LANGUAGES,
      languageListId: `conan-language-options-${this.appId}`,
      levelProgression,
      pointBuy: getPointBuyData(this.actor.system.abilities)
    };
  }

  activateListeners(html) {
    super.activateListeners(html);

    html.find("[data-sheet-tab]").on("click", (event) => {
      event.preventDefault();
      this._tabs[0]?.activate(event.currentTarget.dataset.sheetTab, true);
      const details = event.currentTarget.dataset.expand;
      if (details) {
        const panel = html[0].querySelector(`[data-sheet-details="${details}"]`);
        if (panel) {
          panel.open = true;
          panel.scrollIntoView({ block: "nearest" });
        }
      }
    });

    // Keep search text, filter selection and disclosure state across actor updates.
    this._sheetFilters ??= {};
    // A redraw can precede the queued toggle event. Prefer the live element's state
    // when available, and keep only its last value once a closed window is collected.
    const previousDetails = this._sheetDetails;
    this._sheetDetails = new Map();
    html.find("[data-sheet-details]").each((_, details) => {
      const key = details.dataset.sheetDetails;
      const previous = previousDetails?.get(key);
      if (previous) details.open = previous.element.deref()?.open ?? previous.open;
      const state = { element: new WeakRef(details), open: details.open };
      this._sheetDetails.set(key, state);
      details.addEventListener("toggle", () => { state.open = details.open; });
    });
    html.find("[data-sheet-filter], [data-sheet-filter-mode]").each((_, control) => {
      const key = control.dataset.sheetFilter ?? control.dataset.sheetFilterMode;
      const field = control.hasAttribute("data-sheet-filter") ? "query" : "mode";
      control.value = this._sheetFilters[key]?.[field] ?? (field === "query" ? "" : "all");
    }).on("input change", (event) => {
      const control = event.currentTarget;
      const key = control.dataset.sheetFilter ?? control.dataset.sheetFilterMode;
      const field = control.hasAttribute("data-sheet-filter") ? "query" : "mode";
      this._sheetFilters[key] = { ...this._sheetFilters[key], [field]: control.value };
      this._filterSheetList(html, key);
    });
    html.find("[data-clear-filter]").on("click", (event) => {
      const key = event.currentTarget.dataset.clearFilter;
      this._sheetFilters[key] = { query: "", mode: "all" };
      html.find(`[data-sheet-filter="${key}"]`).val("");
      html.find(`[data-sheet-filter-mode="${key}"]`).val("all");
      this._filterSheetList(html, key);
    });
    for (const key of ["skills", "gear"]) this._filterSheetList(html, key);

    html.find(".item-equipped, .item-quantity").on("change", async (event) => {
      const control = event.currentTarget;
      const item = this.actor.items.get(control.closest("[data-item-id]")?.dataset.itemId);
      if (!item || !this.isEditable) return;
      if (control.classList.contains("item-equipped")) {
        await item.update({ "system.equipped": control.checked });
      } else {
        const quantity = Number(control.value);
        if (!Number.isFinite(quantity) || quantity < 0) {
          control.value = item.system.quantity;
          return;
        }
        await item.update({ "system.quantity": Math.trunc(quantity) });
      }
    });

    // Roll buttons on the overview and skills tabs.
    html.find(".rollable-ability").on("click", (event) => {
      event.preventDefault();
      const abilityKey = event.currentTarget.dataset.ability;
      this.actor.rollAbility(abilityKey);
    });

    html.find(".rollable-save").on("click", (event) => {
      event.preventDefault();
      const saveKey = event.currentTarget.dataset.save;
      this.actor.rollSave(saveKey);
    });

    html.find(".rollable-skill").on("click", (event) => {
      event.preventDefault();
      const skillKey = event.currentTarget.dataset.skill;
      this.actor.rollSkill(skillKey);
    });

    html.find(".rollable-custom-skill").on("click", (event) => {
      event.preventDefault();
      const group = event.currentTarget.dataset.group;
      const skillId = event.currentTarget.dataset.skillId;
      this.actor.rollCustomSkill(group, skillId);
    });

    html.find(".add-custom-skill").on("click", async (event) => {
      event.preventDefault();
      const group = event.currentTarget.dataset.group;
      await this.actor.addCustomSkill(group);
    });

    html.find(".point-buy-score, .point-buy-pool").on("input change", () => {
      this._updatePointBuySummary(html);
    });

    html.find(".reset-point-buy").on("click", (event) => {
      event.preventDefault();
      html.find(".point-buy-score").val(10);
      this._updatePointBuySummary(html);
    });

    html.find(".apply-point-buy").on("click", async (event) => {
      event.preventDefault();
      await this._applyPointBuy(html);
    });

    html.find(".delete-custom-skill").on("click", async (event) => {
      event.preventDefault();
      const group = event.currentTarget.dataset.group;
      const skillId = event.currentTarget.closest("[data-skill-id]")?.dataset.skillId;
      await this.actor.removeCustomSkill(group, skillId);
    });

    html.find(".origin-select").on("change", async (event) => {
      event.preventDefault();
      const name = event.currentTarget.value;
      const origin = findRegionalOrigin(name);
      if (!name || origin) await this.actor.applyRegionalOrigin(origin, "Homebrew Regional Origins");
    });

    html.find(".toggle-skill-pin").on("change", async (event) => {
      const path = event.currentTarget.name;
      if (!path) return;
      await this.actor.update({ [path]: event.currentTarget.checked });
    });

    html.find(".add-sorcery-entry").on("click", async (event) => {
      event.preventDefault();
      const group = event.currentTarget.dataset.group;
      await this.actor.addSorceryEntry(group);
    });

    html.find(".delete-sorcery-entry").on("click", async (event) => {
      event.preventDefault();
      const group = event.currentTarget.dataset.group;
      const entryId = event.currentTarget.closest("[data-sorcery-id]")?.dataset.sorceryId;
      await this.actor.removeSorceryEntry(group, entryId);
    });

    html.find(".add-tracker-entry").on("click", async (event) => {
      event.preventDefault();
      const path = event.currentTarget.dataset.path;
      await this.actor.addTrackerEntry(path);
    });

    html.find("[data-feat-adjustment]").on("click", event => this._changeFeatAdjustments(event));
    html.find(".use-feat").on("click", event => this._useFeat(event));
    html.find("button[data-ability-control]").on("click", event => this._changeAbilitySetting(event));
    html.find("input[data-ability-control], select[data-ability-control]").on("change", event => this._changeAbilitySetting(event));

    html.find(".delete-tracker-entry").on("click", async (event) => {
      event.preventDefault();
      const path = event.currentTarget.dataset.path;
      const entryId = event.currentTarget.closest("[data-tracker-id]")?.dataset.trackerId;
      await this.actor.removeTrackerEntry(path, entryId);
    });

    // Class row controls.
    html.find(".add-class-row").on("click", async (event) => {
      event.preventDefault();

      if (typeof this.actor.addClassRow === "function") {
        await this.actor.addClassRow();
        return;
      }

      const current = Array.isArray(this.actor.system.classes)
        ? foundry.utils.deepClone(this.actor.system.classes)
        : [];

      const fallbackClassKey = this.actor.type === "npc" ? "soldier" : "barbarian";
      current.push(createDefaultClassRow(fallbackClassKey));

      await this.actor.update({ "system.classes": current });
    });

    html.find('select[name$=".classKey"]').on("change", (event) => {
      const origin = findRegionalOrigin(this.actor.system.details.race);
      if (!origin) return;
      const classLabel = getClassSelectOptions()[event.currentTarget.value];
      const favoredInput = event.currentTarget.closest("[data-class-index]")?.querySelector('input[name$=".favored"]');
      if (favoredInput) favoredInput.checked = origin.favoredClasses.includes(classLabel);
    });

    html.find(".class-choice-select").on("change", async (event) => {
      await this._onSubmit(event);
      this.render(false);
    });

    html.find(".remove-class-row").on("click", async (event) => {
      event.preventDefault();
      const index = Number(event.currentTarget.closest("[data-class-index]")?.dataset.classIndex);
      if (!Number.isInteger(index)) return;
      const current = Array.isArray(this.actor.system.classes)
        ? foundry.utils.deepClone(this.actor.system.classes)
        : [];
      current.splice(index, 1);
      if (current.length === 0) {
        current.push(...getDefaultActorClassRows(this.actor.type));
      }
      await this.actor.update({ "system.classes": current });
    });

    html.find(".rollable-initiative").on("click", async (event) => {
      event.preventDefault();
      await this._onSubmit(event);
      this.actor.rollInitiativeCheck();
    });

    html.find(".rollable-magic-attack").on("click", (event) => {
      event.preventDefault();
      this.actor.rollMagicAttack();
    });

    html.find(".rollable-sorcery-difficulty").on("click", (event) => {
      event.preventDefault();
      const row = event.currentTarget.closest("[data-sorcery-id]");
      const group = event.currentTarget.dataset.group;
      this.actor.rollSorceryDifficulty(group, row?.dataset.sorceryId);
    });

    html.find(".spend-power-point").on("click", (event) => {
      event.preventDefault();
      this.actor.spendPowerPoint();
    });

    html.find(".recover-power-point").on("click", (event) => {
      event.preventDefault();
      this.actor.recoverPowerPoint();
    });

    html.find(".spend-fate-point").on("click", (event) => {
      event.preventDefault();
      this.actor.spendFatePoint();
    });

    html.find(".recover-fate-point").on("click", (event) => {
      event.preventDefault();
      this.actor.recoverFatePoint();
    });

    html.find(".rollable-corruption").on("click", (event) => {
      event.preventDefault();
      this.actor.rollCorruptionCheck();
    });

    // Embedded item buttons for attacks, damage, editing, creation, and deletion.
    html.find(".weapon-attack").on("click", (event) => {
      event.preventDefault();
      const itemId = event.currentTarget.closest("[data-item-id]")?.dataset.itemId;
      this.actor.rollWeaponAttack(itemId);
    });

    html.find(".weapon-full-attack").on("click", (event) => {
      event.preventDefault();
      const itemId = event.currentTarget.closest("[data-item-id]")?.dataset.itemId;
      this.actor.rollWeaponFullAttack(itemId);
    });

    html.find(".weapon-damage").on("click", (event) => {
      event.preventDefault();
      const itemId = event.currentTarget.closest("[data-item-id]")?.dataset.itemId;
      this.actor.rollWeaponDamage(itemId);
    });

    html.find(".toggle-weapon-pin").on("change", async (event) => {
      const itemId = event.currentTarget.closest("[data-item-id]")?.dataset.itemId;
      const item = this.actor.items.get(itemId);
      if (!item) return;
      await item.update({ "system.pinned": event.currentTarget.checked });
    });

    html.find(".weapon-critical-input").on("change", async (event) => {
      const itemId = event.currentTarget.closest("[data-item-id]")?.dataset.itemId;
      const item = this.actor.items.get(itemId);
      if (!item) return;
      await item.update({ "system.critical": event.currentTarget.value.trim() || "x2" });
    });

    html.find(".item-create").on("click", async (event) => {
      event.preventDefault();
      const type = event.currentTarget.dataset.type;
      const name = `New ${type.charAt(0).toUpperCase()}${type.slice(1)}`;
      await this.actor.createEmbeddedDocuments("Item", [{ name, type }]);
    });

    html.find(".item-edit").on("click", (event) => {
      event.preventDefault();
      const itemId = event.currentTarget.closest("[data-item-id]")?.dataset.itemId;
      this.actor.items.get(itemId)?.sheet?.render(true);
    });

    html.find(".item-delete").on("click", async (event) => {
      event.preventDefault();
      const itemId = event.currentTarget.closest("[data-item-id]")?.dataset.itemId;
      if (!itemId) return;
      await this.actor.deleteEmbeddedDocuments("Item", [itemId]);
    });

    // Permanent damage controls and injury list actions.
    html.find(".permanent-damage-check").on("click", async (event) => {
      event.preventDefault();
      this._openPermanentDamageDialog();
    });

    html.find(".injury-toggle").on("click", async (event) => {
      event.preventDefault();
      const injuryId = event.currentTarget.closest("[data-injury-id]")?.dataset.injuryId;
      await this.actor.toggleInjury(injuryId);
    });

    html.find(".injury-delete").on("click", async (event) => {
      event.preventDefault();
      const injuryId = event.currentTarget.closest("[data-injury-id]")?.dataset.injuryId;
      await this.actor.removeInjury(injuryId);
    });
  }

  _changeAbilitySetting(event) {
    if (!this.isEditable || !this.actor.isOwner) return;
    const control = event.currentTarget;
    const id = control.closest("[data-ability-id]")?.dataset.abilityId;
    const action = control.dataset.abilityControl;
    const value = control.type === "checkbox" ? control.checked : control.value;
    const adjustment = control.closest("[data-adjustment-index]")?.dataset;

    const save = async () => {
      const ability = getAbilityRows(this.actor.system).find(row => row.id === id);
      if (!ability) return;
      const path = `system.abilitySettings.${id}`;
      if (action === "active") return this.actor.update({ [path + ".active"]: value });
      if (action === "amount") {
        const amount = Number(value);
        if (!ability.hasAllocation || !Number.isSafeInteger(amount) || amount < 0) return this.render(false);
        return this.actor.update({ [path + ".amount"]: amount });
      }

      const adjustments = foundry.utils.deepClone(ability.adjustments ?? []);
      if (action === "add") {
        adjustments.push({ id: foundry.utils.randomID(), target: "initiative", value: 0 });
      } else {
        const index = adjustment?.adjustmentId
          ? adjustments.findIndex(row => row.id === adjustment.adjustmentId)
          : Number(adjustment?.adjustmentIndex);
        if (!adjustments[index]) return;
        if (action === "remove") adjustments.splice(index, 1);
        else if (action === "target" && Object.hasOwn(FEAT_ADJUSTMENT_TARGETS, value)) adjustments[index].target = value;
        else if (action === "value" && value.trim() && Number.isInteger(Number(value))) adjustments[index].value = Number(value);
        else return this.render(false);
      }
      return this.actor.update({ [path + ".adjustments"]: adjustments });
    };

    // A change on blur and a button click can arrive before Foundry redraws.
    this._abilityEdit = (this._abilityEdit ?? Promise.resolve()).then(save).catch(error => {
      ui.notifications.error(error.message);
      this.render(false);
    });
    return this._abilityEdit;
  }

  async _changeFeatAdjustments(event) {
    event.preventDefault();
    if (!this.isEditable || !this.actor.isOwner) return;
    const button = event.currentTarget;
    const id = button.closest("[data-tracker-id]")?.dataset.trackerId;
    const feats = foundry.utils.deepClone(this.actor.system.feats ?? []);
    const feat = feats.find(row => row.id === id);
    if (!feat) return;

    feat.adjustments ??= [];
    if (button.dataset.featAdjustment === "add") {
      feat.adjustments.push({ target: Object.keys(FEAT_ADJUSTMENT_TARGETS)[0], value: 0 });
    } else {
      const index = Number(button.dataset.adjustmentIndex);
      if (!Number.isInteger(index) || index < 0 || index >= feat.adjustments.length) return;
      feat.adjustments.splice(index, 1);
    }
    await this.actor.update({ "system.feats": feats });
  }

  async _useFeat(event) {
    event.preventDefault();
    if (!this.isEditable || !this.actor.isOwner) return;
    const id = event.currentTarget.closest("[data-tracker-id]")?.dataset.trackerId;
    const feat = this.actor.system.feats?.find(row => row.id === id);
    if (!feat || feat.active === false) return;

    const escape = foundry.utils.escapeHTML;
    const title = feat.selection ? `${feat.name} (${feat.selection})` : feat.name;
    const sections = [
      `<h3>${escape(title || "Feat")}</h3>`,
      feat.source && `<p>${escape(feat.source)}</p>`,
      feat.bonus && `<p><strong>Prerequisites</strong> ${escape(String(feat.bonus))}</p>`,
      feat.notes && `<div class="feat-rules">${escape(feat.notes)}</div>`
    ];
    return ChatMessage.create({
      speaker: ChatMessage.getSpeaker({ actor: this.actor }),
      content: `<article class="conan-feat-chat">${sections.filter(Boolean).join("")}</article>`
    });
  }

  _filterSheetList(html, key) {
    const { query = "", mode = "all" } = this._sheetFilters?.[key] ?? {};
    const words = query.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
    let visible = 0;
    const rows = html[0].querySelectorAll(`[data-filter-list="${key}"] [data-filter-row]`);
    for (const row of rows) {
      const searchText = [row.dataset.search ?? "", ...Array.from(row.querySelectorAll("input[type=text]"), (input) => input.value)].join(" ").toLocaleLowerCase();
      const pinned = row.querySelector(".toggle-skill-pin")?.checked ?? false;
      const ranked = Number(row.querySelector("[data-skill-ranks]")?.value ?? 0) > 0;
      const matchesMode = mode === "all" || (mode === "pinned" && pinned) || (mode === "ranked" && ranked) || (mode === "class" && row.dataset.classSkill === "true");
      row.hidden = !words.every((word) => searchText.includes(word)) || !matchesMode;
      if (!row.hidden) visible += 1;
    }
    const filtering = words.length > 0 || mode !== "all";
    for (const section of html[0].querySelectorAll(`[data-filter-list="${key}"] > section`)) {
      section.hidden = filtering && !section.querySelector("[data-filter-row]:not([hidden])");
    }
    html.find(`[data-filter-count="${key}"]`).text(`${visible} of ${rows.length} ${key === "gear" ? "items" : "skills"}`);
    html.find(`[data-filter-empty="${key}"]`).prop("hidden", visible > 0 || rows.length === 0);
  }

  async _onDropItem(event, data) {
    if (!this.actor.isOwner) return false;
    const item = await Item.fromDropData(data);
    if (!item) return false;

    if (item.type === "sorcery") return this.actor.addSorceryItem(item);
    if (item.type === "feat") return this.actor.addFeatItem(item);
    if (item.type === "option") return this.actor.addOptionItem(item);

    // Foundry copies external equipment and sorts items already owned by this actor.
    return super._onDropItem(event, data);
  }

  _openPermanentDamageDialog() {
    // Small dialog for entering the conditions that trigger permanent damage.
    const content = `
      <form class="conan-permanent-damage-form">
        <div class="form-group">
          <label>Damage Dealt</label>
          <input type="number" name="damage" value="0">
        </div>
        <div class="form-group">
          <label>Max Weapon Damage Rolled?</label>
          <input type="checkbox" name="maxWeaponDamage">
        </div>
        <div class="form-group">
          <label>Physical Attack?</label>
          <input type="checkbox" name="physical" checked>
        </div>
        <div class="form-group">
          <label>Living Target?</label>
          <input type="checkbox" name="living" checked>
        </div>
      </form>
    `;

    new Dialog({
      title: "Permanent Damage Check",
      content,
      buttons: {
        roll: {
          label: "Roll",
          callback: async (html) => {
            const form = html[0].querySelector(".conan-permanent-damage-form");
            const damage = Number(form.elements.damage.value || 0);
            const maxWeaponDamage = form.elements.maxWeaponDamage.checked;
            const physical = form.elements.physical.checked;
            const living = form.elements.living.checked;

            await this.actor.rollPermanentDamageCheck({
              damage,
              maxWeaponDamage,
              physical,
              living
            });
          }
        },
        cancel: {
          label: "Cancel"
        }
      },
      default: "roll"
    }).render(true);
  }

  _readPointBuyData(html) {
    const pool = Number(html.find(".point-buy-pool").val()) || 28;
    const abilities = {};

    for (const key of ABILITY_KEYS) {
      const input = html.find(`.point-buy-score[data-ability="${key}"]`);
      abilities[key] = { value: clampPointBuyScore(input.val()) };
    }

    return getPointBuyData(abilities, pool);
  }

  _updatePointBuySummary(html) {
    const data = this._readPointBuyData(html);
    html.find("[data-point-buy-spent]").text(data.spent);
    html.find("[data-point-buy-remaining]").text(data.remaining);
    html.find(".point-buy-panel").toggleClass("point-buy-over", data.remaining < 0);
    html.find(".apply-point-buy").prop("disabled", data.remaining < 0);

    for (const score of data.scores) {
      const input = html.find(`.point-buy-score[data-ability="${score.key}"]`);
      input.val(score.value);
      html.find(`[data-point-buy-cost="${score.key}"]`).text(score.cost);
    }
  }

  async _applyPointBuy(html) {
    const data = this._readPointBuyData(html);
    if (data.remaining < 0) {
      ui.notifications?.warn("Conan | Ability point buy is over budget.");
      return;
    }

    const updateData = {};
    for (const score of data.scores) {
      updateData[`system.abilities.${score.key}.value`] = score.value;
    }

    await this.actor.update(updateData);
  }
}
