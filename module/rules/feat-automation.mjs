import { featKey, featRowKey, hasActiveFeat } from "./feat-state.mjs";
import { derivedFeatDescription } from "./derived-feats.mjs";
import { combatFeatAutomation } from "./combat-feats.mjs";
import { circumstanceFeatDescription } from "./feat-circumstances.mjs";

const EFFECTS = {
  toughness: "Adds 1 maximum HP per character level, to a maximum of +10.",
  powerattack: "Trades melee attack for damage up to your base attack bonus. Two-handed weapons double the damage bonus. Light manufactured weapons receive only the attack penalty.",
  combatexpertise: "Trades melee attack for an equal bonus to Dodge and Parry, up to +5 or your base attack bonus.",
  recklessattack: "Trades Dodge and Parry for an equal melee damage bonus, up to your base attack bonus.",
  pointblankshot: "Adds +1 to ranged attack and damage within 30 ft. With no measurable target, turn this on when the target is in range.",
  eagleeye: "Extends Point Blank Shot range to 60 ft. Resolve other point-blank abilities using the feat rules.",
  rapidshot: "Adds one attack at your highest bonus to a ranged full attack and applies −2 to each attack in that sequence.",
  fightingmadness: "Applies +4 Strength and Constitution to derived statistics, grants temporary HP and +2 Will, and subtracts 2 Defence. Suppresses finesse and Combat Expertise. Track duration, daily use and restricted actions during play.",
  hexer: "Adds +2 to magic attacks for Curses spells.",
  summoner: "Adds +2 to magic attacks for Summoning spells.",
  touchofpower: "Adds +1 to magic attacks delivered by touch.",
  improvedevileye: "Adds +1 to magic attacks delivered by the Evil Eye.",
  adept: "Shows the reduced casting time for spells of the selected style. The one-spell-per-round limit still applies."
};

const SELECTED = new Set(["adept", "skillfocus", "weaponfocus", "greaterweaponfocus", "weaponspecialisation",
  "greaterweaponspecialisation", "improvedcritical", "greatercritical", "signatureweapon", "weaponpanache"]);

export function hasFeatSelection(row) {
  return SELECTED.has(featRowKey(row));
}

export function getFeatAutomation(row) {
  const name = row.ruleName || row.name;
  const base = EFFECTS[featRowKey(row)] || derivedFeatDescription(name) || combatFeatAutomation(row);
  return [base, circumstanceFeatDescription(name)].filter(Boolean).join(" ") ||
    "Use this feat when its requirements apply. Resolve its rules in play or add a modifier below.";
}

export function adeptCastingTime(rows, entry) {
  const style = featKey(entry.style);
  if (!style || !entry.castingTime || hasActiveFeat(rows, "Fighting-Madness") ||
      !(rows ?? []).some(row => featRowKey(row) === "adept" && row.active !== false && featKey(row.selection) === style)) return "";
  const time = entry.castingTime.trim();
  if (/^(?:1|one|a)?\s*(?:full[- ]?)?round(?: action)?\.?$/i.test(time)) return "1 standard action";
  if (/^(?:1|one|a)?\s*standard action\.?$/i.test(time)) return "1 free action";
  const duration = time.match(/^(\d+(?:\.\d+)?)\s+(round|minute|hour|day|week)s?\.?$/i);
  if (!duration) return "Half the listed casting time";
  const amount = Number(duration[1]) / 2;
  return `${amount} ${duration[2].toLowerCase()}${amount === 1 ? "" : "s"}`;
}
