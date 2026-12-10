import { featRowKey } from "./feat-state.mjs";

// These three effects are mutually exclusive. An active Fighting-Madness feat
// keeps its own printed bonuses even when a character also knows Greater Crimson Mist.
export function getCombatFury(feats, abilities) {
  const madness = feats?.some(row => featRowKey(row) === "fightingmadness" &&
    row.active !== false && (row.activationInitialized || row.ruleName));
  if (madness) return { active: true, str: 4, con: 4, dex: 0, will: 2, dodge: -2, parry: -2, speed: 0 };
  const grants = abilities.filter(r => r.active && r.classKey === "barbarian" && /Crimson Mist/i.test(r.progressionName));
  const grant = grants.sort((a, b) => b.level - a.level)[0];
  if (!grant) return { active: false, str: 0, con: 0, dex: 0, will: 0, dodge: 0, parry: 0, speed: 0 };
  const greater = grant.classLevel >= 11;
  if (grant.ruleName === "Fighting Frenzy") {
    return { active: true, str: greater ? 4 : 2, con: 0, dex: greater ? 6 : 4,
      will: greater ? 3 : 2, dodge: 0, parry: -2, speed: 10 };
  }
  return { active: true, str: greater ? 6 : 4, con: greater ? 6 : 4, dex: 0,
    will: greater ? 3 : 2, dodge: -2, parry: -2, speed: 0 };
}
