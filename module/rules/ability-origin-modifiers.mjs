// Printed skill names are kept separate from their shared rank pools.
const taskTargets = {
  diplomacy: "task.diplomacy.diplomacy", gatherInformation: "task.diplomacy.gatherInformation",
  balance: "task.acrobatics.balance", jump: "task.acrobatics.jump", tumble: "task.acrobatics.tumble"
};

export function skillTargets(names) {
  return names.split(" ").map(name => taskTargets[name] ?? "skill." + name);
}

export function modifier(targets, value, type = "", condition = "") {
  return { targets, value, type, condition };
}

function skills(names, value = 2, condition = "", type = "racial") {
  return modifier(skillTargets(names), value, type, condition);
}

function save(key, value, condition, type = "racial") {
  return modifier(["save." + key], value, type, condition);
}

function weapons(action, names, value) {
  return modifier(names.split(" ").map(weapon => "weapon." + action + "." + weapon), value, "racial");
}

// These entries describe only their numeric components. Rerolls, proficiencies,
// and additional nonnumeric benefits remain in the complete trait description.
export const originModifiers = {
  "Feudal Court Training": [skills("diplomacy knowledgeNobility senseMotive")],
  "Oath and Banner": [save("will", 1, "Fear, intimidation or demoralization", "morale")],
  "Estate-Born": [skills("handleAnimal survival", 2, "On settled farmland, a noble estate, hunting preserve or rural heartland")],
  "Corvayner Sea Training": [skills("diplomacy professionSailor swim useRope")],
  "Sword Training": [weapons("attack", "broadsword armingsword", 1)],
  "Stone-Law Education": [skills("decipherScript knowledgeHistory knowledgeLocal senseMotive")],
  "Veiled Courtesy": [
    skills("diplomacy", 2, "A formal, legal, noble or bureaucratic interaction"),
    skills("diplomacy", -2, "Dealing with barbarians, nomads, pirates or others who disdain courtly indirection")
  ],
  "Pike Formation": [weapons("attack", "pike gunderlandpike", 1)],
  "Iron Will": [save("will", 1, "", "morale")],
  "Sea Legs": [skills("professionSailor acrobatics useRope")],
  "Paranoid": [skills("senseMotive"), skills("diplomacy", -2)],
  "Glacier-Born Endurance": [save("fort", 2, "Cold exposure, fatigue, exhaustion, starvation or a forced march")],
  "Death-House Rites": [skills("knowledgeReligion performRitual heal intimidate")],
  "Pale Court Reserve": [save("will", 1, "Fear, intimidation, terror or Corruption", "morale")],
  "Cold Naturalists": [skills("stealth perception survival", 2, "In a cold land")],
  "Vardalener War Training": [weapons("damage", "warsword broadsword warspear axe handaxe battleaxe greataxe throwingaxe nordheimirdoubleaxe nordhimerdoubleaxe", 2)],
  "Hill-March Hardened": [skills("climb survival perception")],
  "Armed Hospitality": [skills("senseMotive diplomacy", 2, "Guest-right, ransom, blood-price, a feud, surrender, a hostage exchange or armed negotiation")],
  "Ironwood Road-Wise": [skills("knowledgeLocal perception survival")],
  "Suspicious by Blood": [
    skills("senseMotive"), skills("diplomacy", -2, "Dealing with nobles, magistrates, officers or other formal authorities")
  ],
  "False Name Custom": [skills("bluff disguise forgery", 2, "Concealing identity, posing as a traveller, inventing credentials, avoiding legal attention, smuggling or misleading the authorities named in the trait")],
  "Deepwood Stalkers": [skills("stealth perception survival", 2, "In forest, jungle, thornland or similarly wooded terrain")],
  "Poison-Wise": [skills("craftAlchemy heal survival", 2, "Poisons, venoms, toxic plants, medicinal roots, antidotes or identifying dangerous flora or fauna")],
  "Unarmoured Defence": [{ ...modifier(["dodge"], 1, "dodge"), armour: "none" }],
  "Nimble": [skills("acrobatics")],
  "Hunter": [
    modifier(["weapon.attack.*"], 2, "circumstance", "Attacking a creature of the Animal type"),
    modifier(["weapon.damage.*"], 2, "circumstance", "Damaging an Animal, within one range increment if using a ranged weapon")
  ],
  "Survivalists": [skills("stealth perception survival", 2, "In a forest", "circumstance")],
  "Storm-Sign Instinct": [skills("perception survival knowledgeNature")],
  "Herd-Law": [skills("senseMotive intimidate diplomacy", 2, "A clan council, horse trade, oath, marriage, tribute, ransom, grazing rights or dealings with nomads or herdsmen")],
  "Road-Fort Upbringing": [skills("knowledgeLocal perception survival")],
  "Caravan Road-Wise": [skills("appraise diplomacy senseMotive", 2, "Trade, tolls, caravans, horse-dealing, border negotiations or dealings with merchants, guides, mercenaries or travellers")],
  "Sun-Bronze Discipline": [save("fort", 2, "Heat exposure, thirst, forced-march fatigue or nonmagical disease")],
  "Temple-State Upbringing": [skills("knowledgeReligion knowledgeNobility senseMotive")],
  "Seven-Wells Lore": [skills("survival perception knowledgeNature", 2, "In desert, badlands, salt flats, rocky waste, oasis land, caravan routes or other arid terrain")],
  "Guest-Shade Custom": [skills("diplomacy senseMotive knowledgeLocal", 2, "Hospitality, water-rights, tribal custom, shrine-law, ransom, safe passage, caravan disputes or truce")],
  "Night Bazaar Cunning": [skills("appraise bluff gatherInformation")],
  "Jungle-River Born": [skills("survival perception swim", 2, "In jungle, rainforest, river valley, savanna, floodplain, waterfall or similarly hot and heavily watered land")],
  "Drum and Mask Rites": [skills("performRitual intimidate knowledgeReligion", 2, "Ancestor worship, spirit masks, war drums, royal ceremonies, judgment, funerals, initiation or dealings with chiefs and spirit-priests")],
  "Leopard-Hand Courage": [save("will", 1, "Fear, intimidation or terror", "morale")],
  "Blackwater Born": [skills("stealth survival swim")],
  "Reed-Canoe Lore": [skills("professionSailor perception knowledgeLocal", 2, "Canoes, river travel, hidden channels, smuggling routes, flooded ruins, blackwater villages, reed markets or marsh passage")],
  "Fever and Venom Wise": [
    save("fort", 1, "Poison or disease"),
    skills("heal", 2, "Fever, venom, infection, narcotic lotus, swamp sickness, poisoned wounds or antidotes")
  ],
  "Imperial Protocol": [skills("diplomacy knowledgeNobility senseMotive")],
  "Canal-City Acumen": [skills("appraise gatherInformation knowledgeLocal", 2, "In a city, river port, canal district, trade office, market, ministry quarter or noble estate")],
  "Seal-Bound Authority": [skills("forgery decipherScript knowledgeLocal", 2, "Official documents, permits, court orders, tax records, travel papers, licences, seals, genealogies or bureaucratic procedure")],
  "Plateau-Hardened": [skills("climb survival perception")],
  "Bell-Temple Discipline": [skills("concentration knowledgeReligion performRitual")],
  "Oracle-House Listening": [skills("senseMotive perception gatherInformation", 2, "After at least one minute of quiet observation or careful listening")],
  "Caste-Court Protocol": [skills("diplomacy senseMotive knowledgeNobility", 2, "Caste rank, temple courts, noble households, royal ceremonies, marriage, patronage, sacred etiquette or palace intrigue")],
  "Spice-Market Cunning": [skills("appraise bluff gatherInformation", 2, "Spices, perfumes, medicines, poisons, silk, gems, temple goods, luxury trade, smugglers, court gossip or foreign merchants")],
  "Mountain-Hold Born": [skills("climb perception survival")],
  "Deep Road Instinct": [skills("disableDevice knowledgeDungeoneering", 2, "Tunnels, mines, caves, underground roads, unstable stone, sealed passages, deadfalls, cave-ins, bad air or hidden routes under mountains")],
  "Stone-Oath Custom": [skills("senseMotive diplomacy intimidate", 2, "Oaths, contracts, clan councils, mine rights, inheritance, blood-price, guild bargains, sworn service or disputes between holds")],
  "Storm-Reef Instinct": [skills("professionSailor perception survival")],
  "Black Sail Custom": [skills("bluff intimidate senseMotive", 2, "Pirates, smugglers, sailors, mutiny, ransom, black-market cargo, shipboard disputes, false flags or harbour criminals")],
  "Wreck-Hardened": [save("ref", 1, "Aboard a vessel, on docks or piers, sea cliffs, wet stone or unstable footing"), skills("swim", 2, "In rough water")]
};
