import { modifier } from "./ability-origin-modifiers.mjs";

const attacks = ["weapon.attack.*"];
const damage = ["weapon.damage.*"];
const attackAndDamage = [...attacks, ...damage];

function axeMasteryWeapon(item, _system, rows) {
  if (!/axe/i.test(item.name)) return false;
  if (item.system.attackType === "melee") return true;
  return item.system.attackType === "thrown" && rows.some(row =>
    row.classKey === "axeman" && row.progressionName === "Power Hurler" && row.active);
}

function singleHanded(item) {
  return item.system.handedness === "one" || item.system.handedness === "off";
}

export function prestigeAbility(row) {
  const grant = row.progressionName ?? row.name;
  const rule = row.ruleName ?? grant;
  if (row.classKey === "axeman") {
    if (rule === "Axe Mastery") {
      const attackBonus = row.level >= 7 ? 2 : row.level >= 3 ? 1 : 0;
      const damageBonus = row.level >= 5 ? 2 : 1;
      return { family: "axeman.axeMastery", rank: row.level, effects: [
        {...modifier(attacks, attackBonus), weapon: axeMasteryWeapon},
        {...modifier(damage, damageBonus), weapon: axeMasteryWeapon}
      ] };
    }
    if (rule === "Power Hurler") return { effects: [],
      hint: "Extends your active Axe Mastery bonuses to thrown axes. Resolve a declared thrown Power Attack using the ability description." };
  }
  if (row.classKey === "duellist") {
    if (rule === "One-on-One") {
      const value = row.level >= 9 ? 5 : row.level >= 5 ? 3 : 1;
      return {family: "duellist.oneOnOne", rank: row.level, effects: [
        {...modifier(attackAndDamage, value, "", "Making a qualifying standard attack in a one-on-one duel"), weapon: singleHanded}
      ]};
    }
    if (rule === "Confidence") return {effects: [modifier(["skill.senseMotive"], 5, "", "Opposing a feint")],
      hint: "Offers +5 Sense Motive against feints. Use the written rule for automatic Will saves."};
    if (rule === "Opportunist") return {family: "duellist.opportunist", rank: row.level, temporary: true, effects: [],
      damageDice: () => row.level >= 7 ? "2d6" : "1d6",
      hint: "Activate for an attack of opportunity against a qualifying One-on-One opponent. Adds the extra damage dice once."};
  }
  if (row.classKey === "warlord") {
    if (rule === "Enemy Evaluation") return {effects: [
      modifier(attacks, 2, "", "Attacking the evaluated enemy after observing its combat actions for one round")
    ]};
    if (rule === "Never Surrender") return {effects: [
      modifier(["save.will"], 3, "", "Resisting a magical spell or ritual during combat")
    ], hint: "Offers +3 on qualifying Will saves. Use the written rule to choose the outcome of other qualifying Will saves."};
  }
  if (row.classKey === "savage" && (grant === "Simple Weapon Focus" || grant === "Simple Weapon Master")) {
    return {effects: [{...modifier(attacks, 1), weapon: item => /\bsimple\b/i.test(item.system.category)}]};
  }
  if (row.classKey === "houseAgent" && rule === "Word on the Street") {
    return {effects: [modifier(["task.diplomacy.gatherInformation"], 4, "", "Seeking rumours or gossip in the streets")]};
  }
  if (row.classKey === "gunderlandMercenary" && /^Blood Money\b/.test(grant)) {
    return {family: "gunderlandMercenary.bloodMoney", rank: row.level, effects: [
      modifier(["skill.*", "save.*"], 2, "morale", "Spending one daily use on this roll while receiving qualifying pay")
    ], hint: "Offers +2 morale on a qualifying skill check or save. Apply a weapon use to the individual attack or damage roll and track daily uses."};
  }
}
