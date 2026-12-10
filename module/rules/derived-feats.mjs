import { featKey, featRowKey } from "./feat-state.mjs";

// The campaign pools ranks in four skills but retains the printed task limits.
export const FEAT_SKILL_TASKS = {
  acrobatics: { balance: "Balance", jump: "Jump", tumble: "Tumble" },
  diplomacy: { diplomacy: "Diplomacy (negotiation)", gatherInformation: "Gather Information" },
  perception: { listen: "Listen", search: "Search", spot: "Spot" },
  stealth: { hide: "Hide", moveSilently: "Move Silently" }
};

// Keys prefixed with a family name represent the whole family or one named specialty.
// Dotted keys name one particular use of a consolidated campaign skill.
const SKILL_RULES = {
  acrobatic: [2, "acrobatics.jump", "acrobatics.tumble"],
  agile: [2, "acrobatics.balance", "escapeArtist"],
  alertness: [2, "perception.listen", "perception.spot"],
  animalaffinity: [2, "handleAnimal", "ride"],
  animalmagnetism: [2, "intimidate"],
  athletic: [2, "climb", "swim"],
  bodypaintfocus: [3, "craftbodypaint"],
  clarity: [4, "perception"],
  craftsman: [2, "craft"],
  deceitful: [2, "disguise", "forgery"],
  defthands: [2, "sleightOfHand", "useRope"],
  diligent: [2, "appraise", "decipherScript"],
  dominatingdemeanour: [2, "intimidate"],
  drumfocus: [3, "performtalkingdrum"],
  investigator: [2, "diplomacy.gatherInformation", "perception.search"],
  keeperofthefourthmysteryofyinepu: [2, "professionmummifier", "craftherbalism", "craftalchemy", "performritual"],
  knowledgeable: [2, "knowledge"],
  leapandspring: [3, "acrobatics.jump"],
  maskfocus: [3, "craftmask"],
  masteroftheart: [2, "knowledgewarfare"],
  negotiator: [2, "diplomacy.diplomacy", "senseMotive"],
  nimblefingers: [2, "disableDevice", "openLock"],
  performer: [2, "perform"],
  persuasive: [2, "bluff", "intimidate"],
  pictishblood: [1, "acrobatics.jump", "acrobatics.tumble"],
  selfsufficient: [2, "heal", "survival"],
  stealthy: [2, "stealth"],
  stygianphysician: [2, "craftherbalism", "heal", "professionmummifier"],
  tacticalmind: [2, "knowledgewarfare"],
  unfettered: [2, "escapeArtist", "openLock"]
};

const DESCRIPTIONS = {
  acrobatic: "+2 on Jump and Tumble uses of Acrobatics.",
  agile: "+2 on Escape Artist and the Balance use of Acrobatics.",
  alertness: "+2 on Listen and Spot uses of Perception.",
  animalmagnetism: "+2 to Intimidate. Resolve the alternative Bluff and Diplomacy modifiers for the situation.",
  auraofauthority: "Applies the rank-based Intimidate bonus. Apply the qualifying Will-save bonus for the encounter.",
  dominatingdemeanour: "+2 to Intimidate. Apply the further increase in qualifying situations.",
  drumfocus: "+3 on Perform (talking drum). Refer to the feat when substituting a ritual performance.",
  hard: "+1 damage reduction per active selection.",
  dodge: "+1 Dodge Defence.",
  parry: "+1 Parry Defence.",
  improvedinitiative: "+4 to initiative.",
  greaterinitiative: "+4 to initiative, stacking with Improved Initiative.",
  greatfortitude: "+2 to Fortitude saves.",
  lightningreflexes: "+2 to Reflex saves.",
  ironwill: "+2 to Will saves.",
  fleetfooted: "Adds speed for the current armour and load, up to three active selections.",
  run: "Adjusts the running multiplier for the current armour and load. Apply the running-start Jump bonus on qualifying checks.",
  lightfooted: "Adds +1 to Dodge and Stealth when unarmoured and carrying at most 20 lb. Resolve the sneak attack die on qualifying hits.",
  leapandspring: "+3 on the Jump use of Acrobatics and class-skill status for its shared rank pool.",
  investigator: "+2 on gathering information with Diplomacy and searching with Perception.",
  knowledgeable: "+2 to all Knowledge checks, including named specialties.",
  negotiator: "+2 to Sense Motive and the negotiation use of Diplomacy.",
  pictishblood: "+1 on Jump and Tumble uses of Acrobatics. Apply the social bonuses when dealing with Picts.",
  skillfocus: "+3 on the chosen skill or task. Enter a skill name or a specialty such as Craft (herbalism).",
  snapjudgement: "+4 competence to Sense Motive, or +6 with noble levels or active Noble Blood.",
  tacticalmind: "+2 on Knowledge (warfare). Apply the additional point against qualifying opponents.",
  tribalspokesman: "Marks Diplomacy and Sense Motive as class skills. Apply the insight bonus for qualifying tribal interactions.",
  keeperofthefourthmysteryofyinepu: "+2 to the four named skill specialties. Resolve the other benefits and costs using the feat rules."
};

