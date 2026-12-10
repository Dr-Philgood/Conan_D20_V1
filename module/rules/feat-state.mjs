import { CONAN } from "../config.mjs";

export function featKey(name) {
  return String(name ?? "").toLowerCase().replace(/[^a-z0-9]+/g, "");
}

export function featRowKey(row) {
  return featKey(row.ruleName || row.name);
}

export function hasActiveFeat(rows, name) {
  const key = featKey(name);
  return (rows ?? []).some(row => featRowKey(row) === key && row.active !== false);
}

export const FEAT_ADJUSTMENT_TARGETS = {
  "hp.max": "Maximum hit points", initiative: "Initiative",
  dodge: "Dodge Defence", parry: "Parry Defence", dr: "Damage reduction",
  "attack.melee": "Melee attack", "attack.ranged": "Ranged attack",
  "damage.melee": "Melee damage", "damage.ranged": "Ranged damage",
  magicAttack: "Magic attack", speed: "Movement speed (feet)",
  "save.fort": "Fortitude save", "save.ref": "Reflex save", "save.will": "Will save",
  ...Object.fromEntries(Object.entries(CONAN.skills).map(([key, skill]) => ["skill." + key, skill.label])),
  ...Object.fromEntries(Object.entries(CONAN.abilities).map(([key, ability]) => ["check." + key, ability.short + " ability checks"]))
};

export function featAdjustments(rows) {
  const totals = {};
  for (const row of rows ?? []) {
    if (row.active === false) continue;
    for (const { target, value } of row.adjustments ?? []) {
      if (!Object.hasOwn(FEAT_ADJUSTMENT_TARGETS, target) || !Number.isFinite(Number(value))) continue;
      totals[target] = (totals[target] ?? 0) + Math.trunc(Number(value));
    }
  }
  return totals;
}

// Existing worlds may have used the Combat controls before they had individual feat rows.
export function combatFeatState(system, bab = system.combat?.attack?.melee?.base ?? 0) {
  const rows = system.feats ?? [];
  const legacy = system.combat?.featToggles ?? {};
  const enabled = (name, prior) => rows.some(row => featRowKey(row) === name)
    ? hasActiveFeat(rows, name) : Boolean(prior);
  const cap = Math.max(0, Math.trunc(Number(bab) || 0));
  const allocation = (value, max) => Math.min(max, Math.max(0, Math.trunc(Number(value) || 0)));
  const expertise = rows.find(row => featRowKey(row) === "combatexpertise" && row.active !== false);
  const reckless = rows.find(row => featRowKey(row) === "recklessattack" && row.active !== false);
  const fightingMadness = hasActiveFeat(rows, "fightingmadness");
  const power = rows.find(row => featRowKey(row) === "powerattack" && row.active !== false);
  return {
    powerAttack: enabled("powerattack", legacy.powerAttack?.active) ? allocation(power?.classGrant ? power.amount : legacy.powerAttack?.value, cap) : 0,
    pointBlankShot: enabled("pointblankshot", legacy.pointBlankShot?.active),
    rapidShot: enabled("rapidshot", legacy.rapidShot?.active),
    expertise: fightingMadness ? 0 : allocation(expertise?.amount, Math.min(5, cap)),
    reckless: allocation(reckless?.amount, cap),
    fightingMadness,
    ownsToughness: rows.some(row => featRowKey(row) === "toughness"),
    toughness: hasActiveFeat(rows, "toughness"),
    legacyToughness: allocation(legacy.toughness?.ranks, 10)
  };
}

export function powerAttackDamage(item, amount) {
  const light = /\blight\b/i.test(item.system.category);
  const natural = /\bnatural\b/i.test(item.system.category) || /^(unarmed strike|claw|bite|gore|slam|sting|talon)s?$/i.test(item.name);
  if (item.system.attackType !== "melee" || (light && !natural)) return 0;
  return item.system.handedness === "two" ? amount * 2 : amount;
}

export function initialFeatActive(item, system) {
  if (item.system.active === false) return false;
  const key = featKey(item.name);
  const legacy = system.combat?.featToggles ?? {};
  if (key === "powerattack") return Boolean(legacy.powerAttack?.active);
  if (key === "pointblankshot") return Boolean(legacy.pointBlankShot?.active);
  if (key === "rapidshot") return Boolean(legacy.rapidShot?.active);
  return !["fightingmadness", "combatexpertise", "recklessattack"].includes(key);
}
