import { featKey, featRowKey } from "./feat-state.mjs";

const SAVES = "save.fort save.ref save.will";
const DIPLOMACY = "task.diplomacy.diplomacy";
const GATHER = "task.diplomacy.gatherInformation";

// Each option is resolved for one roll. The sheet's persistent bonus is already in its total.
const rules = {
  "Advanced Overrun": [["check.str", (_system, active) => active.has("superioroverrun") ? 0 : 6,
    "Knocking down an opponent with an overrun"]],
  "Animal Magnetism": [
    ["skill.bluff " + DIPLOMACY, 2, "The interaction qualifies for the usual social bonus"],
    ["skill.bluff " + DIPLOMACY, -2, "The interaction requires non-sexual subtlety, finesse or delicacy"]
  ],
  "Aura of Authority": [["save.will", system => {
    const ranks = system.skills?.intimidate?.ranks ?? 0;
    return ranks >= 11 ? 4 : ranks >= 8 ? 3 : 2;
  }, "Will save other than Corruption"]],
  "Brewmaster of Shem": [[SAVES, 2, "Under a Shemite city's temple protection against a spell or spell-like effect", "resistance"]],
  "Carouser": [["skill.bluff " + GATHER, 2, "Dealing with drinking companions after at least two hours of heavy drinking", "circumstance"]],
  "Dangerous Insinuations": [["skill.bluff " + DIPLOMACY + " skill.perform", 2, "Inciting distrust or paranoia", "competence"]],
  "Dominating Demeanour": [["skill.intimidate", 2, "Imposing authority in a qualifying sexual situation (+2 beyond the sheet bonus)"]],
  "Endurance": [
    ["skill.swim", 4, "Resisting nonlethal damage while swimming"],
    ["check.con", 4, "Continuing a run, forced march, holding breath, or resisting nonlethal damage from hunger or thirst"],
    ["save.fort", 4, "Resisting nonlethal damage from heat or cold, or damage from suffocation"]
  ],
  "Flame-Marked": [["skill.concentration", 4, "Using Heart of Flames", "insight"]],
  "Gossip": [[GATHER + " skill.knowledge*", 4, "Learning about people currently active in society"]],
  "Greater Trip": [["check.str", 2, "Tripping an opponent"]],
  "Improved Bull Rush": [["check.str", 4, "Opposed Strength check to push back the defender"]],
  "Improved Chariot Overrun": [["check.str", 4, "Knocking down an opponent in a chariot overrun"]],
  "Improved Overrun": [["check.str", (_system, active) =>
    active.has("advancedoverrun") || active.has("superioroverrun") ? 0 : 4, "Knocking down an opponent with an overrun"]],
  "Improved Trip": [["check.str", 4, "Tripping an opponent"]],
  "Informants": [[GATHER, 5, "Using an established network in its chosen city (pay the check's cost)", "circumstance"]],
  "Man of Will": [[SAVES, 1, "Within the Constitution-modifier duration after saving against a sorcerer's targeted spell"]],
  "Master Tracker": [["task.perception.search skill.survival", 4, "Tracking"]],
  "Master of the Art": [["skill.knowledgeWarfare", 4, "Opponent lacks Tactical Mind (+4 beyond the sheet bonus)"]],
  "No Honour": [["save.will", 3, "Will save other than Corruption", "morale"]],
  "One With Nature": [
    ["skill.survival", 4, "Survival check in a chosen environment"],
    [SAVES, 2, "Resisting severe weather in a chosen environment"]
  ],
  "Paragon of Loyalty": [[DIPLOMACY, 4, "Dealing with someone who shares an Allegiance", "competence"]],
  "Pict Slayer": [[SAVES + " skill.bluff task.perception.listen skill.senseMotive task.perception.spot skill.survival", 2, "Against Picts"]],
  "Pictish Blood": [[DIPLOMACY + " skill.senseMotive", 2, "Dealing with Picts", "circumstance"]],
  "Poison Use": [["save.fort", 1, "Resisting poison", "resistance"]],
  "Power Bull Rush": [["check.str", 5, "Initiating a bull rush"]],
  "Resist Temptation": [["save.will", 4, "Resisting an attitude-altering spell or spell-like effect", "resistance"]],
  "Run": [["task.acrobatics.jump", 4, "Jumping after a running start"]],
  "Scan the Crowd": [["task.perception.spot skill.senseMotive", 2, "Looking for a threat in a group of at least five", "competence"]],
  "Sea Legs": [["skill.climb skill.concentration task.acrobatics.jump skill.useRope", 2, "Aboard a ship", "competence"]],
  "Sleep Mastery": [[SAVES, 2, "Resisting magic, drugs or poison that induce sleep or prevent waking"]],
  "Sneer": [[SAVES, 4, "Resisting Terror or fear", "resistance"]],
  "Superior Overrun": [["check.str", 8, "Knocking down an opponent with an overrun"]],
  "Tactical Mind": [["skill.knowledgeWarfare", 1, "At least one opponent lacks Tactical Mind (+1 beyond the sheet bonus)"]],
  "Tribal Spokesman": [[DIPLOMACY + " skill.senseMotive", 4, "Interaction involves members of nomad tribes", "insight"]],
  "Venomous Tongue": [["skill.intimidate", 2, "Intimidation or Bullying during a social encounter", "competence"]],
  "Wounded Fury": [[SAVES, (system, active) => {
    const hp = system.combat?.hp;
    if (!active.has("fightingmadness") || !hp?.max || hp.value > hp.max / 2) return 0;
    return hp.value <= hp.max / 4 ? 3 : 2;
  }, "Against a sorcerer's spell, spell-like, supernatural or extraordinary effect"]]
};

const byKey = new Map(Object.entries(rules).map(([name, entries]) => [featKey(name), {name, entries}]));

export function circumstanceFeatDescription(name) {
  return byKey.has(featKey(name)) ? "Offers the feat's qualifying modifier when rolling the relevant check or save." : "";
}

export function applicableFeatCircumstances(system, target) {
  const active = new Set((system.feats ?? []).filter(row => row.active !== false).map(featRowKey));
  const result = [];
  for (const key of active) {
    const rule = byKey.get(key);
    if (!rule) continue;
    for (const [targets, amount, label, type] of rule.entries) {
      const matches = targets.split(" ").some(t => t.endsWith("*") ? target.startsWith(t.slice(0, -1)) : t === target);
      if (!matches) continue;
      const value = typeof amount === "function" ? amount(system, active) : amount;
      if (value) result.push({feat: rule.name, label, value, type});
    }
  }
  return result;
}