export function derivedFeatDescription(name) {
  const key = featKey(name);
  if (DESCRIPTIONS[key]) return DESCRIPTIONS[key];
  const rule = SKILL_RULES[key];
  if (!rule) return "";
  return `Adds +${rule[0]} to the listed skills on the sheet and their rolls.`;
}

const CUSTOM_FAMILIES = { crafts: "craft", performs: "perform", professions: "profession", knowledge: "knowledge" };

export function getDerivedFeatModifiers(system, equippedArmor = []) {
  const rows = (system.feats ?? []).filter(row => row.active !== false);
  const active = new Set(rows.map(featRowKey));
  const counts = key => rows.filter(row => featRowKey(row) === key).length;
  const bonuses = new Map();
  const add = (target, value) => bonuses.set(target, (bonuses.get(target) ?? 0) + value);
  for (const key of active) {
    const rule = SKILL_RULES[key];
    if (rule) for (const target of rule.slice(1)) add(target, rule[0]);
  }
  if (active.has("snapjudgement")) {
    const noble = (system.classes ?? []).some(row => featKey(row.classKey) === "noble" && row.level > 0);
    add("senseMotive", noble || active.has("nobleblood") ? 6 : 4);
  }
  if (active.has("auraofauthority")) {
    const ranks = system.skills?.intimidate?.ranks ?? 0;
    add("intimidate", ranks >= 11 ? 4 : ranks >= 8 ? 3 : 2);
  }
  const focus = new Set(rows.filter(row => featRowKey(row) === "skillfocus")
    .map(row => featKey(row.selection)).filter(Boolean));
  const classSkills = new Set();
  if (active.has("leapandspring")) classSkills.add("acrobatics");
  if (active.has("tribalspokesman")) {
    classSkills.add("diplomacy");
    classSkills.add("senseMotive");
  }
  const worn = equippedArmor.filter(item => !/shield|buckler/i.test(item.system?.category || item.name));
  const types = worn.map(item => item.system?.category ?? "");
  const mediumHeavy = types.some(type => /medium|heavy/i.test(type));
  const lightOrNone = types.every(type => /light/i.test(type));
  return {
    saves: { fort: active.has("greatfortitude") ? 2 : 0, ref: active.has("lightningreflexes") ? 2 : 0,
      will: active.has("ironwill") ? 2 : 0 },
    initiative: (active.has("improvedinitiative") ? 4 : 0) + (active.has("greaterinitiative") ? 4 : 0),
    dodge: active.has("dodge") ? 1 : 0,
    parry: active.has("parry") ? 1 : 0,
    dr: counts("hard"),
    classSkills,
    skillBonus(key, label) {
      const family = CUSTOM_FAMILIES[key] ?? (key.startsWith("knowledge") ? "knowledge" : "");
      const skill = featKey(label || key);
      const qualified = family && !skill.startsWith(family) ? family + skill : skill;
      const targets = new Set([key, qualified, family].filter(Boolean));
      let total = 0;
      for (const target of targets) total += bonuses.get(target) ?? 0;
      if (qualified && qualified !== family && focus.has(qualified)) total += 3;
      return total;
    },
    skillTaskBonus(key, task) {
      const taskFocus = focus.has(featKey(task)) || focus.has(featKey(FEAT_SKILL_TASKS[key]?.[task]));
      // A single Skill Focus cannot stack with itself on one check.
      return (bonuses.get(key + "." + task) ?? 0) + (taskFocus && !focus.has(featKey(key)) ? 3 : 0);
    },
    movement(load) {
      if (load === "Overloaded") return { speed: 0, runMultiplier: null };
      const fleet = Math.min(3, counts("fleetfooted"));
      let speed = 0;
      if (mediumHeavy) speed = 5 * fleet;
      else if (lightOrNone && load !== "Heavy") speed = 10 * fleet;
      let runMultiplier = null;
      if (active.has("run")) {
        if (lightOrNone && load === "Light") runMultiplier = 5;
        else if (mediumHeavy || ["Medium", "Heavy"].includes(load)) runMultiplier = 4;
      }
      return { speed, runMultiplier };
    },
    lightFooted(weight) {
      return active.has("lightfooted") && worn.length === 0 && weight <= 20 ? 1 : 0;
    }
  };
}
