import { getClassChoiceDefinitions, getClassChoiceRows } from "./class-options.mjs";
import { classAbilityHTML, findClassAbility } from "./class-features.mjs";
import { CONAN_CLASS_OPTIONS, CONAN_CLASS_PROGRESSIONS } from "./generated-master-data.mjs";
import { findRegionalOrigin } from "./origin-names.mjs";
import { abilityAutomation, abilityDefaultActive } from "../rules/ability-modifiers.mjs";
import { featKey, featRowKey, FEAT_ADJUSTMENT_TARGETS } from "../rules/feat-state.mjs";
import { getFeatAutomation } from "../rules/feat-automation.mjs";

// Some choice labels on the Classes tab differ from the grant in the advancement table.
const CHOICE_GRANTS = {
  "Favoured Terrain or Common Threat": "Favoured Terrain",
  "Scholar Background": "Background",
  "Advanced Spell or Monastic Wisdom": "Advanced Spell",
  "Bonus Spell or Monastic Wisdom": "Bonus Spell",
  "Class Path": "Secret Art", "Self-Defence": "Secret Art", "Politics Social Ability": "Secret Art"
};

function grantName(name) {
  return name.replace(/^[\s"]+|\s*\(.*/g, "").replace(/\s+[+\d].*$/, "")
    .replace(/^(?:(?:Second|Third|Fourth|Improved|Greater|Advanced|Perfected|Master) )+/i, "")
    .replace(/\s+(?:I{1,3}|IV|Technique|Mastery)$/, "").trim().toLowerCase();
}

function selectedChoices(classKey, classLevel, saved) {
  const definitions = getClassChoiceDefinitions(classKey, classLevel);
  return getClassChoiceRows(classKey, classLevel, saved).flatMap((row, index) => {
    if (!row.visible || !row.value) return [];
    const label = row.label.split(", Level")[0].replace(/ Alternative$/, "");
    return [{
      key: row.key, selection: row.options[row.value], value: row.value, notes: row.notes, legacy: row.legacySelection,
      grant: grantName(CHOICE_GRANTS[label] ?? label), level: definitions[index].minLevel,
      repeatable: /, Level \d+$/.test(row.label)
    }];
  });
}

function choicesFor(grant, level, classKey, choices) {
  const matching = choices.filter(choice => choice.grant === grantName(grant) && choice.level <= level);
  if (classKey === "noble" && grant.startsWith("Special Regional Feature")) return matching.slice(-1);
  if (grant.includes("Favoured Terrain")) {
    const number = /^(Second|Third|Fourth)/.exec(grant)?.[1];
    const gain = classKey === "nomad" ? { Second: 9 } : { Second: 7, Third: 13, Fourth: 19 };
    return matching.filter(choice => choice.level === (gain[number] ?? 1));
  }
  // A one-time path choice also governs its later improved ranks. A repeatable
  // slot (e.g. bonus feat or regional feature) uses only that level's selection.
  return matching.filter(choice => choice.level === level || !choice.repeatable ||
    (grantName(grant) === "secret art" && choice.key === "temptress-secret-art-3"));
}

function selectedFeature(classKey, grant, choice, level) {
  if (choice.legacy) return;
  const label = choice.selection;
  let parent = grant.replace(/\s+(?:\+\d.*|[IV]+|\(.*)$/, "");
  const names = [];
  if (/politics/.test(choice.key)) return findClassAbility("noble", "Social Ability - " + label, level);
  if (classKey === "warlord" && grant === "Formation Combat") {
    return findClassAbility("soldier", "Formation Combat - " + label, level) ?? findClassAbility("soldier", label, level);
  }
  if (classKey === "noble" && grant === "Social Ability" && label === "Wealth") return;
  if (/monastic|spell/.test(choice.key)) names.push("Monastic Meditation - " + label);
  if (/secret-art/.test(choice.key)) names.push("Secret Art Path - " + label);
  if (/self-defence/.test(choice.key)) names.push("Self-Defence: " + label);
  if (/combat-style/.test(choice.key)) {
    parent = "Combat Style";
    names.push(label.replace(/ Style$/, "") + " Combat Style");
  }
  if (/pirate-code/.test(choice.key)) names.push("Pirate Code - " + label.replace(/ Smoke and Rockets| Drums| Flags| Signs$/, ""));
  if (/sneak-subdual/.test(choice.key) && label.startsWith("Scrapper:")) names.push("Scrapper");
  if (/choose technique/i.test(label) && choice.notes) names.push(choice.notes);
  names.push(parent + " - " + label, label);
  for (const name of names) {
    const entry = findClassAbility(classKey, name, level);
    if (entry) return entry;
  }
}

function withSettings(row, system) {
  const settings = system.abilitySettings?.[row.id];
  const selectedFeat = row.grantedFeat && featKey(row.grantedFeat);
  const fury = row.classKey === "barbarian" && /Crimson Mist/i.test(row.progressionName);
  row.hasAllocation = ["powerattack", "combatexpertise", "recklessattack"].includes(selectedFeat);
  if (row.hasAllocation) row.amount = Math.max(0, Math.trunc(Number(settings?.amount) || 0));
  const temporary = fury || row.hasAllocation || ["pointblankshot", "rapidshot", "fightingmadness"].includes(selectedFeat);
  row.active = typeof settings?.active === "boolean" ? settings.active : !temporary && abilityDefaultActive(row);
  row.adjustments = Array.isArray(settings?.adjustments) ? settings.adjustments.filter(entry =>
    entry && Object.hasOwn(FEAT_ADJUSTMENT_TARGETS, entry.target) && Number.isFinite(Number(entry.value))) : [];
  row.automation = row.grantedFeat ? getFeatAutomation({name: row.grantedFeat}) : abilityAutomation(row);
  if (fury) row.automation = "Activate after the qualifying Terror save. Applies the ability, save and defence changes. Track duration, daily uses and recovery from Fighting Frenzy during play. Use one fury at a time.";
  return row;
}

export function getAbilityRows(system) {
  const rows = new Map();
  for (const actorClass of system.classes ?? []) {
    const { classKey } = actorClass;
    const progression = CONAN_CLASS_PROGRESSIONS[classKey];
    if (!progression) continue;
    const classLevel = Math.min(20, Math.max(1, Math.trunc(Number(actorClass.level)) || 1));
    const choices = selectedChoices(classKey, classLevel, actorClass.choices);
    for (const [number, rank] of Object.entries(progression.levels)) {
      const level = Number(number);
      if (level > classLevel) continue;
      for (const progressionName of rank.features) {
        const base = findClassAbility(classKey, progressionName, level);
        const chosen = choicesFor(progressionName, level, classKey, choices);
        const entries = new Set([base].filter(Boolean));
        let variant;
        for (const choice of chosen) {
          const entry = selectedFeature(classKey, progressionName, choice, level);
          if (entry) { entries.add(entry); variant = entry; }
        }
        const labels = [...new Set(chosen.map(choice => choice.selection))];
        const name = labels.length ? progressionName + " · " + labels.join(" · ") : progressionName;
        const id = ["class", classKey, level, featKey(progressionName), ...chosen.map(choice => featKey(choice.value))].join("-");
        const feature = variant ?? base;
        const row = { id, kind: "class", classKey, classLabel: CONAN_CLASS_OPTIONS[classKey],
          level, classLevel, progressionName, name, ruleName: feature?.name ?? progressionName,
          masterId: feature?.masterId, source: [...new Set([...entries].map(e => e.source).filter(Boolean))].join(" / "),
          selections: labels, choiceNotes: chosen.map(c => c.notes).filter(Boolean),
          description: [...new Set([...entries].map(e => e.description).filter(Boolean))].map(classAbilityHTML).join("\n") };
        // Direct feat grants and selected bonus feats reuse the existing feat rules.
        const feat = /^(?:Bonus Feat|Drum Bonus Feat)$/.test(progressionName) ? labels[0] :
          ["Endurance", "Diehard", "Track", "Eyes of the Cat", "Light-Footed", "Improved Unarmed Strike", "Iron Will", "Fleet-Footed", "Negotiator"].includes(progressionName) ? progressionName :
          progressionName === "Poison Use" && (!variant || variant.name === "Poison Use") ? "Poison Use" : undefined;
        if (feat) row.grantedFeat = feat;
        rows.set(id, withSettings(row, system));
      }
    }
  }
  const origin = findRegionalOrigin(system.details?.race);
  for (const [traitIndex, trait] of (origin?.traits ?? []).entries()) {
    const colon = trait.indexOf(":");
    const name = colon > 0 ? trait.slice(0, colon).trim() : trait;
    const id = origin.masterId + "-trait-" + (traitIndex + 1);
    rows.set(id, withSettings({id, kind: "origin", originId: origin.masterId, traitIndex, level: 0,
      name, ruleName: name, source: origin.name, description: classAbilityHTML(colon > 0 ? trait.slice(colon + 1).trim() : trait)}, system));
  }
  return [...rows.values()];
}

export function effectiveFeatRows(owned, abilities) {
  const result = [...(owned ?? [])];
  const active = new Set(result.filter(r => r.active !== false).map(row => featRowKey(row) + ":" + featKey(row.selection)));
  const known = new Set(result.map(row => featRowKey(row) + ":" + featKey(row.selection)));
  for (const row of abilities) {
    if (!row.grantedFeat) continue;
    const name = row.grantedFeat;
    const specialized = /^(?:Weapon Focus|Greater Weapon Focus|Weapon Specialisation|Greater Weapon Specialisation|Skill Focus|Improved Critical|Greater Critical|Weapon Panache|Signature Weapon|Adept)$/i.test(name);
    const selection = specialized ? row.choiceNotes[0] ?? "" : "";
    const key = featKey(name) + ":" + featKey(selection);
    if (active.has(key) || (!row.active && known.has(key))) continue;
    known.add(key);
    if (row.active) active.add(key);
    result.push({name, ruleName: name, selection, amount: row.amount, classGrant: true, active: row.active});
  }
  return result;
}
