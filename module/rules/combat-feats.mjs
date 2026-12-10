import { featKey, featRowKey } from "./feat-state.mjs";

const weaponRules = {
  weaponfocus: "+1 on attack rolls with the weapon named in Selection.",
  greaterweaponfocus: "An additional +1 on attack rolls with the selected weapon.",
  weaponspecialisation: "+2 damage with the selected weapon.",
  greaterweaponspecialisation: "An additional +2 damage with the selected weapon.",
  signatureweapon: "+1 on attacks and damage with the selected weapon. Weapon Specialisation for that weapon supersedes both bonuses.",
  improvedcritical: "Doubles the selected weapon’s base threat range on attacks.",
  greatercritical: "Triples the selected weapon’s base threat range, superseding Improved Critical.",
  weaponpanache: "Uses Charisma in place of Strength for attacks with the selected one-handed melee weapon. Damage uses the usual ability.",
  brawl: "Uses 1d6 base damage for an Unarmed Strike weapon.",
  greaterunarmedstrike: "Steps up the base damage die of an Unarmed Strike weapon, to a maximum of 1d12. Additional steps require a qualifying origin.",
  unarmedmultiattack: "Spaces iterative unarmed full attacks two points apart. Rolling the full routine marks the attacker fatigued.",
  hammerblow: "Uses two-handed Strength and Power Attack damage on an unarmed full attack with Power Attack allocated.",
  woundedfury: "During Fighting-Madness, weapon attacks and damage gain +2 at half HP or +3 at quarter HP. Apply the conditional save bonus when relevant.",
};

export function combatFeatAutomation(row) {
  return weaponRules[featRowKey(row)] ?? "";
}

function weaponKey(name) {
  const key = featKey(name);
  return ["unarmed", "unarmedstrikes"].includes(key) ? "unarmedstrike" : key;
}

export function weaponFeatModifiers(system, item) {
  const rows = (system.feats ?? []).filter(row => row.active !== false);
  const active = new Set(rows.map(featRowKey));
  const key = weaponKey(item.name);
  const selected = new Set(rows.filter(row => key && weaponKey(row.selection) === key).map(featRowKey));
  const barbarianLevels = (system.classes ?? []).reduce((sum, row) =>
    sum + (row.classKey === "barbarian" ? Number(row.level) || 0 : 0), 0);
  const canSpecialise = barbarianLevels < 7;
  const unarmed = key === "unarmedstrike" && item.system.attackType === "melee";
  const attack = [];
  const damage = [];
  if (canSpecialise) {
    if (selected.has("weaponfocus")) attack.push(["Weapon Focus", 1]);
    if (selected.has("greaterweaponfocus")) attack.push(["Greater Weapon Focus", 1]);
    if (selected.has("weaponspecialisation")) damage.push(["Weapon Specialisation", 2]);
    if (selected.has("greaterweaponspecialisation")) damage.push(["Greater Weapon Specialisation", 2]);
  }
  if (selected.has("signatureweapon") && !(canSpecialise && selected.has("weaponspecialisation"))) {
    attack.push(["Signature Weapon", 1]);
    damage.push(["Signature Weapon", 1]);
  }
  const hp = system.combat?.hp;
  if (active.has("woundedfury") && active.has("fightingmadness") && hp?.max > 0 && hp.value <= hp.max / 2) {
    const bonus = hp.value <= hp.max / 4 ? 3 : 2;
    attack.push(["Wounded Fury", bonus]);
    damage.push(["Wounded Fury", bonus]);
  }
  let threatFactor = 1;
  if (canSpecialise && selected.has("greatercritical")) threatFactor = 3;
  else if (canSpecialise && selected.has("improvedcritical")) threatFactor = 2;

  let baseDamage = item.system.damage;
  let dieFeat = "";
  if (unarmed && (active.has("brawl") || active.has("greaterunarmedstrike"))) {
    // Preserve any explicit extra terms on the owned weapon. Custom dice expressions stay editable.
    baseDamage = String(baseDamage ?? "").replace(/^1d(3|4|6|8|10|12)\b/i, (_match, sides) => {
      const dice = [3, 4, 6, 8, 10, 12];
      let index = dice.indexOf(Number(sides));
      if (active.has("brawl")) index = Math.max(2, index);
      if (active.has("greaterunarmedstrike")) {
        const origin = featKey(system.details?.race);
        const ranks = ["khitan", "vendhyan"].includes(origin)
          ? rows.filter(row => featRowKey(row) === "greaterunarmedstrike").length : 1;
        index = Math.min(dice.length - 1, index + ranks);
      }
      dieFeat = [active.has("brawl") && "Brawl", active.has("greaterunarmedstrike") && "Greater Unarmed Strike"].filter(Boolean).join(", ");
      return `1d${dice[index]}`;
    });
  }
  return {
    attack: attack.reduce((sum, [, value]) => sum + value, 0),
    damage: damage.reduce((sum, [, value]) => sum + value, 0),
    attackLabels: attack.map(([name, value]) => `${name} +${value}`),
    damageLabels: damage.map(([name, value]) => `${name} +${value}`),
    panache: selected.has("weaponpanache") && item.system.attackType === "melee" &&
      item.system.handedness === "one" && !/\blight\b/i.test(item.system.category),
    unarmedRoutine: unarmed && active.has("unarmedmultiattack"),
    hammerblow: unarmed && active.has("hammerblow"),
    threatFactor, baseDamage, dieFeat
  };
}
