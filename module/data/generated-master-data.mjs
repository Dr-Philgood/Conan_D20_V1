// Reference data for advancement, class choices, and the homebrew setting.

export const CONAN_MASTER_BOOKS = {
  "CR": "Conan 2e: Core Rulebook",
  "Fine": "Conan 1e: Hyboria's Finest",
  "Fierce": "Conan 1e: Hyboria's Fiercest",
  "Fall": "Conan 1e: Hyboria's Fallen",
  "WC": "Conan 2e: Warrior's Companion",
  "SoS": "Conan 2e: Secrets of Skelos",
  "PGHA": "Conan 2e: Players Guide to the Hyborian Age",
  "AFW": "Conan 1e: Aqualonia Flower of the West",
  "ATR": "Conan 1e: Across the Thunder River",
  "TFC": "Conan 1e: The Free Companies",
  "PI": "Conan 1e: Pirate Isles",
  "SGS": "Conan 1e: Shem Gateway to the South",
  "RRK": "Conan 2e: Return to the Road of Kings",
  "MCR": "Conan 1e: Messantia - City of Riches, Book II: Secrets of the Streets (Book II)",
  "AZ": "Conan 1e: Argos and Zingara",
  "SSS": "Conan1e: Stygia - Serpent of the South",
  "TTT": "Conan 1e: Tito's Trading Post",
  "HBC": "Homebrew Content",
  "FF": "Conan 1e: Faith and Fervour"
};

export const CONAN_LEVEL_PROGRESSION = [
  {
    "level": 1,
    "xp": 0,
    "maxSkillRanks": 4,
    "generalFeats": 1,
    "featGained": true,
    "singleAbilityIncrease": false,
    "allAbilityIncrease": false,
    "notes": "Starting character"
  },
  {
    "level": 2,
    "xp": 1000,
    "maxSkillRanks": 5,
    "generalFeats": 1,
    "featGained": false,
    "singleAbilityIncrease": false,
    "allAbilityIncrease": false,
    "notes": ""
  },
  {
    "level": 3,
    "xp": 3000,
    "maxSkillRanks": 6,
    "generalFeats": 2,
    "featGained": true,
    "singleAbilityIncrease": false,
    "allAbilityIncrease": false,
    "notes": ""
  },
  {
    "level": 4,
    "xp": 6000,
    "maxSkillRanks": 7,
    "generalFeats": 2,
    "featGained": false,
    "singleAbilityIncrease": true,
    "allAbilityIncrease": false,
    "notes": ""
  },
  {
    "level": 5,
    "xp": 10000,
    "maxSkillRanks": 8,
    "generalFeats": 2,
    "featGained": false,
    "singleAbilityIncrease": false,
    "allAbilityIncrease": false,
    "notes": ""
  },
  {
    "level": 6,
    "xp": 15000,
    "maxSkillRanks": 9,
    "generalFeats": 3,
    "featGained": true,
    "singleAbilityIncrease": false,
    "allAbilityIncrease": true,
    "notes": ""
  },
  {
    "level": 7,
    "xp": 21000,
    "maxSkillRanks": 10,
    "generalFeats": 3,
    "featGained": false,
    "singleAbilityIncrease": false,
    "allAbilityIncrease": false,
    "notes": ""
  },
  {
    "level": 8,
    "xp": 28000,
    "maxSkillRanks": 11,
    "generalFeats": 3,
    "featGained": false,
    "singleAbilityIncrease": true,
    "allAbilityIncrease": false,
    "notes": ""
  },
  {
    "level": 9,
    "xp": 36000,
    "maxSkillRanks": 12,
    "generalFeats": 4,
    "featGained": true,
    "singleAbilityIncrease": false,
    "allAbilityIncrease": false,
    "notes": ""
  },
  {
    "level": 10,
    "xp": 45000,
    "maxSkillRanks": 13,
    "generalFeats": 4,
    "featGained": false,
    "singleAbilityIncrease": false,
    "allAbilityIncrease": true,
    "notes": ""
  },
  {
    "level": 11,
    "xp": 55000,
    "maxSkillRanks": 14,
    "generalFeats": 4,
    "featGained": false,
    "singleAbilityIncrease": false,
    "allAbilityIncrease": false,
    "notes": "Hit points use the fixed class-based award from this level onward"
  },
  {
    "level": 12,
    "xp": 66000,
    "maxSkillRanks": 15,
    "generalFeats": 5,
    "featGained": true,
    "singleAbilityIncrease": true,
    "allAbilityIncrease": false,
    "notes": ""
  },
  {
    "level": 13,
    "xp": 78000,
    "maxSkillRanks": 16,
    "generalFeats": 5,
    "featGained": false,
    "singleAbilityIncrease": false,
    "allAbilityIncrease": false,
    "notes": ""
  },
  {
    "level": 14,
    "xp": 91000,
    "maxSkillRanks": 17,
    "generalFeats": 5,
    "featGained": false,
    "singleAbilityIncrease": false,
    "allAbilityIncrease": true,
    "notes": ""
  },
  {
    "level": 15,
    "xp": 105000,
    "maxSkillRanks": 18,
    "generalFeats": 6,
    "featGained": true,
    "singleAbilityIncrease": false,
    "allAbilityIncrease": false,
    "notes": ""
  },
  {
    "level": 16,
    "xp": 120000,
    "maxSkillRanks": 19,
    "generalFeats": 6,
    "featGained": false,
    "singleAbilityIncrease": true,
    "allAbilityIncrease": false,
    "notes": ""
  },
  {
    "level": 17,
    "xp": 136000,
    "maxSkillRanks": 20,
    "generalFeats": 6,
    "featGained": false,
    "singleAbilityIncrease": false,
    "allAbilityIncrease": false,
    "notes": ""
  },
  {
    "level": 18,
    "xp": 153000,
    "maxSkillRanks": 21,
    "generalFeats": 7,
    "featGained": true,
    "singleAbilityIncrease": false,
    "allAbilityIncrease": true,
    "notes": ""
  },
  {
    "level": 19,
    "xp": 171000,
    "maxSkillRanks": 22,
    "generalFeats": 7,
    "featGained": false,
    "singleAbilityIncrease": false,
    "allAbilityIncrease": false,
    "notes": ""
  },
  {
    "level": 20,
    "xp": 190000,
    "maxSkillRanks": 23,
    "generalFeats": 7,
    "featGained": false,
    "singleAbilityIncrease": true,
    "allAbilityIncrease": false,
    "notes": ""
  }
];

export const CONAN_ORIGINS = [
  {
    "name": "Auvrennais",
    "group": "The Eld Varendi",
    "traits": [
      "Feudal Court Training: +2 racial bonus to all Diplomacy, Knowledge (nobility)and Sense Motive checks. Auvrennais life is shaped by oaths, estates, noble courts, marriage alliances and the constant weighing of honour against advantage. Even common-born Auvrennais learn the manners of lords, knights and landholders, for a careless word before the wrong banner can ruin a family.",
      "Oath and Banner: +1 morale bonus to Will saving throws against fear, intimidation and demoralization effects. Auvrennais are raised beneath banners, household crests and sworn obligations. Whether noble-born or peasant levy, they are taught that shame before one's lord, family or companions is worse than pain.",
      "Estate-Born: +2 racial bonus to all Handle Animal and Survival checks made in settled farmland, noble estates, hunting preserves or rural heartland terrain. Auvrenne is a land of manors, fields, horse farms, vineyards, hunting woods and tenant villages. Its people grow up around livestock, estate boundaries, harvest roads and the rhythms of noble landholding."
    ],
    "skills": "Diplomacy, Knowledge (local), Knowledge (nobility), Ride",
    "featOptions": "- Noble Blood\n- Negotiator\n- Paragon of Loyalty\n- Skill Focus (Knowledge (nobility))\n- Animal Affinity",
    "favoredClasses": [
      "Noble",
      "Soldier"
    ],
    "restrictedClasses": [
      "Nomad"
    ],
    "primaryLanguage": "Auvrennais",
    "secondaryLanguages": [
      "Modern Damarene",
      "Valcerano",
      "Sorenzese",
      "Hohenmarkisch",
      "Vardish",
      "Raukan tongues",
      "Karszic",
      "Narukan"
    ],
    "masterId": "origins-1",
    "aliases": [
      "Caldrayni"
    ]
  },
  {
    "name": "Corvayner",
    "group": "The Eld Varendi",
    "traits": [
      "Corvayner Sea Training: +2 racial bonus to all Diplomacy, Profession (sailor), Swim and Use Rope checks: The arts of ferreting out information about trading opportunities and taking by piracy whatever opportunities they cannot take by trade have been in the Corvayner blood on almost equal measure for generations.",
      "Sword Training:+1 racial bonus to all attack rolls made with the broadsword and arming sword: The Corvayner are among the most expert swordsmen of the known world. They employ a highly developed and scientific approach to the study of swordsmanship.",
      "Martial Weapon Proficiency: Arming Sword: Corvayne League swordsmanship is taught in both formal fencing schools and the back streets of every city, which are no less strict; though many Corvayner learn to wield only the civilian arming sword rather than the more military broadsword."
    ],
    "skills": "Diplomacy, Knowledge (local), Profession (sailor), Swim",
    "featOptions": "- Sea Legs\n- Athletic\n- Negotiator\n- Skill Focus (Profession (sailor))\n- Weapon Focus (arming sword)",
    "favoredClasses": [
      "Thief",
      "Pirate"
    ],
    "restrictedClasses": [
      "Barbarian"
    ],
    "primaryLanguage": "Modern Damarene",
    "secondaryLanguages": [
      "Auvrennais",
      "Valcerano",
      "Sorenzese",
      "Hohenmarkisch",
      "Kharvetian",
      "Morcairnic"
    ],
    "masterId": "origins-2",
    "aliases": [
      "Corvayni"
    ]
  },
  {
    "name": "Sorenzan",
    "group": "The Eld Varendi",
    "traits": [
      "Stone-Law Education: +2 racial bonus to all Decipher Script, Knowledge (history), Knowledge (local) and Sense Motive checks. Sorenza is a land of archives, court records, magistrates, old treaties, ancestral grievances and written judgments. Its people are taught that memory is power and that law, once recorded, can be sharper than steel.",
      "Veiled Courtesy: +2 racial bonus to Diplomacy checks made in formal, legal, noble or bureaucratic situations, but -2 penalty to Diplomacy checks with barbarians, nomads, pirates or others who disdain courtly indirection. Sorenzan speech is precise, layered and cautious; among civilized courts this is admired, but among rougher peoples it often sounds evasive, arrogant or cold.",
      "Codified Memory: A Sorenzan character may make Knowledge (history), Knowledge (nobility), and Decipher Script checks untrained. In addition, once per game session, the character may reroll one failed check with one of those skills, but must accept the second result. Sorenzan are raised among records, petitions, family claims, border disputes, and ancestral scandals. Even commoners absorb fragments of law and history that would be formal scholarship elsewhere."
    ],
    "skills": "Decipher Script, Knowledge (history), Knowledge (local) and Sense Motive",
    "featOptions": "- Great Library\n- Diligent\n- Investigator\n- Knowledgeable\n- Skill Focus (Knowledge (history))",
    "favoredClasses": [
      "Noble",
      "Scholar"
    ],
    "restrictedClasses": [
      "Barbarian"
    ],
    "primaryLanguage": "Sorenzese",
    "secondaryLanguages": [
      "Auvrennais",
      "Valcerano",
      "Modern Damarene",
      "Hohenmarkisch",
      "Vardish",
      "Skarnish",
      "Kharvetian",
      "Morcairnic",
      "Narukan River Speech"
    ],
    "masterId": "origins-3",
    "aliases": [
      "Mournessi"
    ]
  },
  {
    "name": "Hohenmarker",
    "group": "The Eld Varendi",
    "traits": [
      "Pike Formation: +1 racial bonus to attack with the Pike & Gunderland Pike: Hohenmark's strength does not lie in reckless charges or individual sword-glory, but in ranks of disciplined pikemen holding road, gate, bridge and pass against enemies who would break lesser men. From the narrow streets of Passwatch to the wind-cut approaches of the Great Pass, Hohenmarker soldiers are drilled to fight shoulder to shoulder, presenting a wall of spearpoints that cavalry, raiders and hill-warriors learn to fear. A lone Hohenmarker with a pike may be only one man; a dozen together are a moving fortress.",
      "Martial Weapon Proficiency: Pike:In Hohenmark, the pike is more than a soldier's weapon. It is a civic duty. Town militias, caravan guards, toll-house wardens, road levies and fortress servants all receive some instruction in its use. A merchant's son may never campaign beyond the gate, and a scribe may never stand in the shield-line, but both know how to take a place in formation when the alarm bells sound. The Great Pass has survived because every Hohenmarker understands that walls fail when the people behind them cannot hold a line.",
      "Iron Will: +1 morale bonus to all Will saving throws: Hohenmarker are counted among the most reliable soldiers in Varinthia, not because they are fearless, but because they have been raised to master fear. Their homeland is a place of avalanches, siege roads, ambushes, toll disputes, desperate caravans and foreign armies testing the pass. A Hohenmarker learns early that panic kills more surely than steel. Whether facing raiders in a mountain storm, sorcery in a ruined watchtower, or the slow terror of an army marching toward the gates, the people of Hohenmark are taught to stand, breathe, and obey the signal. Their courage is not flamboyant. It is grim, practical and difficult to break."
    ],
    "skills": "Craft (weaponsmith) or Knowledge (military tactics), Knowledge (local) and any two other skills chosen by the player.",
    "featOptions": "- Combat Reflexes\n- Endurance\n- Iron Will\n- Shield Proficiency\n- Weapon Focus (pike)",
    "favoredClasses": [
      "Soldier",
      "Borderer"
    ],
    "restrictedClasses": [
      "Pirate"
    ],
    "primaryLanguage": "Hohenmarkisch",
    "secondaryLanguages": [
      "Auvrennais",
      "Valcerano",
      "Modern Damarene",
      "Sorenzese",
      "Ardevan",
      "Kharvetian"
    ],
    "masterId": "origins-4",
    "aliases": [
      "Thalmyri"
    ]
  },
  {
    "name": "Valceran",
    "group": "The Eld Varendi",
    "traits": [
      "Sea Legs: +2 racial bonus to all Profession (sailor), Acrobatics and Use Rope checks: The Valceran do a fair amount of trading on the sea but indulge in even more raiding. Valceran buccaneers are almost as feared as the pirates of the Morcairn Isles.",
      "Knife in the Dark: All Valceran begin play with a +1d6 sneak attack. This is treated exactly like the thief class feature of the same name (see page 73). It stacks with the sneak attack class feature from the thief class or from any other class that grants it.",
      "Paranoid:+2 racial bonus to all Sense Motive checks but a -2 racial penalty to all Diplomacy checks: The Valceran are naturally wary of others' motives and assume the worst about their own countrymen and foreigners alike. This suspicious nature can be useful at times but tends to cause negotiation to break down into mutual paranoia and hatred, making the Valceran poor diplomats."
    ],
    "skills": "Profession (Sailor), Bluff, Acrobatics Use Rope",
    "featOptions": "- Animal Magnetism\n- Deceitful\n- Improved Initiative\n- Sea Legs\n- Stealthy",
    "favoredClasses": [
      "Noble",
      "Temptress"
    ],
    "restrictedClasses": [
      "Barbarian"
    ],
    "primaryLanguage": "Valcerano",
    "secondaryLanguages": [
      "Auvrennais",
      "Hohenmarkisch",
      "Modern Damarene",
      "Sorenzese",
      "Ardevan",
      "Narukan"
    ],
    "masterId": "origins-5",
    "aliases": [
      "Vel Morathi"
    ]
  },
  {
    "name": "Skarnholmer",
    "group": "The Rhimeborn",
    "traits": [
      "Glacier-Born Endurance: +2 racial bonus to all Fortitude saves against cold exposure, fatigue, exhaustion, starvation, and forced marches. Skarnholmer children are raised in mountain keeps, ice valleys, thin air, and long winters where weakness is not pitied. Their bodies are trained by cold halls, poor harvests, steep roads, and the expectation that a noble face must never show suffering.",
      "Death-House Rites: +2 racial bonus to all Knowledge (religion), Perform (ritual), Heal, and Intimidate checks. Skarnholmer culture is steeped in death temples and ancestral obligation. Even commoners know the proper words over a corpse, the signs of a cursed bloodline, and the difference between grief, omen, and warning.",
      "Pale Court Reserve: +1 morale bonus to all Will saving throws against fear, intimidation, terror, and Corruption. Skarnholmer are trained to master the face, still the breath, and bury panic beneath ritual composure. They are not fearless because they lack imagination; they are fearless because fear is considered a private matter between the living and their dead."
    ],
    "skills": "Knowledge (religion), Perform (ritual), Intimidate, Survival",
    "featOptions": "- Endurance\n- Great Fortitude\n- Iron Will\n- Religiously Driven\n- Skill Focus (Knowledge (religion))",
    "favoredClasses": [
      "Noble",
      "Scholar"
    ],
    "restrictedClasses": [
      "Pirate"
    ],
    "primaryLanguage": "Skarnish",
    "secondaryLanguages": [
      "Vardish",
      "Sorenzese",
      "Kharvetian",
      "Sarkhani",
      "Morcairnic"
    ],
    "masterId": "origins-6",
    "aliases": [
      "Skarnholli"
    ]
  },
  {
    "name": "Vardalener",
    "group": "The Rhimeborn",
    "traits": [
      "Cold Naturalists: +2 racial bonus to all Stealth, Perception and Survival checks made in any cold land: The Vardalener are not such expert outdoorsmen as the Drovic, concerning themselves with valour more than with woodcraft.",
      "Vardalener War Training: +2 racial bonus to damage rolls with Warswords, Broadswords, Axes, War Spears ; The Vardalener favor heavy blows and though their technique is perhaps unsophisticated, they have a great deal of practice at delivering hard blows.",
      "Weapon Familiarity: Vardalener can wield war swords as though they were martial weapons rather than exotic weapons."
    ],
    "skills": "Climb, Knowledge (local), Intimidate, Survival",
    "featOptions": "- Athletic\n- Endurance\n- Great Fortitude\n- Power Attack\n- Weapon Focus (war sword)",
    "favoredClasses": [
      "Barbarian",
      "Borderer"
    ],
    "restrictedClasses": [
      "Noble"
    ],
    "primaryLanguage": "Vardish",
    "secondaryLanguages": [
      "Raukan tongues",
      "Auvrennais",
      "Karszic",
      "Skarnish",
      "Morcairnic"
    ],
    "masterId": "origins-7",
    "aliases": [
      "Vhaldrunni"
    ]
  },
  {
    "name": "Ardevan",
    "group": "The Vossaric",
    "traits": [
      "Hill-March Hardened: +2 racial bonus to all Climb, Survival, and Perception checks.The Ardevan are raised among goat tracks, ruined towers, sheep paths, ambush ridges, and poor soil. They may not be elegant woodsmen, but they know how to move, hide, watch, and endure in rough border country.",
      "Armed Hospitality: +2 racial bonus to all Sense Motive and Diplomacy checks involving guest-right, ransom, blood-price, feuds, surrender terms, hostage exchange, or armed negotiation. Ardevan custom treats hospitality as sacred but never naive. A guest is protected until the fire dies, a prisoner has a price, and a feud can be settled if both sides still have enough kin left to bargain.",
      "Free Company Blood: Once per day, an Ardevan character may reroll a failed Fortitude save against fatigue, exhaustion, forced marches, hunger, thirst, or exposure, but must accept the second result. Ardeva produces caravan guards, mercenaries, hill scouts, and hard-bitten retainers who are used to bad roads, short rations, cold camps, and fighting for coin far from home."
    ],
    "skills": "Climb, Knowledge (local), Sense Motive, Survival",
    "featOptions": "- Athletic\n- Endurance\n- Negotiator\n- Paragon of Loyalty\n- Track",
    "favoredClasses": [
      "Borderer",
      "Soldier"
    ],
    "restrictedClasses": [
      "Noble",
      "Pirate"
    ],
    "primaryLanguage": "Ardevan",
    "secondaryLanguages": [
      "Valcerano",
      "Narukan",
      "Sembari",
      "Hohenmarkisch",
      "Varazani",
      "Kharvetian"
    ],
    "masterId": "origins-8",
    "aliases": [
      "Aram Vossi"
    ]
  },
  {
    "name": "Karszynian",
    "group": "The Vossaric",
    "traits": [
      "Ironwood Road-Wise: +2 racial bonus to all Knowledge (local), Perception, and Survival checks. Karszynian grow up around muddy roads, hidden paths, false tolls, poacher tracks, abandoned keeps, and travelers who are rarely what they claim to be.",
      "Suspicious by Blood: +2 racial bonus to all Sense Motive checks, but -2 racial penalty to Diplomacy checks made with nobles, magistrates, royal officers, or other representatives of formal authority. Karszynian suspicion keeps them alive, but it also makes them poor subjects. They assume every tax collector is a thief, every lord is a liar, and every written warrant is just a knife with better manners.",
      "False Name Custom: +2 racial bonus to all Bluff, Disguise, and Forgery checks made to conceal identity, pass as a traveler, invent credentials, avoid legal attention, smuggle goods, or mislead toll collectors, soldiers, magistrates, bounty hunters, and tax men. Karszynian grow up in a land of exiles, wanted men, forged charters, stolen seals, false toll rights, outlaw houses, and families who survive by remembering which name to use on which side of the road."
    ],
    "skills": "Bluff, Knowledge (local), Sense Motive, Survival",
    "featOptions": "- Alertness\n- Deceitful\n- Investigator\n- Stealthy\n- Street-Smart",
    "favoredClasses": [
      "Borderer",
      "Thief"
    ],
    "restrictedClasses": [
      "Noble",
      "Scholar"
    ],
    "primaryLanguage": "Karszic",
    "secondaryLanguages": [
      "Narukan",
      "Mavori",
      "Raukan tongues",
      "Auvrennais",
      "Vardish"
    ],
    "masterId": "origins-9",
    "aliases": [
      "Orvesski"
    ]
  },
  {
    "name": "Narukan Wilder",
    "group": "The Drovic",
    "traits": [
      "Deepwood Stalkers: +2 racial bonus to all Stealth, Perception, and Survival checks made in forests, jungles, thornlands, or other heavily wooded terrain. The Narukan are born into a world of hidden trails, animal signs, false paths, hanging moss, root-hollows, and silent watchers. Even those who leave the Wilds never fully lose the habit of moving as though every branch might betray them.",
      "Poison-Wise: +2 racial bonus to all Craft (alchemy), Heal, and Survival checks involving poisons, venoms, toxic plants, medicinal roots, antidotes, or identifying dangerous flora and fauna. Narukan clans know which berries bring sleep, which moss draws infection, which sap blinds, and which root can pull venom from the blood. This knowledge is treated as practical survival, not sorcery.",
      "Unarmoured Defence: +1 dodge bonus to Dodge Defence when unarmoured: The Narukan usually do not wear armour and so have had to become expert at avoiding blows."
    ],
    "skills": "Stealth, Survival, Heal, Knowledge (local)",
    "featOptions": "- Alertness\n- Self-Sufficient\n- Skill Focus (Survival)\n- Stealthy\n- Track",
    "favoredClasses": [
      "Borderer",
      "Thief"
    ],
    "restrictedClasses": [
      "Noble"
    ],
    "primaryLanguage": "Narukan",
    "secondaryLanguages": [
      "Sembari",
      "Ardevan",
      "Valcerano",
      "Mavori",
      "Karszic",
      "Auvrennais",
      "Narukan River Speech"
    ],
    "masterId": "origins-10"
  },
  {
    "name": "Raukan",
    "group": "The Drovic",
    "traits": [
      "Nimble: +2 racial bonus to all Acrobatics checks.The Raukan are raised beneath tangled boughs, on rain-slick stones, among fallen trunks, cliff roots, mossy ravines and storm-bent hillsides. A child who cannot leap a creek, climb a wet tree, balance on a narrow branch or scramble over broken ground quickly becomes a burden. Raukan warriors fight with the same restless agility, ducking under spears, vaulting roots, bounding over rocks and moving through difficult forest terrain with the ease of men born to it.",
      "Hunter: +2 circumstance bonus to attack and damage rolls made when attacking a creature of the Animal type. If using a ranged weapon, a Raukan only gains the damage bonus if his prey is within one range increment of the weapon.The Raukan live closer to the hunt than almost any settled people of Varinthia. They do not merely hunt for sport, nor as a noble pastime, but as a matter of survival, status and sacred custom. Deer, boar, wolf, bear, elk, great cats and stranger forest beasts are known by track, scent, cry, mating season and kill sign. A Raukan hunter learns where to place the spear, when to loose the arrow, how to drive a beast toward waiting kin, and when a wounded animal is most dangerous. To kill cleanly is skill. To waste the kill is shame.",
      "Survivalists: +2 circumstance bonus to all Stealth, Perception and Survival checks made in forests. The deep woods are not wilderness to the Raukan; they are home, road, larder, shrine and battlefield. Raukan clans know which moss hides stone, which birdcall means an intruder, which trees mark old paths, and which quiet places should not be entered after dusk. Outsiders see only green shadow and tangled branches, but a Raukan reads the forest like a warrior reads an enemy's stance. When they choose not to be found, even experienced trackers may pass within arm's reach and see nothing but leaves."
    ],
    "skills": "Acrobatics, Knowledge (Nature), Survival, Stealth",
    "featOptions": "- Acrobatic\n- Alertness\n- Self-Sufficient\n- Stealthy\n- Track",
    "favoredClasses": [
      "Barbarian",
      "Borderer"
    ],
    "restrictedClasses": [
      "Noble"
    ],
    "primaryLanguage": "Raukan tongues",
    "secondaryLanguages": [
      "Karszic",
      "Auvrennais",
      "Vardish",
      "Sorenzese",
      "Narukan",
      "Mavori",
      "Sembari"
    ],
    "masterId": "origins-11",
    "aliases": [
      "Tharunni"
    ]
  },
  {
    "name": "Sarkhani",
    "group": "The Khuric",
    "traits": [
      "Storm-Sign Instinct: +2 racial bonus to all Perception, Survival, and Knowledge (nature) checks. The Sarkhani live beneath an unbroken sky, where a shift in wind, a bird's flight, a distant dust plume, or the smell before rain may mean survival, battle, or death.",
      "Horsebow Tradition: Sarkhani can wield Hyrkanian bows as though they were martial weapons rather than exotic weapons. The Sarkhani way of war is built around speed, distance, encirclement, and sudden storms of arrows. They do not see mounted archery as a special military art; they see it as the natural expression of a free people.",
      "Herd-Law: +2 racial bonus to all Sense Motive, Intimidate, and Diplomacy checks involving clan councils, horse-trading, oaths, marriage negotiations, tribute demands, prisoner ransom, grazing rights, or dealings with nomads and herdsmen. Sarkhani society may lack courts and written law, but it is not lawless. Herd-law is remembered in bloodlines, horse brands, old songs, and the judgment of elders."
    ],
    "skills": "Ride, Handle Animal, Survival, Knowledge (local)",
    "featOptions": "- Animal Affinity\n- Endurance\n- Mounted Combat\n- Point Blank Shot\n- Skill Focus (Ride)",
    "favoredClasses": [
      "Nomad",
      "Borderer"
    ],
    "restrictedClasses": [
      "Pirate",
      "Noble"
    ],
    "primaryLanguage": "Sarkhani",
    "secondaryLanguages": [
      "Kharvetian",
      "Varazani",
      "Tserangi",
      "Shuyan"
    ],
    "masterId": "origins-12",
    "aliases": [
      "Hyr Veshi"
    ]
  },
  {
    "name": "Varazani",
    "group": "The Khuric",
    "traits": [
      "Road-Fort Upbringing: +2 racial bonus to all Knowledge (local), Perception, and Survival checks. Varazanis are not rootless nomads like the Sarkhani. They are raised among road-forts, caravan bells, horse yards, border towers, tax posts, and dusty settlements where survival depends on knowing which road is safe, which garrison is loyal, which merchant is lying, and which dust cloud means riders.",
      "Caravan Road-Wise: +2 racial bonus to all Appraise, Diplomacy, and Sense Motive checks involving trade, tolls, caravan contracts, horse-dealing, border negotiation, or dealings with merchants, guides, mercenaries, and travelers. Varazan survives by controlling the roads between west and east. Its people learn early that a caravan can be a fortune, a threat, a spy mission, or all three at once.",
      "Weapon Familiarity: Sabre: Varazanis can wield sabres as though they were martial weapons rather than exotic weapons. The sabre is the favored sidearm of Varazan's road-wardens, horse-nobles, caravan captains, and frontier patrols. Unlike the heavier blades of the western kingdoms, the Varazani sabre is made for the saddle, the road, and the sudden violence of border life. It can be drawn quickly from horseback, used in close quarters at a caravan halt, or carried openly in the dusty streets of a frontier town without seeming overly warlike."
    ],
    "skills": "Knowledge (local), Perception, Ride, Survival",
    "featOptions": "- Animal Affinity\n- Negotiator\n- Skill Focus (Ride)\n- Street-Smart\n- Weapon Focus (sabre)",
    "favoredClasses": [
      "Nomad",
      "Soldier"
    ],
    "restrictedClasses": [
      "Pirate"
    ],
    "primaryLanguage": "Varazani",
    "secondaryLanguages": [
      "Sarkhani",
      "Shuyan",
      "Kharvetian",
      "Ardevan",
      "Taziri",
      "Morcairnic",
      "Mavori",
      "Sembari"
    ],
    "masterId": "origins-13",
    "aliases": [
      "Uldaran"
    ]
  },
  {
    "name": "Nesareti",
    "group": "The Sahradi",
    "traits": [
      "Sun-Bronze Discipline: +2 racial bonus to all Fortitude saves against heat exposure, thirst, fatigue from forced marches, and non-magical disease. Nesaret is a land of burning river valleys, red deserts, slave roads, temple works, and brutal campaign seasons. Nesareti children grow up beneath a punishing sun, where endurance is treated as a duty rather than a virtue.",
      "Temple-State Upbringing: +2 racial bonus to all Knowledge (religion), Knowledge (nobility), and Sense Motive checks. Nesaret is ruled through throne, temple, and bronze law. Even commoners know how to lower their eyes before a priest, read danger in a noble's silence, and recognize which officials can ruin a life with a word.",
      "Exotic Weapon Proficiency: Stygian Bow: All true Nesareti learn the techniques of the powerful Stygian bow. Among the Nesareti, the Stygian bow is a weapon of temple guards, desert companies, and bronze nobles. Its harsh draw and heavy arrows demand strength and discipline, making it a fitting weapon for a people raised beneath the Black Sun, where war is treated as duty, punishment, and sacred order."
    ],
    "skills": "Knowledge (religion), Knowledge (local), Decipher Script, Sense Motive",
    "featOptions": "- Endurance\n- Iron Will\n- Noble Blood\n- Religiously Driven\n- Weapon Focus (Stygian bow)",
    "favoredClasses": [
      "Scholar",
      "Noble"
    ],
    "restrictedClasses": [
      "Pirate"
    ],
    "primaryLanguage": "Nesari",
    "secondaryLanguages": [
      "Kashari",
      "Taziri",
      "Morcairnic",
      "Shuyan",
      "Varazani",
      "Ardevan"
    ],
    "masterId": "origins-14",
    "aliases": [
      "Sarhaddi"
    ]
  },
  {
    "name": "Taziri",
    "group": "The Sahradi",
    "traits": [
      "Seven-Wells Lore: +2 racial bonus to all Survival, Perception, and Knowledge (nature) checks made in deserts, badlands, salt flats, rocky wastes, oasis lands, caravan routes, or other arid terrain. The Taziri know how to read wind-carved stone, dry riverbeds, animal tracks, dust clouds, stars, hidden wells, and the faint signs of water beneath killing ground.",
      "Guest-Shade Custom: +2 racial bonus to all Diplomacy, Sense Motive, and Knowledge (local) checks involving hospitality, water-rights, tribal custom, shrine-law, ransom, safe passage, caravan disputes, or negotiation under truce. Taziri hospitality is sacred, but never simple. A guest may be protected, watched, tested, bargained over, or quietly trapped by the exact wording of old desert law.",
      "Night Bazaar Cunning: +2 racial bonus to all Appraise, Bluff, and Gather Information checks.The Taziri roads carry silk, salt, jewels, slaves, incense, weapons, lies, and forbidden things dug from ruined cities. A Taziri learns early that every bargain has two prices: the one spoken aloud and the one paid later."
    ],
    "skills": "Survival, Knowledge (local), Appraise, Sense Motive",
    "featOptions": "- Deceitful\n- Negotiator\n- Self-Sufficient\n- Skill Focus (Appraise)\n- Street-Smart",
    "favoredClasses": [
      "Nomad",
      "Thief"
    ],
    "restrictedClasses": [
      "Pirate"
    ],
    "primaryLanguage": "Taziri",
    "secondaryLanguages": [
      "Nesari",
      "Kashari",
      "Morcairnic",
      "Varazani",
      "Sembari",
      "Ardevan"
    ],
    "masterId": "origins-15",
    "aliases": [
      "Qadiraqi"
    ]
  },
  {
    "name": "Sembari",
    "group": "The Mbari",
    "traits": [
      "Jungle-River Born: +2 racial bonus to all Survival, Perception, and Swim checks made in jungles, rainforests, river valleys, savannas, floodplains, waterfalls, or other hot and heavily watered lands. The Sembari are raised amid black rivers, dense forest, animal trails, sudden floods, hunting paths, crocodile waters, and drum-marked villages. They are not subtle like the Narukan, but they know how to live where the green world is always watching.",
      "Drum and Mask Rites: +2 racial bonus to all Perform (ritual), Intimidate, and Knowledge (religion) checks involving ancestor worship, spirit masks, war drums, royal ceremonies, judgment rites, funerals, initiation trials, or dealings with chiefs and spirit-priests. Sembari culture treats drums and masks as sacred instruments of memory, power, and authority. A warrior who marches beneath the drums does not fight alone; the dead are listening.",
      "Leopard-Hand Courage: +1 morale bonus to all Will saving throws against fear, intimidation, and terror effects. Sembari children are taught that fear is natural, but shame before clan, drum, mask, and ancestor is worse than death. Their war societies prize visible courage, public endurance, and the refusal to break while others watch."
    ],
    "skills": "Survival, Perform (ritual), Intimidate, Knowledge (local)",
    "featOptions": "- Brawl\n- Great Fortitude\n- Religiously Driven\n- Skill Focus (Perform (ritual))\n- Toughness",
    "favoredClasses": [
      "Barbarian",
      "Scholar"
    ],
    "restrictedClasses": [
      "Nomad"
    ],
    "primaryLanguage": "Sembari",
    "secondaryLanguages": [
      "Ardevan",
      "Taziri",
      "Nesari",
      "Kashari",
      "Mavori",
      "Narukan",
      "Raukan tongues",
      "Varazani"
    ],
    "masterId": "origins-16",
    "aliases": [
      "Xhombari"
    ]
  },
  {
    "name": "Mavori",
    "group": "The Mbari",
    "traits": [
      "Blackwater Born: +2 racial bonus to all Stealth, Survival, and Swim checks. Mavori children learn to move through mud, reeds, mist, insects, hidden roots, and crocodile channels before they learn to trust roads.",
      "Reed-Canoe Lore: +2 racial bonus to all Profession (sailor), Perception, and Knowledge (local) checks involving canoes, river travel, hidden channels, smugglers' routes, flooded ruins, blackwater villages, reed markets, or safe passage through marsh settlements. No road reaches the heart of Mavora. A person who does not know the water, the boats, and the people who control the crossings is already lost.",
      "Fever and Venom Wise: +1 racial bonus to all Fortitude saving throws against poison and disease. In addition, Mavori gain a +2 racial bonus to Heal checks involving fever, venom, infection, narcotic lotus, swamp sickness, poisoned wounds, or antidotes. The Mavori live among biting insects, stagnant pools, venomous serpents, poisoned reeds, and fever spirits. Survival has made them careful students of both sickness and cure."
    ],
    "skills": "Stealth, Survival, Heal, Knowledge (local)",
    "featOptions": "- Athletic\n- Great Fortitude\n- Self-Sufficient\n- Skill Focus (Survival)\n- Track",
    "favoredClasses": [
      "Borderer",
      "Barbarian"
    ],
    "restrictedClasses": [
      "Noble"
    ],
    "primaryLanguage": "Mavori",
    "secondaryLanguages": [
      "Ardevan",
      "Karszic",
      "Sembari",
      "Narukan",
      "Raukan tongues",
      "Modern Damarene",
      "Varazani"
    ],
    "masterId": "origins-17",
    "aliases": [
      "Muzatuli"
    ]
  },
  {
    "name": "Lianshuan",
    "group": "The Shuvari",
    "traits": [
      "Imperial Protocol: +2 racial bonus to all Diplomacy, Knowledge (nobility), and Sense Motive checks. Lianshuan society is layered with titles, gestures, bows, seals, and inherited obligations. Even commoners learn that speaking correctly to the wrong person may save one's life.",
      "Canal-City Acumen: +2 racial bonus to all Appraise, Gather Information, and Knowledge (local) checks made in cities, river ports, canal districts, trade offices, markets, ministry quarters, or noble estates. Lianshu's wealth moves by river, barge, canal, silk road, and sealed ledger. Its people are accustomed to prices, rumors, officials, guild factors, quiet bribes, and the hidden movements of goods and influence.",
      "Seal-Bound Authority: +2 racial bonus to all Forgery, Decipher Script, and Knowledge (local) checks involving official documents, permits, court orders, tax records, travel papers, trade licenses, ministry seals, genealogies, or bureaucratic procedure. In addition, a Lianshuan character may make Forgery checks untrained when dealing with formal documents or official seals."
    ],
    "skills": "Diplomacy, Knowledge (local), Knowledge (nobility), Appraise.",
    "featOptions": "- Diligent\n- Investigator\n- Negotiator\n- Noble Blood\n- Scan the Crowd",
    "favoredClasses": [
      "Scholar",
      "Noble"
    ],
    "restrictedClasses": [
      "Barbarian"
    ],
    "primaryLanguage": "Shuyan",
    "secondaryLanguages": [
      "Sarkhani",
      "Tserangi",
      "Varazani",
      "Morcairnic",
      "Taziri",
      "Nesari",
      "Kharvetian"
    ],
    "masterId": "origins-18",
    "aliases": [
      "Keshtovari"
    ]
  },
  {
    "name": "Tserangi",
    "group": "The Shuvari",
    "traits": [
      "Plateau-Hardened: +2 racial bonus to all Climb, Survival, and Perception. Tserang is a hard land of red mountains, salt lakes, monastery roads, and wind-carved heights. Its people are accustomed to long climbs, poor air, sparse food, and journeys where one mistake can send a pilgrim into the abyss.",
      "Bell-Temple Discipline: +2 racial bonus to all Concentration, Knowledge (religion), and Perform (ritual) checks. Tserangi children are taught to breathe correctly, speak carefully, listen before answering, and treat ritual as a weapon against chaos.",
      "Oracle-House Listening: +2 racial bonus to all Sense Motive, Perception, and Gather Information checks made after at least one minute of quiet observation or careful listening. The Tserangi believe most people reveal the truth in what they do not say: a delayed breath, a misplaced word, a glance toward an exit, a pause before a lie, or silence where grief should be. Their oracles teach that the world confesses itself between sounds."
    ],
    "skills": "Knowledge (religion), Perform (ritual), Sense Motive, Survival",
    "featOptions": "- Alertness\n- Iron Will\n- Religiously Driven\n- Self-Sufficient\n- Skill Focus (Concentration)",
    "favoredClasses": [
      "Scholar",
      "Soldier"
    ],
    "restrictedClasses": [
      "Temptress",
      "Noble"
    ],
    "primaryLanguage": "Tserangi",
    "secondaryLanguages": [
      "Sarkhani",
      "Shuyan",
      "Morcairnic",
      "Varazani",
      "Taziri"
    ],
    "masterId": "origins-19",
    "aliases": [
      "Nath Khorumi"
    ]
  },
  {
    "name": "Kashari",
    "group": "The Shuvari",
    "traits": [
      "Caste-Court Protocol: +2 racial bonus to all Diplomacy, Sense Motive, and Knowledge (nobility) checks involving caste rank, temple courts, noble households, royal ceremonies, marriage negotiations, patronage, sacred etiquette, or palace intrigue. Kashari society is layered with rank, ritual purity, public courtesy, hidden insult, and obligations owed to temple, caste, family, and throne.",
      "Spice-Market Cunning: +2 racial bonus to all Appraise, Bluff, and Gather Information checks involving spices, perfumes, medicines, poisons, silk, gems, temple goods, luxury trade, smugglers, court gossip, or foreign merchants. The markets of Kashara are fragrant, beautiful, and dangerous. Every scent has a price, every merchant has a patron, and every bargain may conceal a debt.",
      "Weapon Familiarity: Tulwar: Kashari can wield tulwars as though they were martial weapons rather than exotic weapons.The tulwar is a favored blade of Kashara's palace guards, temple retainers, spice-road escorts, and noble duelists. Its curved edge suits the swift, elegant violence prized in Kashari courts, where battle is often treated as both ritual and display."
    ],
    "skills": "Diplomacy, Appraise, Knowledge (local), Sense Motive",
    "featOptions": "- Noble Blood\n- Negotiator\n- Skill Focus (Appraise)\n- Street-Smart\n- Weapon Focus (tulwar)",
    "favoredClasses": [
      "Noble",
      "Scholar"
    ],
    "restrictedClasses": [
      "Nomad"
    ],
    "primaryLanguage": "Kashari",
    "secondaryLanguages": [
      "Sembari",
      "Ardevan",
      "Nesari",
      "Taziri",
      "Morcairnic",
      "Varazani"
    ],
    "masterId": "origins-20",
    "aliases": [
      "Tazuli"
    ]
  },
  {
    "name": "Kharvetian",
    "group": "The Miscellaneous",
    "traits": [
      "Mountain-Hold Born: +2 racial bonus to all Climb, Perception, and Survival checks. Kar Kharvetian children grow up around steep paths, unstable stone, echoing tunnels, hidden drops, bad air, and winter roads where one careless step can kill.",
      "Deep Road Instinct: +2 racial bonus to all Disable Device, and Knowledge (dungeoneering), checks involving tunnels, mines, caves, underground roads, unstable stone, sealed passages, deadfalls, cave-ins, bad air, or hidden ways beneath the mountains. Kar Kharvetian are raised with stories of lost galleries, sealed stairs, forgotten mine-roads, and things that move below the holds. Even those who never become miners learn to fear a wrong echo, a warm draft, a cracked support beam, or a door their ancestors chose to bury.",
      "Stone-Oath Custom: +2 racial bonus to all Sense Motive, Diplomacy, and Intimidate checks involving oaths, contracts, clan councils, mine rights, inheritance claims, blood-price, guild bargains, sworn service, or disputes between holds. Among the Kar Kharvetian, a promise made before stone is not casual speech. It is a weight placed upon the speaker's bloodline."
    ],
    "skills": "Climb, Knowledge (local), Knowledge (dungeoneering), Survival",
    "featOptions": "- Alertness\n- Athletic\n- Blind-Fight\n- Paragon of Loyalty\n- Skill Focus (Knowledge (dungeoneering))",
    "favoredClasses": [
      "Soldier",
      "Borderer"
    ],
    "restrictedClasses": [
      "Pirate"
    ],
    "primaryLanguage": "Kharvetian",
    "secondaryLanguages": [
      "Sorenzese",
      "Hohenmarkisch",
      "Varazani",
      "Sarkhani",
      "Ardevan"
    ],
    "masterId": "origins-21",
    "aliases": [
      "Vossaki"
    ]
  },
  {
    "name": "Morcairner",
    "group": "The Miscellaneous",
    "traits": [
      "Storm-Reef Instinct: +2 racial bonus to all Profession (sailor), Perception, and Survival checks. Morcairner children grow up learning that the sea speaks constantly: in wave-color, bird-flight, reef foam, pressure in the air, and the wrong silence before a storm.",
      "Black Sail Custom: +2 racial bonus to all Bluff, Intimidate, and Sense Motive checks involving pirates, smugglers, sailors, mutiny, ransom, black-market cargo, shipboard disputes, false flags, or harbor criminals. Morcairner society is built on crew loyalty, reputation, threat, bargaining, and betrayal. A Veyr learns early when to smile, when to lie, and when to make another captain believe violence is already inevitable.",
      "Wreck-Hardened: +1 racial bonus to all Reflex saving throws made aboard ships, docks, piers, boats, rafts, sea cliffs, wet stone, or unstable footing. In addition, Morcairner gain a +2 racial bonus to Swim checks made in rough water. The Morcairner are raised among slick decks, sudden squalls, collapsing rigging, reef breaks, and drowning surf. Those who survive childhood learn to move when the world pitches beneath them."
    ],
    "skills": "Profession (sailor), Swim, Bluff, Knowledge (local).",
    "featOptions": "- Athletic\n- Deceitful\n- Lightning Reflexes\n- Sea Legs\n- Skill Focus (Profession (sailor))",
    "favoredClasses": [
      "Pirate",
      "Thief"
    ],
    "restrictedClasses": [
      "Nomad",
      "Noble"
    ],
    "primaryLanguage": "Morcairnic",
    "secondaryLanguages": [
      "Shuyan",
      "Kashari",
      "Nesari",
      "Tserangi",
      "Taziri",
      "Modern Damarene",
      "Skarnish",
      "Vardish",
      "Sorenzese"
    ],
    "masterId": "origins-22",
    "aliases": [
      "Veyri"
    ]
  }
];

export const CONAN_LANGUAGES = [
  {
    "name": "Auvrennais",
    "group": "Common Languages",
    "spokenIn": "Auvrenne",
    "notes": "Noble courts, feudal law, military command, knightly songs. Often used by western nobles.",
    "masterId": "languages-1",
    "aliases": [
      "Caldrayni",
      "Caldraynni"
    ]
  },
  {
    "name": "Sorenzese",
    "group": "Common Languages",
    "spokenIn": "Sorenza",
    "notes": "Precise, formal, legalistic. Used in contracts, trials, genealogy, and old records.",
    "masterId": "languages-2",
    "aliases": [
      "Mournessi"
    ]
  },
  {
    "name": "Modern Damarene",
    "group": "Common Languages",
    "spokenIn": "Corvayne League",
    "notes": "Major trade tongue of the Inland Sea. Merchants, sailors, spies, and diplomats often learn it.",
    "masterId": "languages-3",
    "aliases": [
      "Corvayni"
    ]
  },
  {
    "name": "Valcerano",
    "group": "Common Languages",
    "spokenIn": "Valcera",
    "notes": "Soft, elegant, poetic, full of double meanings. Common in pleasure courts and diplomacy.",
    "masterId": "languages-4",
    "aliases": [
      "Morathi",
      "Vel Morathi"
    ]
  },
  {
    "name": "Hohenmarkisch",
    "group": "Common Languages",
    "spokenIn": "Hohenmark",
    "notes": "Practical pass-road language used by toll collectors, guides, caravan guards, and fortress troops.",
    "masterId": "languages-5",
    "aliases": [
      "Thalmyri"
    ]
  },
  {
    "name": "Ardevan",
    "group": "Common Languages",
    "spokenIn": "Ardeva",
    "notes": "Rough marchland tongue with Auvrennais, Raukan tongues, and Modern Damarene influences. Common among mercenaries.",
    "masterId": "languages-6",
    "aliases": [
      "Aram Vossi"
    ]
  },
  {
    "name": "Karszic",
    "group": "Common Languages",
    "spokenIn": "Karszyn",
    "notes": "Karszic is a clipped, guarded language shaped by merchants, travellers, and spies. It uses layered meanings, false names, and subtle changes in tone, allowing speakers to exchange warnings or conceal their intentions without attracting outsiders’ attention.",
    "masterId": "languages-7",
    "aliases": [
      "Orevesski",
      "Orvesski"
    ]
  },
  {
    "name": "Vardish",
    "group": "Common Languages",
    "spokenIn": "Vardalen",
    "notes": "Harsh northern clan language used in sagas, oaths, raids, and war songs.",
    "masterId": "languages-8",
    "aliases": [
      "Vhaldruni",
      "Vhaldrunni"
    ]
  },
  {
    "name": "Skarnish",
    "group": "Common Languages",
    "spokenIn": "Skarnholm",
    "notes": "Related distantly to Vardish but colder, more formal, and full of archaic bloodline terms.",
    "masterId": "languages-9",
    "aliases": [
      "Skarnholli"
    ]
  },
  {
    "name": "Raukan tongues",
    "group": "Common Languages",
    "spokenIn": "Raukan",
    "notes": "Local speech of Raukan clans. Name your home variety, such as Grey River, Thornwood, or Eastwood speech. If you learn it as a secondary language, name the community that taught you.",
    "masterId": "languages-10",
    "aliases": [
      "Tharuuni",
      "Tharunni"
    ]
  },
  {
    "name": "Narukan",
    "group": "Common Languages",
    "spokenIn": "Narukan Wilds",
    "notes": "Local speech across the Narukan Wilds. A Narukan Wilder names a home variety, such as the speech of Othara or Veyrath. Characters from Caldris can choose Caldris Damarene.",
    "masterId": "languages-11"
  },
  {
    "name": "Kharvetian",
    "group": "Common Languages",
    "spokenIn": "Kharveti",
    "notes": "Mountain hold language of miners, smiths, oath-brothers, and fortress clans.",
    "masterId": "languages-12",
    "aliases": [
      "Vossaki"
    ]
  },
  {
    "name": "Varazani",
    "group": "Common Languages",
    "spokenIn": "Varazan",
    "notes": "Frontier language blending western road speech with eastern horse-clan words. Useful beyond the Great Pass.",
    "masterId": "languages-13",
    "aliases": [
      "Uldaran"
    ]
  },
  {
    "name": "Sarkhani",
    "group": "Common Languages",
    "spokenIn": "Sarkhan",
    "notes": "Horse-nomad tongue of clans, khans, sky rites, and steppe warfare.",
    "masterId": "languages-14",
    "aliases": [
      "Hyr Veshi"
    ]
  },
  {
    "name": "Tserangi",
    "group": "Common Languages",
    "spokenIn": "Tserang",
    "notes": "Plateau language of bells, temples, oracles, and monastery courts. Formal and ritual-heavy.",
    "masterId": "languages-15",
    "aliases": [
      "Nath Khorumi"
    ]
  },
  {
    "name": "Shuyan",
    "group": "Common Languages",
    "spokenIn": "Lianshu",
    "notes": "Great eastern imperial language. Used in bureaucracy, court poetry, ancestor rites, and river trade.",
    "masterId": "languages-16",
    "aliases": [
      "Keshtovari"
    ]
  },
  {
    "name": "Morcairnic",
    "group": "Common Languages",
    "spokenIn": "Morcairn Isles",
    "notes": "Sailors’ and pirates’ tongue of reefs, storms, ships, pearl houses, and island ports.",
    "masterId": "languages-17",
    "aliases": [
      "Veyri"
    ]
  },
  {
    "name": "Nesari",
    "group": "Common Languages",
    "spokenIn": "Nesaret",
    "notes": "Ancient river-desert language of bronze cities, temples, slave markets, and royal decrees.",
    "masterId": "languages-18",
    "aliases": [
      "Sarhaddi"
    ]
  },
  {
    "name": "Taziri",
    "group": "Common Languages",
    "spokenIn": "Tazir",
    "notes": "Desert trade language of caravans, oasis cities, tribes, poets, and water-law.",
    "masterId": "languages-19",
    "aliases": [
      "Qadiraqi",
      "Qadiraq"
    ]
  },
  {
    "name": "Sembari",
    "group": "Common Languages",
    "spokenIn": "Sembara",
    "notes": "Jungle-river language of drum kings, ancestors, masks, spirits, and warrior societies.",
    "masterId": "languages-20",
    "aliases": [
      "Xhombari"
    ]
  },
  {
    "name": "Mavori",
    "group": "Common Languages",
    "spokenIn": "Mavora",
    "notes": "Used for trade, administration, and shipping in multilingual ports such as Malindiya. Inland communities speak a variety of local languages.",
    "masterId": "languages-21",
    "aliases": [
      "Muzatuli"
    ]
  },
  {
    "name": "Kashari",
    "group": "Common Languages",
    "spokenIn": "Kashara",
    "notes": "Used in households, spice markets, and coastal trade. High Kashari is the formal Kashari register used in court, temples, and scholarship.",
    "masterId": "languages-22",
    "aliases": [
      "Tazuli"
    ]
  },
  {
    "name": "Classical Damarene",
    "group": "Learned and Trade Languages",
    "spokenIn": "Archives, courts, and temples",
    "notes": "Used in old charters, inscriptions, legal records, and rites. A character of any origin with relevant study at a court, temple, archive, or with a tutor can spend one secondary-language choice to learn it.",
    "masterId": "languages-37"
  },
  {
    "name": "Narukan River Speech",
    "group": "Learned and Trade Languages",
    "spokenIn": "Great River markets and landings",
    "notes": "Used by pilots, ferrymen, and market brokers to discuss prices, cargo, passage, and warnings. Use local speech or an interpreter for oaths and inheritance claims.",
    "masterId": "languages-38"
  },
  {
    "name": "Quay Cant",
    "group": "Cants and Signal Codes",
    "spokenIn": "Corvayne ports",
    "notes": "Used by fences, smugglers, and warehouse hands. “The gulls are on the roof” means the harbor watch is watching the meeting place. “The tally’s short” means the promised goods have yet to arrive.",
    "masterId": "languages-39"
  },
  {
    "name": "Ledger Cant",
    "group": "Cants and Signal Codes",
    "spokenIn": "Sorenza’s cities",
    "notes": "Used by crooked clerks, brokers, and fixers. “There’s a second ink” means someone suspects a forgery. “The account has two seals” means two patrons are secretly paying for the same job.",
    "masterId": "languages-40"
  },
  {
    "name": "Road Cant",
    "group": "Cants and Signal Codes",
    "spokenIn": "Karszyn’s inns and toll roads",
    "notes": "Used by couriers, fugitives, and travelers with borrowed names. “The milepost has a new face” means an established contact has been replaced. “Bring your winter coat” means use your alternate name.",
    "masterId": "languages-41"
  },
  {
    "name": "Belowdeck Cant",
    "group": "Cants and Signal Codes",
    "spokenIn": "Morcairner crews",
    "notes": "Used aboard Morcairner ships and pirate crews. “There’s a loose stitch” means someone aboard is passing information ashore. “There’s a spare berth” means the crew is quietly recruiting.",
    "masterId": "languages-42"
  },
  {
    "name": "Common Harbor Signals",
    "group": "Cants and Signal Codes",
    "spokenIn": "Busy ports and trading ships",
    "notes": "Covers pilot requests, distress, and instructions to wait outside a harbor. A white pennant above a blue one requests a pilot. At night, use two lanterns hung vertically.",
    "masterId": "languages-43"
  },
  {
    "name": "Corvayne Fleet Signals",
    "group": "Cants and Signal Codes",
    "spokenIn": "Corvayne warships and convoys",
    "notes": "Covers convoy orders, squadron movements, and acknowledgment. A blue swallowtail above the squadron pennant orders that squadron to form around the merchant ships.",
    "masterId": "languages-44"
  },
  {
    "name": "Morcairn Reef Signals",
    "group": "Cants and Signal Codes",
    "spokenIn": "Morcairn reef pilots and shore beacons",
    "notes": "Covers reef passages, tides, and pilot instructions. Two hooded flashes from a shore beacon tell an approaching ship to hold outside the reef and wait for a pilot boat.",
    "masterId": "languages-45"
  },
  {
    "name": "Mavoran Port Signals",
    "group": "Cants and Signal Codes",
    "spokenIn": "Malindiya and other Mavoran ports",
    "notes": "Covers berth assignments, customs, and quarantine. A yellow square beneath the port pennant directs an arriving ship to the inspection anchorage.",
    "masterId": "languages-46"
  },
  {
    "name": "High Kashari",
    "group": "Specialized Languages and Registers",
    "spokenIn": "Kashari formal register",
    "notes": "A Kashari speaker trained at a court, temple, or school can record High Kashari in their background. Use it to interpret older rulings, draft formal petitions, and follow rites.",
    "masterId": "languages-47"
  },
  {
    "name": "Caldris Damarene",
    "group": "Specialized Languages and Registers",
    "spokenIn": "Caldris home speech",
    "notes": "A Narukan Wilder from Caldris can choose this Damarene-derived variety as their Narukan home language. It is useful in local courts and archives, including disputes over old boundaries.",
    "masterId": "languages-48"
  },
  {
    "name": "Old Acheran",
    "group": "Specialized Languages and Registers",
    "spokenIn": "Rare learned language",
    "notes": "A character of any origin who has studied surviving Acheran texts can spend one secondary-language choice to learn it. Read dedications, chamber labels, and archive inventories.",
    "masterId": "languages-49"
  }
];

export const CONAN_CLASS_OPTIONS = {
  "barbarian": "Barbarian",
  "borderer": "Borderer",
  "martialDisciple": "Martial Disciple",
  "noble": "Noble",
  "nomad": "Nomad",
  "pirate": "Pirate",
  "scholar": "Scholar",
  "soldier": "Soldier",
  "temptress": "Temptress",
  "thief": "Thief",
  "agentOfTheCrown": "Agent of the Crown",
  "axeman": "Axeman",
  "dancingSavage": "Dancing Savage",
  "drummerInTheDark": "Drummer in the Dark",
  "duellist": "Duelist",
  "forestRunner": "Forest Runner",
  "gunderlandMercenary": "Gunderland Mercenary",
  "gunderlandPikeman": "Gunderland Pikeman",
  "houseAgent": "House Agent",
  "huntMaster": "Hunt Master",
  "lordOfTheBlackRing": "Lord of the Black Ring",
  "masterOfDeath": "Master of Death",
  "masterOfTheBlackCircle": "Master of the Black Circle",
  "merchantPrince": "Merchant Prince",
  "paramountChief": "Paramount Chief",
  "pitFighter": "Pit Fighter",
  "poitainianKnight": "Poitainian Knight",
  "savage": "Savage",
  "sorcererOfTheScarletCircle": "Sorcerer of the Scarlet Circle",
  "warlord": "Warlord",
  "wrestler": "Wrestler"
};

export const CONAN_CLASS_SKILLS = {
  "barbarian": [
    "acrobatics",
    "bluff",
    "challenge",
    "climb",
    "handleAnimal",
    "intimidate",
    "perception",
    "ride",
    "stealth",
    "survival",
    "swim"
  ],
  "borderer": [
    "acrobatics",
    "climb",
    "handleAnimal",
    "knowledgeGeography",
    "knowledgeLocal",
    "knowledgeRumours",
    "perception",
    "ride",
    "sharpen",
    "stealth",
    "survival",
    "swim",
    "useRope"
  ],
  "martialDisciple": [
    "acrobatics",
    "climb",
    "concentration",
    "decipherScript",
    "escapeArtist",
    "heal",
    "intimidate",
    "knowledgeArcana",
    "knowledgeHistory",
    "knowledgeReligion",
    "perception",
    "sleightOfHand",
    "stealth",
    "swim",
    "useRope"
  ],
  "noble": [
    "appraise",
    "bluff",
    "challenge",
    "diplomacy",
    "handleAnimal",
    "intimidate",
    "knowledgeHistory",
    "knowledgeLocal",
    "knowledgeNobility",
    "knowledgeReligion",
    "knowledgeRumours",
    "knowledgeTactics",
    "perception",
    "ride",
    "senseMotive",
    "stealth",
    "survival"
  ],
  "nomad": [
    "bluff",
    "climb",
    "handleAnimal",
    "heal",
    "knowledgeLocal",
    "knowledgeRumours",
    "perception",
    "ride",
    "sharpen",
    "stealth",
    "survival"
  ],
  "pirate": [
    "acrobatics",
    "appraise",
    "bluff",
    "climb",
    "disguise",
    "escapeArtist",
    "intimidate",
    "knowledgeGeography",
    "knowledgeRumours",
    "knowledgeTactics",
    "perception",
    "sharpen",
    "stealth",
    "survival",
    "swim",
    "useRope"
  ],
  "scholar": [
    "appraise",
    "bluff",
    "concentration",
    "decipherScript",
    "forgery",
    "heal",
    "intimidate",
    "knowledgeArcana",
    "knowledgeArchitectureEngineering",
    "knowledgeAstrology",
    "knowledgeGeography",
    "knowledgeHistory",
    "knowledgeLocal",
    "knowledgeMysteryGod",
    "knowledgeNature",
    "knowledgeNobility",
    "knowledgeReligion",
    "knowledgeRumours",
    "knowledgeTactics",
    "perception",
    "senseMotive",
    "stealth"
  ],
  "soldier": [
    "acrobatics",
    "challenge",
    "climb",
    "intimidate",
    "knowledgeGeography",
    "knowledgeLocal",
    "knowledgeRumours",
    "knowledgeTactics",
    "perception",
    "ride",
    "sharpen"
  ],
  "temptress": [
    "acrobatics",
    "appraise",
    "bluff",
    "diplomacy",
    "disguise",
    "escapeArtist",
    "forgery",
    "heal",
    "intimidate",
    "knowledgeLocal",
    "knowledgeNobility",
    "knowledgeRumours",
    "perception",
    "senseMotive",
    "sleightOfHand",
    "stealth",
    "swim",
    "useRope"
  ],
  "thief": [
    "acrobatics",
    "appraise",
    "bluff",
    "climb",
    "decipherScript",
    "diplomacy",
    "disableDevice",
    "disguise",
    "escapeArtist",
    "forgery",
    "intimidate",
    "knowledgeArcana",
    "knowledgeLocal",
    "knowledgeNobility",
    "knowledgeRumours",
    "openLock",
    "perception",
    "senseMotive",
    "sharpen",
    "sleightOfHand",
    "stealth",
    "useRope"
  ],
  "agentOfTheCrown": [
    "acrobatics",
    "appraise",
    "climb",
    "diplomacy",
    "intimidate",
    "knowledgeGeography",
    "knowledgeLocal",
    "knowledgeNobility",
    "knowledgeRumours",
    "perception",
    "ride",
    "senseMotive",
    "survival",
    "useRope"
  ],
  "axeman": [
    "acrobatics",
    "bluff",
    "climb",
    "handleAnimal",
    "intimidate",
    "perception",
    "ride",
    "senseMotive",
    "survival",
    "useRope"
  ],
  "dancingSavage": [
    "acrobatics",
    "climb",
    "handleAnimal",
    "knowledgeGeography",
    "knowledgeLocal",
    "knowledgeNature",
    "perception",
    "stealth",
    "survival",
    "swim",
    "useRope"
  ],
  "drummerInTheDark": [
    "acrobatics",
    "bluff",
    "climb",
    "diplomacy",
    "intimidate",
    "knowledgeNature",
    "knowledgeRumours",
    "perception",
    "stealth",
    "survival",
    "swim",
    "useRope"
  ],
  "duellist": [
    "acrobatics",
    "bluff",
    "challenge",
    "climb",
    "diplomacy",
    "intimidate",
    "knowledgeRumours",
    "perception",
    "senseMotive"
  ],
  "forestRunner": [
    "acrobatics",
    "climb",
    "escapeArtist",
    "handleAnimal",
    "heal",
    "knowledgeGeography",
    "knowledgeLocal",
    "knowledgeNature",
    "perception",
    "stealth",
    "survival",
    "swim"
  ],
  "gunderlandMercenary": [
    "acrobatics",
    "bluff",
    "climb",
    "intimidate",
    "knowledgeGeography",
    "knowledgeLocal",
    "ride",
    "senseMotive",
    "swim"
  ],
  "gunderlandPikeman": [
    "acrobatics",
    "climb",
    "intimidate",
    "knowledgeGeography",
    "knowledgeLocal",
    "perception",
    "ride",
    "survival",
    "swim"
  ],
  "houseAgent": [
    "acrobatics",
    "appraise",
    "bluff",
    "climb",
    "concentration",
    "decipherScript",
    "diplomacy",
    "disableDevice",
    "disguise",
    "escapeArtist",
    "forgery",
    "intimidate",
    "knowledgeGeography",
    "knowledgeHistory",
    "knowledgeLocal",
    "knowledgeNobility",
    "knowledgeReligion",
    "knowledgeRumours",
    "openLock",
    "perception",
    "ride",
    "senseMotive",
    "sleightOfHand",
    "stealth",
    "survival",
    "useRope"
  ],
  "huntMaster": [
    "acrobatics",
    "climb",
    "handleAnimal",
    "knowledgeGeography",
    "knowledgeLocal",
    "knowledgeNature",
    "perception",
    "stealth",
    "survival",
    "swim",
    "useRope"
  ],
  "lordOfTheBlackRing": [
    "bluff",
    "concentration",
    "diplomacy",
    "intimidate",
    "knowledgeRumours",
    "senseMotive",
    "sleightOfHand"
  ],
  "masterOfDeath": [
    "appraise",
    "bluff",
    "concentration",
    "decipherScript",
    "heal",
    "intimidate",
    "perception",
    "senseMotive",
    "sleightOfHand",
    "stealth"
  ],
  "masterOfTheBlackCircle": [
    "bluff",
    "concentration",
    "decipherScript",
    "diplomacy",
    "intimidate",
    "knowledgeRumours",
    "perception",
    "senseMotive",
    "sleightOfHand"
  ],
  "merchantPrince": [
    "appraise",
    "bluff",
    "diplomacy",
    "handleAnimal",
    "intimidate",
    "knowledgeLocal",
    "knowledgeNobility",
    "knowledgeRumours",
    "perception",
    "ride",
    "senseMotive"
  ],
  "paramountChief": [
    "acrobatics",
    "bluff",
    "climb",
    "diplomacy",
    "handleAnimal",
    "intimidate",
    "knowledgeLocal",
    "knowledgeNobility",
    "knowledgeRumours",
    "perception",
    "senseMotive",
    "swim"
  ],
  "pitFighter": [
    "acrobatics",
    "bluff",
    "climb",
    "disguise",
    "handleAnimal",
    "heal",
    "intimidate",
    "perception",
    "senseMotive",
    "sleightOfHand",
    "survival",
    "swim",
    "useRope"
  ],
  "poitainianKnight": [
    "acrobatics",
    "climb",
    "handleAnimal",
    "intimidate",
    "knowledgeGeography",
    "knowledgeLocal",
    "knowledgeNobility",
    "ride"
  ],
  "savage": [
    "acrobatics",
    "climb",
    "handleAnimal",
    "heal",
    "intimidate",
    "perception",
    "senseMotive",
    "stealth",
    "survival",
    "swim"
  ],
  "sorcererOfTheScarletCircle": [
    "appraise",
    "bluff",
    "concentration",
    "decipherScript",
    "diplomacy",
    "heal",
    "intimidate",
    "perception",
    "senseMotive",
    "sleightOfHand",
    "stealth"
  ],
  "warlord": [
    "acrobatics",
    "bluff",
    "challenge",
    "climb",
    "diplomacy",
    "handleAnimal",
    "heal",
    "intimidate",
    "knowledgeRumours",
    "knowledgeTactics",
    "perception",
    "ride",
    "senseMotive",
    "sharpen",
    "survival"
  ],
  "wrestler": [
    "acrobatics",
    "bluff",
    "challenge",
    "climb",
    "escapeArtist",
    "heal",
    "intimidate",
    "perception",
    "senseMotive",
    "survival",
    "useRope"
  ]
};

export const CONAN_CUSTOM_CLASS_SKILL_GROUPS = {
  "barbarian": [
    "crafts"
  ],
  "borderer": [
    "crafts",
    "professions"
  ],
  "martialDisciple": [
    "crafts"
  ],
  "noble": [],
  "nomad": [
    "crafts"
  ],
  "pirate": [
    "crafts"
  ],
  "scholar": [
    "crafts",
    "professions"
  ],
  "soldier": [
    "crafts",
    "professions"
  ],
  "temptress": [
    "crafts",
    "performs",
    "professions"
  ],
  "thief": [
    "crafts",
    "professions"
  ],
  "agentOfTheCrown": [],
  "axeman": [
    "crafts",
    "performs",
    "professions"
  ],
  "dancingSavage": [
    "crafts",
    "professions"
  ],
  "drummerInTheDark": [
    "crafts",
    "performs"
  ],
  "duellist": [
    "crafts",
    "performs",
    "professions"
  ],
  "forestRunner": [
    "crafts",
    "professions"
  ],
  "gunderlandMercenary": [
    "crafts",
    "professions"
  ],
  "gunderlandPikeman": [
    "crafts",
    "performs",
    "professions"
  ],
  "houseAgent": [
    "crafts",
    "performs",
    "professions"
  ],
  "huntMaster": [
    "crafts",
    "professions"
  ],
  "lordOfTheBlackRing": [
    "crafts",
    "knowledge",
    "performs"
  ],
  "masterOfDeath": [
    "crafts",
    "knowledge"
  ],
  "masterOfTheBlackCircle": [
    "crafts",
    "knowledge",
    "performs"
  ],
  "merchantPrince": [
    "crafts",
    "performs",
    "professions"
  ],
  "paramountChief": [
    "crafts",
    "performs",
    "professions"
  ],
  "pitFighter": [
    "performs",
    "professions"
  ],
  "poitainianKnight": [],
  "savage": [
    "crafts"
  ],
  "sorcererOfTheScarletCircle": [
    "crafts",
    "knowledge",
    "performs",
    "professions"
  ],
  "warlord": [
    "knowledge",
    "performs",
    "professions"
  ],
  "wrestler": []
};

export const CONAN_CLASS_PROGRESSIONS = {
  "barbarian": {
    "hitDie": 10,
    "skillPointsPerLevel": 4,
    "classType": "Base Class",
    "source": "CR p. 41",
    "requirements": "",
    "proficiencies": "",
    "classSkillsText": "Bluff (Cha), Challenge (Cha), Climb (Str), Craft (any mundane) (Int), Craft (body paint) (Int), Craft (herbalism) (Int), Craft (mask) (Int), Craft (talking drum) (Int), Handle Animal (Cha), Hide (Dex), Intimidate (Cha), Jump (Str), Listen (Wis), Move Silently (Dex),Ride (Dex), Spot (Wis), Survival (Wis), Swim (Str).",
    "levels": {
      "1": {
        "bab": 1,
        "attackSequence": "+1",
        "dodge": 0,
        "parry": 0,
        "magicAttack": 0,
        "fort": 2,
        "ref": 2,
        "will": 0,
        "features": [
          "Fearless",
          "Track",
          "Versatility (-2)"
        ]
      },
      "2": {
        "bab": 2,
        "attackSequence": "+2",
        "dodge": 1,
        "parry": 0,
        "magicAttack": 0,
        "fort": 3,
        "ref": 3,
        "will": 0,
        "features": [
          "Bite Sword",
          "Crimson Mist"
        ]
      },
      "3": {
        "bab": 3,
        "attackSequence": "+3",
        "dodge": 2,
        "parry": 1,
        "magicAttack": 0,
        "fort": 3,
        "ref": 3,
        "will": 1,
        "features": [
          "Trap Sense +1",
          "Endurance"
        ]
      },
      "4": {
        "bab": 4,
        "attackSequence": "+4",
        "dodge": 3,
        "parry": 1,
        "magicAttack": 1,
        "fort": 4,
        "ref": 4,
        "will": 1,
        "features": [
          "Uncanny Dodge"
        ]
      },
      "5": {
        "bab": 5,
        "attackSequence": "+5",
        "dodge": 3,
        "parry": 1,
        "magicAttack": 1,
        "fort": 4,
        "ref": 4,
        "will": 1,
        "features": [
          "Mobility"
        ]
      },
      "6": {
        "bab": 6,
        "attackSequence": "+6/+1",
        "dodge": 4,
        "parry": 2,
        "magicAttack": 1,
        "fort": 5,
        "ref": 5,
        "will": 2,
        "features": [
          "Trap Sense +2",
          "Diehard"
        ]
      },
      "7": {
        "bab": 7,
        "attackSequence": "+7/+2",
        "dodge": 5,
        "parry": 2,
        "magicAttack": 1,
        "fort": 5,
        "ref": 5,
        "will": 2,
        "features": [
          "Versatility (no penalty)"
        ]
      },
      "8": {
        "bab": 8,
        "attackSequence": "+8/+3",
        "dodge": 6,
        "parry": 3,
        "magicAttack": 2,
        "fort": 6,
        "ref": 6,
        "will": 2,
        "features": [
          "Improved Uncanny Dodge"
        ]
      },
      "9": {
        "bab": 9,
        "attackSequence": "+9/+4",
        "dodge": 6,
        "parry": 3,
        "magicAttack": 2,
        "fort": 6,
        "ref": 6,
        "will": 3,
        "features": [
          "Trap Sense +3"
        ]
      },
      "10": {
        "bab": 10,
        "attackSequence": "+10/+5",
        "dodge": 7,
        "parry": 3,
        "magicAttack": 2,
        "fort": 7,
        "ref": 7,
        "will": 3,
        "features": [
          "Improved Mobility",
          "Damage Reduction 1/-"
        ]
      },
      "11": {
        "bab": 11,
        "attackSequence": "+11/+6/+1",
        "dodge": 8,
        "parry": 4,
        "magicAttack": 2,
        "fort": 7,
        "ref": 7,
        "will": 3,
        "features": [
          "Greater Crimson Mist"
        ]
      },
      "12": {
        "bab": 12,
        "attackSequence": "+12/+7/+2",
        "dodge": 9,
        "parry": 4,
        "magicAttack": 3,
        "fort": 8,
        "ref": 8,
        "will": 4,
        "features": [
          "Trap Sense +4"
        ]
      },
      "13": {
        "bab": 13,
        "attackSequence": "+13/+8/+3",
        "dodge": 9,
        "parry": 4,
        "magicAttack": 3,
        "fort": 8,
        "ref": 8,
        "will": 4,
        "features": [
          "Damage Reduction 2/-"
        ]
      },
      "14": {
        "bab": 14,
        "attackSequence": "+14/+9/+4",
        "dodge": 10,
        "parry": 5,
        "magicAttack": 3,
        "fort": 9,
        "ref": 9,
        "will": 4,
        "features": [
          "Versatility (double threat range)"
        ]
      },
      "15": {
        "bab": 15,
        "attackSequence": "+15/+10/+5",
        "dodge": 11,
        "parry": 5,
        "magicAttack": 3,
        "fort": 9,
        "ref": 9,
        "will": 5,
        "features": [
          "Greater Mobility",
          "Trap Sense +5"
        ]
      },
      "16": {
        "bab": 16,
        "attackSequence": "+16/+11/+6/+1",
        "dodge": 12,
        "parry": 6,
        "magicAttack": 4,
        "fort": 10,
        "ref": 10,
        "will": 5,
        "features": [
          "Damage Reduction 3/-"
        ]
      },
      "17": {
        "bab": 17,
        "attackSequence": "+17/+12/+7/+2",
        "dodge": 12,
        "parry": 6,
        "magicAttack": 4,
        "fort": 10,
        "ref": 10,
        "will": 5,
        "features": [
          "Unconquerable"
        ]
      },
      "18": {
        "bab": 18,
        "attackSequence": "+18/+13/+8/+3",
        "dodge": 13,
        "parry": 6,
        "magicAttack": 4,
        "fort": 11,
        "ref": 11,
        "will": 6,
        "features": [
          "Trap Sense +6",
          "Wheel of Death"
        ]
      },
      "19": {
        "bab": 19,
        "attackSequence": "+19/+14/+9/+4",
        "dodge": 14,
        "parry": 7,
        "magicAttack": 4,
        "fort": 11,
        "ref": 11,
        "will": 6,
        "features": [
          "Damage Reduction 4/-"
        ]
      },
      "20": {
        "bab": 20,
        "attackSequence": "+20/+15/+10/+5",
        "dodge": 15,
        "parry": 7,
        "magicAttack": 5,
        "fort": 12,
        "ref": 12,
        "will": 6,
        "features": [
          "Versatility (triple threat range)"
        ]
      }
    }
  },
  "borderer": {
    "hitDie": 10,
    "skillPointsPerLevel": 6,
    "classType": "Base Class",
    "source": "CR p. 44",
    "requirements": "",
    "proficiencies": "",
    "classSkillsText": "Climb (Str), Craft (any mundane) (Int), Craft (body paint) (Int), Craft (herbalism) (Int), Craft (mask) (Int), Craft (talking drum) (Int), Gather Information (Cha), Handle Animal (Cha), Hide (Dex), Jump (Str), Knowledge (geography) (Int), Knowledge (local) (Int), Knowledge (rumours) (Int), Listen (Wis), Move Silently (Dex), Profession (Wis), Profession (mummifier) (Wis), Profession (scribe) (Wis), Ride (Dex), Search (Int), Sharpen (Wis), Spot (Wis), Survival (Wis), Swim (Str), Use Rope (Dex).",
    "levels": {
      "1": {
        "bab": 1,
        "attackSequence": "+1",
        "dodge": 0,
        "parry": 0,
        "magicAttack": 0,
        "fort": 2,
        "ref": 2,
        "will": 0,
        "features": [
          "Track",
          "Favoured Terrain +1"
        ]
      },
      "2": {
        "bab": 2,
        "attackSequence": "+2",
        "dodge": 1,
        "parry": 1,
        "magicAttack": 0,
        "fort": 3,
        "ref": 3,
        "will": 0,
        "features": [
          "Combat Style"
        ]
      },
      "3": {
        "bab": 3,
        "attackSequence": "+3",
        "dodge": 1,
        "parry": 1,
        "magicAttack": 0,
        "fort": 3,
        "ref": 3,
        "will": 1,
        "features": [
          "Endurance"
        ]
      },
      "4": {
        "bab": 4,
        "attackSequence": "+4",
        "dodge": 2,
        "parry": 2,
        "magicAttack": 1,
        "fort": 4,
        "ref": 4,
        "will": 1,
        "features": [
          "Favoured Terrain +2"
        ]
      },
      "5": {
        "bab": 5,
        "attackSequence": "+5",
        "dodge": 2,
        "parry": 2,
        "magicAttack": 1,
        "fort": 4,
        "ref": 4,
        "will": 1,
        "features": [
          "Improved Combat Style"
        ]
      },
      "6": {
        "bab": 6,
        "attackSequence": "+6/+1",
        "dodge": 3,
        "parry": 3,
        "magicAttack": 1,
        "fort": 5,
        "ref": 5,
        "will": 2,
        "features": [
          "Diehard"
        ]
      },
      "7": {
        "bab": 7,
        "attackSequence": "+7/+2",
        "dodge": 3,
        "parry": 3,
        "magicAttack": 1,
        "fort": 5,
        "ref": 5,
        "will": 2,
        "features": [
          "Second Favoured Terrain +1",
          "Guide"
        ]
      },
      "8": {
        "bab": 8,
        "attackSequence": "+8/+3",
        "dodge": 4,
        "parry": 4,
        "magicAttack": 2,
        "fort": 6,
        "ref": 6,
        "will": 2,
        "features": [
          "Favoured Terrain +3"
        ]
      },
      "9": {
        "bab": 9,
        "attackSequence": "+9/+4",
        "dodge": 4,
        "parry": 4,
        "magicAttack": 2,
        "fort": 6,
        "ref": 6,
        "will": 3,
        "features": [
          "Swift Tracker"
        ]
      },
      "10": {
        "bab": 10,
        "attackSequence": "+10/+5",
        "dodge": 5,
        "parry": 5,
        "magicAttack": 2,
        "fort": 7,
        "ref": 7,
        "will": 3,
        "features": [
          "Bonus Feat"
        ]
      },
      "11": {
        "bab": 11,
        "attackSequence": "+11/+6/+1",
        "dodge": 5,
        "parry": 5,
        "magicAttack": 2,
        "fort": 7,
        "ref": 7,
        "will": 3,
        "features": [
          "Combat Style Mastery"
        ]
      },
      "12": {
        "bab": 12,
        "attackSequence": "+12/+7/+2",
        "dodge": 6,
        "parry": 6,
        "magicAttack": 3,
        "fort": 8,
        "ref": 8,
        "will": 4,
        "features": [
          "Second Favoured Terrain +2",
          "Favoured Terrain +4"
        ]
      },
      "13": {
        "bab": 13,
        "attackSequence": "+13/+8/+3",
        "dodge": 6,
        "parry": 6,
        "magicAttack": 3,
        "fort": 8,
        "ref": 8,
        "will": 4,
        "features": [
          "Third Favoured Terrain +1",
          "Guide (fast movement)"
        ]
      },
      "14": {
        "bab": 14,
        "attackSequence": "+14/+9/+4",
        "dodge": 7,
        "parry": 7,
        "magicAttack": 3,
        "fort": 9,
        "ref": 9,
        "will": 4,
        "features": [
          "Bonus Feat"
        ]
      },
      "15": {
        "bab": 15,
        "attackSequence": "+15/+10/+5",
        "dodge": 7,
        "parry": 7,
        "magicAttack": 3,
        "fort": 9,
        "ref": 9,
        "will": 5,
        "features": [
          "Heroic Sacrifice"
        ]
      },
      "16": {
        "bab": 16,
        "attackSequence": "+16/+11/+6/+1",
        "dodge": 8,
        "parry": 8,
        "magicAttack": 4,
        "fort": 10,
        "ref": 10,
        "will": 5,
        "features": [
          "Favoured Terrain +5"
        ]
      },
      "17": {
        "bab": 17,
        "attackSequence": "+17/+12/+7/+2",
        "dodge": 8,
        "parry": 8,
        "magicAttack": 4,
        "fort": 10,
        "ref": 10,
        "will": 5,
        "features": [
          "Second Favoured Terrain +3"
        ]
      },
      "18": {
        "bab": 18,
        "attackSequence": "+18/+13/+8/+3",
        "dodge": 9,
        "parry": 9,
        "magicAttack": 4,
        "fort": 11,
        "ref": 11,
        "will": 6,
        "features": [
          "Bonus Feat",
          "Swift Tracker (full speed)"
        ]
      },
      "19": {
        "bab": 19,
        "attackSequence": "+19/+14/+9/+4",
        "dodge": 9,
        "parry": 9,
        "magicAttack": 4,
        "fort": 11,
        "ref": 11,
        "will": 6,
        "features": [
          "Third Favoured Terrain +2",
          "Fourth Favoured Terrain +1"
        ]
      },
      "20": {
        "bab": 20,
        "attackSequence": "+20/+15/+10/+5",
        "dodge": 10,
        "parry": 10,
        "magicAttack": 5,
        "fort": 12,
        "ref": 12,
        "will": 6,
        "features": [
          "Favoured Terrain +6",
          "Guide (mounts)"
        ]
      }
    }
  },
  "martialDisciple": {
    "hitDie": 8,
    "skillPointsPerLevel": 4,
    "classType": "Base Class",
    "source": "WC p. 86",
    "requirements": "",
    "proficiencies": "",
    "classSkillsText": "Balance (Dex), Climb (Str), Concentration (Con), Craft (alchemy) (Int), Craft (any mundane) (Int), Craft (body paint) (Int), Craft (herbalism) (Int), Craft (mask) (Int), Craft (talking drum) (Int), Decipher Script (Int), Escape Artist (Dex), Heal (Wis), Intimidate (Cha), Jump (Str), Knowledge (arcana) (Int), Knowledge (history) (Int), Knowledge (religion) (Int), Listen (Wis), Move Silently (Dex), Sleight of Hand (Dex), Spot (Wis), Swim (Str), Tumble (Dex), Use Rope (Dex).",
    "levels": {
      "1": {
        "bab": 0,
        "attackSequence": "",
        "dodge": 0,
        "parry": 0,
        "magicAttack": 0,
        "fort": 0,
        "ref": 2,
        "will": 2,
        "features": [
          "Improved Unarmed Strike"
        ]
      },
      "2": {
        "bab": 1,
        "attackSequence": "+1",
        "dodge": 1,
        "parry": 1,
        "magicAttack": 1,
        "fort": 0,
        "ref": 3,
        "will": 3,
        "features": [
          "Martial Discipline"
        ]
      },
      "3": {
        "bab": 2,
        "attackSequence": "+2",
        "dodge": 2,
        "parry": 2,
        "magicAttack": 1,
        "fort": 1,
        "ref": 3,
        "will": 3,
        "features": [
          "Acrobatics +5",
          "Disciplined Defence"
        ]
      },
      "4": {
        "bab": 3,
        "attackSequence": "+3",
        "dodge": 3,
        "parry": 3,
        "magicAttack": 2,
        "fort": 1,
        "ref": 4,
        "will": 4,
        "features": [
          "Uncanny Dodge"
        ]
      },
      "5": {
        "bab": 3,
        "attackSequence": "+3",
        "dodge": 3,
        "parry": 3,
        "magicAttack": 2,
        "fort": 1,
        "ref": 4,
        "will": 4,
        "features": [
          "Mobility"
        ]
      },
      "6": {
        "bab": 4,
        "attackSequence": "+4",
        "dodge": 4,
        "parry": 4,
        "magicAttack": 3,
        "fort": 2,
        "ref": 5,
        "will": 5,
        "features": []
      },
      "7": {
        "bab": 5,
        "attackSequence": "+5",
        "dodge": 5,
        "parry": 5,
        "magicAttack": 3,
        "fort": 2,
        "ref": 5,
        "will": 5,
        "features": [
          "Improved Martial Discipline"
        ]
      },
      "8": {
        "bab": 6,
        "attackSequence": "+6/+1",
        "dodge": 6,
        "parry": 6,
        "magicAttack": 4,
        "fort": 2,
        "ref": 6,
        "will": 6,
        "features": [
          "Improved Uncanny Dodge"
        ]
      },
      "9": {
        "bab": 6,
        "attackSequence": "+6/+1",
        "dodge": 6,
        "parry": 6,
        "magicAttack": 4,
        "fort": 3,
        "ref": 6,
        "will": 6,
        "features": [
          "Acrobatics +10",
          "Disciplined Blow"
        ]
      },
      "10": {
        "bab": 7,
        "attackSequence": "+7/+2",
        "dodge": 7,
        "parry": 7,
        "magicAttack": 5,
        "fort": 3,
        "ref": 7,
        "will": 7,
        "features": [
          "Improved Mobility",
          "Damage Reduction 1/-"
        ]
      },
      "11": {
        "bab": 8,
        "attackSequence": "+8/+3",
        "dodge": 8,
        "parry": 8,
        "magicAttack": 5,
        "fort": 3,
        "ref": 7,
        "will": 7,
        "features": [
          "Speed of the Hare"
        ]
      },
      "12": {
        "bab": 9,
        "attackSequence": "+9/+4",
        "dodge": 9,
        "parry": 9,
        "magicAttack": 6,
        "fort": 4,
        "ref": 8,
        "will": 8,
        "features": []
      },
      "13": {
        "bab": 9,
        "attackSequence": "+9/+4",
        "dodge": 9,
        "parry": 9,
        "magicAttack": 6,
        "fort": 4,
        "ref": 8,
        "will": 8,
        "features": [
          "Damage Reduction 2/-"
        ]
      },
      "14": {
        "bab": 10,
        "attackSequence": "+10/+5",
        "dodge": 10,
        "parry": 10,
        "magicAttack": 7,
        "fort": 4,
        "ref": 9,
        "will": 9,
        "features": [
          "Greater Martial Discipline"
        ]
      },
      "15": {
        "bab": 11,
        "attackSequence": "+11/+6/+1",
        "dodge": 11,
        "parry": 11,
        "magicAttack": 7,
        "fort": 5,
        "ref": 9,
        "will": 9,
        "features": [
          "Greater Mobility",
          "Acrobatics +15"
        ]
      },
      "16": {
        "bab": 12,
        "attackSequence": "+12/+7/+2",
        "dodge": 12,
        "parry": 12,
        "magicAttack": 8,
        "fort": 5,
        "ref": 10,
        "will": 10,
        "features": [
          "Damage Reduction 3/-"
        ]
      },
      "17": {
        "bab": 12,
        "attackSequence": "+12/+7/+2",
        "dodge": 12,
        "parry": 12,
        "magicAttack": 8,
        "fort": 5,
        "ref": 10,
        "will": 10,
        "features": [
          "Speed of the Wind"
        ]
      },
      "18": {
        "bab": 13,
        "attackSequence": "+13/+8/+3",
        "dodge": 13,
        "parry": 13,
        "magicAttack": 9,
        "fort": 6,
        "ref": 11,
        "will": 11,
        "features": []
      },
      "19": {
        "bab": 14,
        "attackSequence": "+14/+9/+4",
        "dodge": 14,
        "parry": 14,
        "magicAttack": 9,
        "fort": 6,
        "ref": 11,
        "will": 11,
        "features": [
          "Damage Reduction 4/-"
        ]
      },
      "20": {
        "bab": 15,
        "attackSequence": "+15/+10/+5",
        "dodge": 15,
        "parry": 15,
        "magicAttack": 10,
        "fort": 6,
        "ref": 12,
        "will": 12,
        "features": [
          "Master Martial Discipline"
        ]
      }
    }
  },
  "noble": {
    "hitDie": 8,
    "skillPointsPerLevel": 6,
    "classType": "Base Class",
    "source": "CR p. 47",
    "requirements": "",
    "proficiencies": "",
    "classSkillsText": "Appraise (Int), Bluff (Cha), Challenge (Cha), Diplomacy (Cha), Gather Information (Cha), Handle Animal (Cha), Hide (Dex), Intimidate (Cha), Knowledge (history) (Int), Knowledge (local) (Int), Knowledge (nobility) (Int), Knowledge (religion) (Int), Knowledge (rumours) (Int), Knowledge (warfare) (Int), Ride (Dex), Sense Motive (Wis), Spot (Wis), Survival (Wis), Tactics (Int).",
    "levels": {
      "1": {
        "bab": 0,
        "attackSequence": "",
        "dodge": 0,
        "parry": 0,
        "magicAttack": 0,
        "fort": 0,
        "ref": 0,
        "will": 2,
        "features": [
          "Title",
          "Rank Hath Its Privileges",
          "Wealth"
        ]
      },
      "2": {
        "bab": 1,
        "attackSequence": "+1",
        "dodge": 0,
        "parry": 1,
        "magicAttack": 0,
        "fort": 0,
        "ref": 0,
        "will": 3,
        "features": [
          "Special Regional Feature +1"
        ]
      },
      "3": {
        "bab": 2,
        "attackSequence": "+2",
        "dodge": 1,
        "parry": 1,
        "magicAttack": 0,
        "fort": 1,
        "ref": 1,
        "will": 3,
        "features": []
      },
      "4": {
        "bab": 3,
        "attackSequence": "+3",
        "dodge": 1,
        "parry": 2,
        "magicAttack": 1,
        "fort": 1,
        "ref": 1,
        "will": 4,
        "features": [
          "Social Ability"
        ]
      },
      "5": {
        "bab": 3,
        "attackSequence": "+3",
        "dodge": 1,
        "parry": 2,
        "magicAttack": 1,
        "fort": 1,
        "ref": 1,
        "will": 4,
        "features": [
          "Lead By Example +2"
        ]
      },
      "6": {
        "bab": 4,
        "attackSequence": "+4",
        "dodge": 2,
        "parry": 3,
        "magicAttack": 1,
        "fort": 2,
        "ref": 2,
        "will": 5,
        "features": [
          "Enhanced Leadership"
        ]
      },
      "7": {
        "bab": 5,
        "attackSequence": "+5",
        "dodge": 2,
        "parry": 3,
        "magicAttack": 1,
        "fort": 2,
        "ref": 2,
        "will": 5,
        "features": [
          "Special Regional Feature +2"
        ]
      },
      "8": {
        "bab": 6,
        "attackSequence": "+6/+1",
        "dodge": 3,
        "parry": 4,
        "magicAttack": 2,
        "fort": 2,
        "ref": 2,
        "will": 6,
        "features": []
      },
      "9": {
        "bab": 6,
        "attackSequence": "+6/+1",
        "dodge": 3,
        "parry": 4,
        "magicAttack": 2,
        "fort": 3,
        "ref": 3,
        "will": 6,
        "features": [
          "Social Ability"
        ]
      },
      "10": {
        "bab": 7,
        "attackSequence": "+7/+2",
        "dodge": 3,
        "parry": 5,
        "magicAttack": 2,
        "fort": 3,
        "ref": 3,
        "will": 7,
        "features": [
          "Lead By Example +4"
        ]
      },
      "11": {
        "bab": 8,
        "attackSequence": "+8/+3",
        "dodge": 4,
        "parry": 5,
        "magicAttack": 2,
        "fort": 3,
        "ref": 3,
        "will": 7,
        "features": [
          "Do You Know Who I Am?"
        ]
      },
      "12": {
        "bab": 9,
        "attackSequence": "+9/+4",
        "dodge": 4,
        "parry": 6,
        "magicAttack": 3,
        "fort": 4,
        "ref": 4,
        "will": 8,
        "features": [
          "Special Regional Feature +3"
        ]
      },
      "13": {
        "bab": 9,
        "attackSequence": "+9/+4",
        "dodge": 4,
        "parry": 6,
        "magicAttack": 3,
        "fort": 4,
        "ref": 4,
        "will": 8,
        "features": []
      },
      "14": {
        "bab": 10,
        "attackSequence": "+10/+5",
        "dodge": 5,
        "parry": 7,
        "magicAttack": 3,
        "fort": 4,
        "ref": 4,
        "will": 9,
        "features": [
          "Social Ability"
        ]
      },
      "15": {
        "bab": 11,
        "attackSequence": "+11/+6/+1",
        "dodge": 5,
        "parry": 7,
        "magicAttack": 3,
        "fort": 5,
        "ref": 5,
        "will": 9,
        "features": [
          "Lead By Example +6"
        ]
      },
      "16": {
        "bab": 12,
        "attackSequence": "+12/+7/+2",
        "dodge": 6,
        "parry": 8,
        "magicAttack": 4,
        "fort": 5,
        "ref": 5,
        "will": 10,
        "features": [
          "Rally"
        ]
      },
      "17": {
        "bab": 12,
        "attackSequence": "+12/+7/+2",
        "dodge": 6,
        "parry": 8,
        "magicAttack": 4,
        "fort": 5,
        "ref": 5,
        "will": 10,
        "features": [
          "Special Regional Feature +4"
        ]
      },
      "18": {
        "bab": 13,
        "attackSequence": "+13/+8/+3",
        "dodge": 6,
        "parry": 9,
        "magicAttack": 4,
        "fort": 6,
        "ref": 6,
        "will": 11,
        "features": []
      },
      "19": {
        "bab": 14,
        "attackSequence": "+14/+9/+4",
        "dodge": 7,
        "parry": 9,
        "magicAttack": 4,
        "fort": 6,
        "ref": 6,
        "will": 11,
        "features": [
          "Social Ability"
        ]
      },
      "20": {
        "bab": 15,
        "attackSequence": "+15/+10/+5",
        "dodge": 7,
        "parry": 10,
        "magicAttack": 5,
        "fort": 6,
        "ref": 6,
        "will": 12,
        "features": [
          "Absolute Power",
          "Lead By Example +8"
        ]
      }
    }
  },
  "nomad": {
    "hitDie": 10,
    "skillPointsPerLevel": 4,
    "classType": "Base Class",
    "source": "CR p. 53",
    "requirements": "",
    "proficiencies": "",
    "classSkillsText": "Bluff (Cha), Climb (Str), Craft (any mundane) (Int), Gather Information (Cha), Handle Animal (Cha), Heal (Wis), Hide (Dex), Knowledge (local) (Int), Knowledge (rumours) (Int), Listen (Wis), Move Silently (Dex), Ride (Dex), Search (Int), Sharpen (Wis), Spot (Wis), Survival (Wis).",
    "levels": {
      "1": {
        "bab": 1,
        "attackSequence": "+1",
        "dodge": 0,
        "parry": 0,
        "magicAttack": 0,
        "fort": 2,
        "ref": 2,
        "will": 0,
        "features": [
          "Track",
          "Favoured Terrain +1",
          "Born to the Saddle"
        ]
      },
      "2": {
        "bab": 2,
        "attackSequence": "+2",
        "dodge": 1,
        "parry": 1,
        "magicAttack": 0,
        "fort": 3,
        "ref": 3,
        "will": 0,
        "features": [
          "Bonus Feat"
        ]
      },
      "3": {
        "bab": 3,
        "attackSequence": "+3",
        "dodge": 1,
        "parry": 1,
        "magicAttack": 0,
        "fort": 3,
        "ref": 3,
        "will": 1,
        "features": [
          "Endurance"
        ]
      },
      "4": {
        "bab": 4,
        "attackSequence": "+4",
        "dodge": 2,
        "parry": 2,
        "magicAttack": 1,
        "fort": 4,
        "ref": 4,
        "will": 1,
        "features": [
          "Nomad Charge +1",
          "Favoured Terrain +2"
        ]
      },
      "5": {
        "bab": 5,
        "attackSequence": "+5",
        "dodge": 2,
        "parry": 2,
        "magicAttack": 1,
        "fort": 4,
        "ref": 4,
        "will": 1,
        "features": [
          "Mobility"
        ]
      },
      "6": {
        "bab": 6,
        "attackSequence": "+6/+1",
        "dodge": 3,
        "parry": 3,
        "magicAttack": 1,
        "fort": 5,
        "ref": 5,
        "will": 2,
        "features": [
          "Diehard"
        ]
      },
      "7": {
        "bab": 7,
        "attackSequence": "+7/+2",
        "dodge": 3,
        "parry": 3,
        "magicAttack": 1,
        "fort": 5,
        "ref": 5,
        "will": 2,
        "features": [
          "Bonus Feat"
        ]
      },
      "8": {
        "bab": 8,
        "attackSequence": "+8/+3",
        "dodge": 4,
        "parry": 4,
        "magicAttack": 2,
        "fort": 6,
        "ref": 6,
        "will": 2,
        "features": [
          "Favoured Terrain +3"
        ]
      },
      "9": {
        "bab": 9,
        "attackSequence": "+9/+4",
        "dodge": 4,
        "parry": 4,
        "magicAttack": 2,
        "fort": 6,
        "ref": 6,
        "will": 3,
        "features": [
          "Second Favoured Terrain +1"
        ]
      },
      "10": {
        "bab": 10,
        "attackSequence": "+10/+5",
        "dodge": 5,
        "parry": 5,
        "magicAttack": 2,
        "fort": 7,
        "ref": 7,
        "will": 3,
        "features": [
          "Improved Mobility"
        ]
      },
      "11": {
        "bab": 11,
        "attackSequence": "+11/+6/+1",
        "dodge": 5,
        "parry": 5,
        "magicAttack": 2,
        "fort": 7,
        "ref": 7,
        "will": 3,
        "features": [
          "Nomad Charge +2"
        ]
      },
      "12": {
        "bab": 12,
        "attackSequence": "+12/+7/+2",
        "dodge": 6,
        "parry": 6,
        "magicAttack": 3,
        "fort": 8,
        "ref": 8,
        "will": 4,
        "features": [
          "Bonus Feat",
          "Favoured Terrain +4"
        ]
      },
      "13": {
        "bab": 13,
        "attackSequence": "+13/+8/+3",
        "dodge": 6,
        "parry": 6,
        "magicAttack": 3,
        "fort": 8,
        "ref": 8,
        "will": 4,
        "features": [
          "Born to the Saddle"
        ]
      },
      "14": {
        "bab": 14,
        "attackSequence": "+14/+9/+4",
        "dodge": 7,
        "parry": 7,
        "magicAttack": 3,
        "fort": 9,
        "ref": 9,
        "will": 4,
        "features": [
          "Second Favoured Terrain +2"
        ]
      },
      "15": {
        "bab": 15,
        "attackSequence": "+15/+10/+5",
        "dodge": 7,
        "parry": 7,
        "magicAttack": 3,
        "fort": 9,
        "ref": 9,
        "will": 5,
        "features": [
          "Greater Mobility"
        ]
      },
      "16": {
        "bab": 16,
        "attackSequence": "+16/+11/+6/+1",
        "dodge": 8,
        "parry": 8,
        "magicAttack": 4,
        "fort": 10,
        "ref": 10,
        "will": 5,
        "features": [
          "Favoured Terrain +5"
        ]
      },
      "17": {
        "bab": 17,
        "attackSequence": "+17/+12/+7/+2",
        "dodge": 8,
        "parry": 8,
        "magicAttack": 4,
        "fort": 10,
        "ref": 10,
        "will": 5,
        "features": [
          "Bonus Feat"
        ]
      },
      "18": {
        "bab": 18,
        "attackSequence": "+18/+13/+8/+3",
        "dodge": 9,
        "parry": 9,
        "magicAttack": 4,
        "fort": 11,
        "ref": 11,
        "will": 6,
        "features": [
          "Nomad Charge +3"
        ]
      },
      "19": {
        "bab": 19,
        "attackSequence": "+19/+14/+9/+4",
        "dodge": 9,
        "parry": 9,
        "magicAttack": 4,
        "fort": 11,
        "ref": 11,
        "will": 6,
        "features": [
          "Second Favoured Terrain +3"
        ]
      },
      "20": {
        "bab": 20,
        "attackSequence": "+20/+15/+10/+5",
        "dodge": 10,
        "parry": 10,
        "magicAttack": 5,
        "fort": 12,
        "ref": 12,
        "will": 6,
        "features": [
          "Favoured Terrain +6",
          "Mounted Mobility"
        ]
      }
    }
  },
  "pirate": {
    "hitDie": 8,
    "skillPointsPerLevel": 6,
    "classType": "Base Class",
    "source": "CR p. 56",
    "requirements": "",
    "proficiencies": "",
    "classSkillsText": "Appraise (Int), Balance (Dex), Bluff (Cha), Climb (Str), Craft (any mundane) (Int), Disguise (Cha), Escape Artist (Dex), Gather Information (Cha), Intimidate (Cha), Jump (Str), Knowledge (geography) (Int), Knowledge (rumours) (Int), Move Silently (Dex),Search (Int), Sharpen (Wis), Spot (Wis), Survival (Wis), Swim (Str), Tactics (Int), Tumble (Dex), Use Rope (Dex).",
    "levels": {
      "1": {
        "bab": 0,
        "attackSequence": "",
        "dodge": 0,
        "parry": 0,
        "magicAttack": 0,
        "fort": 2,
        "ref": 2,
        "will": 0,
        "features": [
          "Seamanship +1",
          "Ferocious Attack"
        ]
      },
      "2": {
        "bab": 1,
        "attackSequence": "+1",
        "dodge": 1,
        "parry": 1,
        "magicAttack": 0,
        "fort": 3,
        "ref": 3,
        "will": 0,
        "features": [
          "Pirate Code",
          "To Sail a Road of Blood and Slaughter"
        ]
      },
      "3": {
        "bab": 2,
        "attackSequence": "+2",
        "dodge": 2,
        "parry": 1,
        "magicAttack": 0,
        "fort": 3,
        "ref": 3,
        "will": 1,
        "features": [
          "Sneak Attack +1d6",
          "Sneak Subdual"
        ]
      },
      "4": {
        "bab": 3,
        "attackSequence": "+3",
        "dodge": 3,
        "parry": 2,
        "magicAttack": 1,
        "fort": 4,
        "ref": 4,
        "will": 1,
        "features": [
          "Uncanny Dodge"
        ]
      },
      "5": {
        "bab": 3,
        "attackSequence": "+3",
        "dodge": 3,
        "parry": 2,
        "magicAttack": 1,
        "fort": 4,
        "ref": 4,
        "will": 1,
        "features": [
          "Mobility"
        ]
      },
      "6": {
        "bab": 4,
        "attackSequence": "+4",
        "dodge": 4,
        "parry": 3,
        "magicAttack": 1,
        "fort": 5,
        "ref": 5,
        "will": 2,
        "features": [
          "Sneak Attack +2d6",
          "Seamanship +2"
        ]
      },
      "7": {
        "bab": 5,
        "attackSequence": "+5",
        "dodge": 5,
        "parry": 3,
        "magicAttack": 1,
        "fort": 5,
        "ref": 5,
        "will": 2,
        "features": [
          "Bite Sword",
          "Ferocious Attack (additional attack)"
        ]
      },
      "8": {
        "bab": 6,
        "attackSequence": "+6/+1",
        "dodge": 6,
        "parry": 4,
        "magicAttack": 2,
        "fort": 6,
        "ref": 6,
        "will": 2,
        "features": [
          "Improved Uncanny Dodge",
          "Poison Resistance +1"
        ]
      },
      "9": {
        "bab": 6,
        "attackSequence": "+6/+1",
        "dodge": 6,
        "parry": 4,
        "magicAttack": 2,
        "fort": 6,
        "ref": 6,
        "will": 3,
        "features": [
          "Sneak Attack +3d6"
        ]
      },
      "10": {
        "bab": 7,
        "attackSequence": "+7/+2",
        "dodge": 7,
        "parry": 5,
        "magicAttack": 2,
        "fort": 7,
        "ref": 7,
        "will": 3,
        "features": [
          "Improved Mobility",
          "Navigation"
        ]
      },
      "11": {
        "bab": 8,
        "attackSequence": "+8/+3",
        "dodge": 8,
        "parry": 5,
        "magicAttack": 2,
        "fort": 7,
        "ref": 7,
        "will": 3,
        "features": [
          "Seamanship +3"
        ]
      },
      "12": {
        "bab": 9,
        "attackSequence": "+9/+4",
        "dodge": 9,
        "parry": 6,
        "magicAttack": 3,
        "fort": 8,
        "ref": 8,
        "will": 4,
        "features": [
          "Sneak Attack +4d6"
        ]
      },
      "13": {
        "bab": 9,
        "attackSequence": "+9/+4",
        "dodge": 9,
        "parry": 6,
        "magicAttack": 3,
        "fort": 8,
        "ref": 8,
        "will": 4,
        "features": [
          "Ferocious Attack (stun, blood & slaughter)"
        ]
      },
      "14": {
        "bab": 10,
        "attackSequence": "+10/+5",
        "dodge": 10,
        "parry": 7,
        "magicAttack": 3,
        "fort": 9,
        "ref": 9,
        "will": 4,
        "features": [
          "Poison Resistance +2"
        ]
      },
      "15": {
        "bab": 11,
        "attackSequence": "+11/+6/+1",
        "dodge": 11,
        "parry": 7,
        "magicAttack": 3,
        "fort": 9,
        "ref": 9,
        "will": 5,
        "features": [
          "Sneak Attack +5d6",
          "Greater Mobility"
        ]
      },
      "16": {
        "bab": 12,
        "attackSequence": "+12/+7/+2",
        "dodge": 12,
        "parry": 8,
        "magicAttack": 4,
        "fort": 10,
        "ref": 10,
        "will": 5,
        "features": [
          "Seamanship +4"
        ]
      },
      "17": {
        "bab": 12,
        "attackSequence": "+12/+7/+2",
        "dodge": 12,
        "parry": 8,
        "magicAttack": 4,
        "fort": 10,
        "ref": 10,
        "will": 5,
        "features": []
      },
      "18": {
        "bab": 13,
        "attackSequence": "+13/+8/+3",
        "dodge": 13,
        "parry": 9,
        "magicAttack": 4,
        "fort": 11,
        "ref": 11,
        "will": 6,
        "features": [
          "Sneak Attack +6d6"
        ]
      },
      "19": {
        "bab": 14,
        "attackSequence": "+14/+9/+4",
        "dodge": 14,
        "parry": 9,
        "magicAttack": 4,
        "fort": 11,
        "ref": 11,
        "will": 6,
        "features": [
          "Ferocious Attack (fear)"
        ]
      },
      "20": {
        "bab": 15,
        "attackSequence": "+15/+10/+5",
        "dodge": 15,
        "parry": 10,
        "magicAttack": 5,
        "fort": 12,
        "ref": 12,
        "will": 6,
        "features": [
          "Poison Resistance +3 (and half effect)"
        ]
      }
    }
  },
  "scholar": {
    "hitDie": 6,
    "skillPointsPerLevel": 8,
    "classType": "Base Class",
    "source": "CR p. 60",
    "requirements": "",
    "proficiencies": "",
    "classSkillsText": "Appraise (Int), Bluff (Cha), Concentration (Con), Craft (alchemy) (Int), Craft (any mundane) (Int), Craft (body paint) (Int), Craft (herbalism) (Int), Craft (mask) (Int), Craft (talking drum) (Int), Decipher Script (Int), Forgery (Int), Gather Information (Cha), Heal (Wis), Intimidate (Cha), Knowledge (arcana) (Int), Knowledge (architecture and engineering) (Int), Knowledge (astrology) (Int),), Knowledge (geography) (Int), Knowledge (history) (Int), Knowledge (local) (Int), Knowledge (Mystery: God) (Int), Knowledge (nature) (Int), Knowledge (nobility) (Int), Knowledge (religion) (Int), Knowledge (rumours) (Int), Knowledge (warfare) (Int), Listen (Wis), Move Silently (Dex),Profession (Wis), Profession (mummifier) (Wis), Profession (scribe) (Wis), Search (Int), Sense Motive (Wis).",
    "levels": {
      "1": {
        "bab": 0,
        "attackSequence": "",
        "dodge": 0,
        "parry": 0,
        "magicAttack": 0,
        "fort": 0,
        "ref": 0,
        "will": 2,
        "features": [
          "New Sorcery Style",
          "Scholar",
          "Background",
          "Base Power Points",
          "Knowledge Is Power"
        ]
      },
      "2": {
        "bab": 1,
        "attackSequence": "+1",
        "dodge": 0,
        "parry": 0,
        "magicAttack": 1,
        "fort": 0,
        "ref": 0,
        "will": 3,
        "features": [
          "\"+1 Power Point",
          "New Sorcery Style"
        ]
      },
      "3": {
        "bab": 2,
        "attackSequence": "+2",
        "dodge": 1,
        "parry": 1,
        "magicAttack": 1,
        "fort": 1,
        "ref": 1,
        "will": 3,
        "features": [
          "Advanced Spell",
          "Bonus Spell"
        ]
      },
      "4": {
        "bab": 3,
        "attackSequence": "+3",
        "dodge": 1,
        "parry": 1,
        "magicAttack": 2,
        "fort": 1,
        "ref": 1,
        "will": 4,
        "features": [
          "Advanced Spell",
          "New Sorcery Style"
        ]
      },
      "5": {
        "bab": 3,
        "attackSequence": "+3",
        "dodge": 1,
        "parry": 1,
        "magicAttack": 2,
        "fort": 1,
        "ref": 1,
        "will": 4,
        "features": [
          "Advanced Spell",
          "Iron Will"
        ]
      },
      "6": {
        "bab": 4,
        "attackSequence": "+4",
        "dodge": 2,
        "parry": 2,
        "magicAttack": 3,
        "fort": 2,
        "ref": 2,
        "will": 5,
        "features": [
          "Advanced Spell",
          "+1 Power Point",
          "Increased Maximum PP (triple)"
        ]
      },
      "7": {
        "bab": 5,
        "attackSequence": "+5",
        "dodge": 2,
        "parry": 2,
        "magicAttack": 3,
        "fort": 2,
        "ref": 2,
        "will": 5,
        "features": [
          "Advanced Spell",
          "Bonus Spell"
        ]
      },
      "8": {
        "bab": 6,
        "attackSequence": "+6/+1",
        "dodge": 3,
        "parry": 3,
        "magicAttack": 4,
        "fort": 2,
        "ref": 2,
        "will": 6,
        "features": [
          "Advanced Spell",
          "New Sorcery Style"
        ]
      },
      "9": {
        "bab": 6,
        "attackSequence": "+6/+1",
        "dodge": 3,
        "parry": 3,
        "magicAttack": 4,
        "fort": 3,
        "ref": 3,
        "will": 6,
        "features": [
          "Advanced Spell"
        ]
      },
      "10": {
        "bab": 7,
        "attackSequence": "+7/+2",
        "dodge": 3,
        "parry": 3,
        "magicAttack": 5,
        "fort": 3,
        "ref": 3,
        "will": 7,
        "features": [
          "Advanced Spell",
          "+1 Power Point"
        ]
      },
      "11": {
        "bab": 8,
        "attackSequence": "+8/+3",
        "dodge": 4,
        "parry": 4,
        "magicAttack": 5,
        "fort": 3,
        "ref": 3,
        "will": 7,
        "features": [
          "Advanced Spell",
          "Bonus Spell"
        ]
      },
      "12": {
        "bab": 9,
        "attackSequence": "+9/+4",
        "dodge": 4,
        "parry": 4,
        "magicAttack": 6,
        "fort": 4,
        "ref": 4,
        "will": 8,
        "features": [
          "Advanced Spell",
          "New Sorcery Style"
        ]
      },
      "13": {
        "bab": 9,
        "attackSequence": "+9/+4",
        "dodge": 4,
        "parry": 4,
        "magicAttack": 6,
        "fort": 4,
        "ref": 4,
        "will": 8,
        "features": [
          "Advanced Spell",
          "Increased Maximum PP (quadruple)"
        ]
      },
      "14": {
        "bab": 10,
        "attackSequence": "+10/+5",
        "dodge": 5,
        "parry": 5,
        "magicAttack": 7,
        "fort": 4,
        "ref": 4,
        "will": 9,
        "features": [
          "Advanced Spell",
          "+1 Power Point"
        ]
      },
      "15": {
        "bab": 11,
        "attackSequence": "+11/+6/+1",
        "dodge": 5,
        "parry": 5,
        "magicAttack": 7,
        "fort": 5,
        "ref": 5,
        "will": 9,
        "features": [
          "Advanced Spell",
          "Bonus Spell"
        ]
      },
      "16": {
        "bab": 12,
        "attackSequence": "+12/+7/+2",
        "dodge": 6,
        "parry": 6,
        "magicAttack": 8,
        "fort": 5,
        "ref": 5,
        "will": 10,
        "features": [
          "Advanced Spell",
          "New Sorcery Style"
        ]
      },
      "17": {
        "bab": 12,
        "attackSequence": "+12/+7/+2",
        "dodge": 6,
        "parry": 6,
        "magicAttack": 8,
        "fort": 5,
        "ref": 5,
        "will": 10,
        "features": [
          "Advanced Spell"
        ]
      },
      "18": {
        "bab": 13,
        "attackSequence": "+13/+8/+3",
        "dodge": 6,
        "parry": 6,
        "magicAttack": 9,
        "fort": 6,
        "ref": 6,
        "will": 11,
        "features": [
          "Advanced Spell",
          "+1 Power Point"
        ]
      },
      "19": {
        "bab": 14,
        "attackSequence": "+14/+9/+4",
        "dodge": 7,
        "parry": 7,
        "magicAttack": 9,
        "fort": 6,
        "ref": 6,
        "will": 11,
        "features": [
          "Advanced Spell",
          "Bonus Spell"
        ]
      },
      "20": {
        "bab": 15,
        "attackSequence": "+15/+10/+5",
        "dodge": 7,
        "parry": 7,
        "magicAttack": 10,
        "fort": 6,
        "ref": 6,
        "will": 12,
        "features": [
          "Advanced Spell",
          "New Sorcery Style",
          "Increased Maximum PP (quintuple)"
        ]
      }
    }
  },
  "soldier": {
    "hitDie": 10,
    "skillPointsPerLevel": 4,
    "classType": "Base Class",
    "source": "CR p. 64",
    "requirements": "",
    "proficiencies": "",
    "classSkillsText": "Challenge (Cha), Climb (Str), Craft (any mundane) (Int), Craft (body paint) (Int), Craft (mask) (Int), Craft (talking drum) (Int), Intimidate (Cha), Jump (Str), Knowledge (geography) (Int), Knowledge (local) (Int), Knowledge (rumours) (Int), Knowledge (warfare) (Int),Profession (Wis),Ride (Dex), Search (Int), Sharpen (Wis), Tactics (Int).",
    "levels": {
      "1": {
        "bab": 1,
        "attackSequence": "+1",
        "dodge": 0,
        "parry": 0,
        "magicAttack": 0,
        "fort": 2,
        "ref": 0,
        "will": 0,
        "features": [
          "Bonus Feat"
        ]
      },
      "2": {
        "bab": 2,
        "attackSequence": "+2",
        "dodge": 1,
        "parry": 1,
        "magicAttack": 0,
        "fort": 3,
        "ref": 0,
        "will": 0,
        "features": [
          "Bonus Feat"
        ]
      },
      "3": {
        "bab": 3,
        "attackSequence": "+3",
        "dodge": 1,
        "parry": 2,
        "magicAttack": 0,
        "fort": 3,
        "ref": 1,
        "will": 1,
        "features": [
          "Formation Combat"
        ]
      },
      "4": {
        "bab": 4,
        "attackSequence": "+4",
        "dodge": 2,
        "parry": 3,
        "magicAttack": 1,
        "fort": 4,
        "ref": 1,
        "will": 1,
        "features": [
          "Bonus Feat"
        ]
      },
      "5": {
        "bab": 5,
        "attackSequence": "+5",
        "dodge": 2,
        "parry": 3,
        "magicAttack": 1,
        "fort": 4,
        "ref": 1,
        "will": 1,
        "features": [
          "Officer"
        ]
      },
      "6": {
        "bab": 6,
        "attackSequence": "+6/+1",
        "dodge": 3,
        "parry": 4,
        "magicAttack": 1,
        "fort": 5,
        "ref": 2,
        "will": 2,
        "features": [
          "Bonus Feat"
        ]
      },
      "7": {
        "bab": 7,
        "attackSequence": "+7/+2",
        "dodge": 3,
        "parry": 5,
        "magicAttack": 1,
        "fort": 5,
        "ref": 2,
        "will": 2,
        "features": [
          "Formation Combat"
        ]
      },
      "8": {
        "bab": 8,
        "attackSequence": "+8/+3",
        "dodge": 4,
        "parry": 6,
        "magicAttack": 2,
        "fort": 6,
        "ref": 2,
        "will": 2,
        "features": [
          "Bonus Feat"
        ]
      },
      "9": {
        "bab": 9,
        "attackSequence": "+9/+4",
        "dodge": 4,
        "parry": 6,
        "magicAttack": 2,
        "fort": 6,
        "ref": 3,
        "will": 3,
        "features": [
          "Officer +1"
        ]
      },
      "10": {
        "bab": 10,
        "attackSequence": "+10/+5",
        "dodge": 5,
        "parry": 7,
        "magicAttack": 2,
        "fort": 7,
        "ref": 3,
        "will": 3,
        "features": [
          "Bonus Feat"
        ]
      },
      "11": {
        "bab": 11,
        "attackSequence": "+11/+6/+1",
        "dodge": 5,
        "parry": 8,
        "magicAttack": 2,
        "fort": 7,
        "ref": 3,
        "will": 3,
        "features": [
          "Formation Combat"
        ]
      },
      "12": {
        "bab": 12,
        "attackSequence": "+12/+7/+2",
        "dodge": 6,
        "parry": 9,
        "magicAttack": 3,
        "fort": 8,
        "ref": 4,
        "will": 4,
        "features": [
          "Bonus Feat"
        ]
      },
      "13": {
        "bab": 13,
        "attackSequence": "+13/+8/+3",
        "dodge": 6,
        "parry": 9,
        "magicAttack": 3,
        "fort": 8,
        "ref": 4,
        "will": 4,
        "features": [
          "Officer +2"
        ]
      },
      "14": {
        "bab": 14,
        "attackSequence": "+14/+9/+4",
        "dodge": 7,
        "parry": 10,
        "magicAttack": 3,
        "fort": 9,
        "ref": 4,
        "will": 4,
        "features": [
          "Bonus Feat"
        ]
      },
      "15": {
        "bab": 15,
        "attackSequence": "+15/+10/+5",
        "dodge": 7,
        "parry": 11,
        "magicAttack": 3,
        "fort": 9,
        "ref": 5,
        "will": 5,
        "features": [
          "Formation Combat"
        ]
      },
      "16": {
        "bab": 16,
        "attackSequence": "+16/+11/+6/+1",
        "dodge": 8,
        "parry": 12,
        "magicAttack": 4,
        "fort": 10,
        "ref": 5,
        "will": 5,
        "features": [
          "Bonus Feat"
        ]
      },
      "17": {
        "bab": 17,
        "attackSequence": "+17/+12/+7/+2",
        "dodge": 8,
        "parry": 12,
        "magicAttack": 4,
        "fort": 10,
        "ref": 5,
        "will": 5,
        "features": [
          "Officer +3"
        ]
      },
      "18": {
        "bab": 18,
        "attackSequence": "+18/+13/+8/+3",
        "dodge": 9,
        "parry": 13,
        "magicAttack": 4,
        "fort": 11,
        "ref": 6,
        "will": 6,
        "features": [
          "Bonus Feat"
        ]
      },
      "19": {
        "bab": 19,
        "attackSequence": "+19/+14/+9/+4",
        "dodge": 9,
        "parry": 14,
        "magicAttack": 4,
        "fort": 11,
        "ref": 6,
        "will": 6,
        "features": [
          "Formation Combat"
        ]
      },
      "20": {
        "bab": 20,
        "attackSequence": "+20/+15/+10/+5",
        "dodge": 10,
        "parry": 15,
        "magicAttack": 5,
        "fort": 12,
        "ref": 6,
        "will": 6,
        "features": [
          "Bonus Feat"
        ]
      }
    }
  },
  "temptress": {
    "hitDie": 8,
    "skillPointsPerLevel": 8,
    "classType": "Base Class",
    "source": "CR p. 67",
    "requirements": "",
    "proficiencies": "",
    "classSkillsText": "Appraise (Int), Bluff (Cha), Craft (alchemy) (Int), Craft (any mundane) (Int), Craft (body paint) (Int), Craft (herbalism) (Int), Craft (mask) (Int), Craft (talking drum) (Int), Diplomacy (Cha), Disguise (Cha), Escape Artist (Dex), Forgery (Int), Gather Information (Cha), Heal (Wis), Hide (Dex), Intimidate (Cha), Knowledge (local) (Int), Knowledge (nobility) (Int), Knowledge (rumours) (Int), Listen (Wis), Move Silently (Dex), Perform (act) (Cha), Perform (chastity) (Cha), Perform (comedy) (Cha), Perform (dance) (Cha), Perform (oratory) (Cha), Perform (percussion instruments) (Cha), Perform (rhetoric) (Cha), Perform (ritual) (Cha), Perform (sing) (Cha), Perform (string instruments) (Cha), Perform (talking drum) (Cha), Perform (virginity) (Cha), Perform (wind instruments) (Cha), Profession (Wis),Search (Int), Sense Motive (Wis), Sleight of Hand (Dex), Spot (Wis), Swim (Str), Tumble (Dex), Use Rope (Dex).",
    "levels": {
      "1": {
        "bab": 0,
        "attackSequence": "",
        "dodge": 0,
        "parry": 0,
        "magicAttack": 0,
        "fort": 0,
        "ref": 2,
        "will": 2,
        "features": [
          "Comeliness",
          "Savoir-Faire"
        ]
      },
      "2": {
        "bab": 1,
        "attackSequence": "+1",
        "dodge": 1,
        "parry": 0,
        "magicAttack": 0,
        "fort": 0,
        "ref": 3,
        "will": 3,
        "features": [
          "Seductive Art +1",
          "Compelling Performance 1/day"
        ]
      },
      "3": {
        "bab": 2,
        "attackSequence": "+2",
        "dodge": 1,
        "parry": 1,
        "magicAttack": 0,
        "fort": 1,
        "ref": 3,
        "will": 3,
        "features": [
          "Secret Art"
        ]
      },
      "4": {
        "bab": 3,
        "attackSequence": "+3",
        "dodge": 2,
        "parry": 1,
        "magicAttack": 1,
        "fort": 1,
        "ref": 4,
        "will": 4,
        "features": [
          "Seductive Savant"
        ]
      },
      "5": {
        "bab": 3,
        "attackSequence": "+3",
        "dodge": 2,
        "parry": 1,
        "magicAttack": 1,
        "fort": 1,
        "ref": 4,
        "will": 4,
        "features": [
          "Binding Contract"
        ]
      },
      "6": {
        "bab": 4,
        "attackSequence": "+4",
        "dodge": 3,
        "parry": 2,
        "magicAttack": 1,
        "fort": 2,
        "ref": 5,
        "will": 5,
        "features": [
          "Seductive Art +2",
          "Compelling Performance 2/day"
        ]
      },
      "7": {
        "bab": 5,
        "attackSequence": "+5",
        "dodge": 3,
        "parry": 2,
        "magicAttack": 1,
        "fort": 2,
        "ref": 5,
        "will": 5,
        "features": [
          "Improved Secret Art",
          "Admirers"
        ]
      },
      "8": {
        "bab": 6,
        "attackSequence": "+6/+1",
        "dodge": 4,
        "parry": 3,
        "magicAttack": 2,
        "fort": 2,
        "ref": 6,
        "will": 6,
        "features": [
          "Inspire"
        ]
      },
      "9": {
        "bab": 6,
        "attackSequence": "+6/+1",
        "dodge": 4,
        "parry": 3,
        "magicAttack": 2,
        "fort": 3,
        "ref": 6,
        "will": 6,
        "features": [
          "Outrageous Flattery"
        ]
      },
      "10": {
        "bab": 7,
        "attackSequence": "+7/+2",
        "dodge": 5,
        "parry": 3,
        "magicAttack": 2,
        "fort": 3,
        "ref": 7,
        "will": 7,
        "features": [
          "Seductive Art +3",
          "Compelling Performance 3/day"
        ]
      },
      "11": {
        "bab": 8,
        "attackSequence": "+8/+3",
        "dodge": 5,
        "parry": 4,
        "magicAttack": 2,
        "fort": 3,
        "ref": 7,
        "will": 7,
        "features": [
          "Advanced Secret Art",
          "Exquisite"
        ]
      },
      "12": {
        "bab": 9,
        "attackSequence": "+9/+4",
        "dodge": 6,
        "parry": 4,
        "magicAttack": 3,
        "fort": 4,
        "ref": 8,
        "will": 8,
        "features": []
      },
      "13": {
        "bab": 9,
        "attackSequence": "+9/+4",
        "dodge": 6,
        "parry": 4,
        "magicAttack": 3,
        "fort": 4,
        "ref": 8,
        "will": 8,
        "features": [
          "Use Weakness as Strength"
        ]
      },
      "14": {
        "bab": 10,
        "attackSequence": "+10/+5",
        "dodge": 7,
        "parry": 5,
        "magicAttack": 3,
        "fort": 4,
        "ref": 9,
        "will": 9,
        "features": [
          "Seductive Art +4",
          "Compelling Performance 4/day"
        ]
      },
      "15": {
        "bab": 11,
        "attackSequence": "+11/+6/+1",
        "dodge": 7,
        "parry": 5,
        "magicAttack": 3,
        "fort": 5,
        "ref": 9,
        "will": 9,
        "features": []
      },
      "16": {
        "bab": 12,
        "attackSequence": "+12/+7/+2",
        "dodge": 8,
        "parry": 6,
        "magicAttack": 4,
        "fort": 5,
        "ref": 10,
        "will": 10,
        "features": [
          "Veiled In Darkness"
        ]
      },
      "17": {
        "bab": 12,
        "attackSequence": "+12/+7/+2",
        "dodge": 8,
        "parry": 6,
        "magicAttack": 4,
        "fort": 5,
        "ref": 10,
        "will": 10,
        "features": [
          "Perfected Secret Art"
        ]
      },
      "18": {
        "bab": 13,
        "attackSequence": "+13/+8/+3",
        "dodge": 9,
        "parry": 6,
        "magicAttack": 4,
        "fort": 6,
        "ref": 11,
        "will": 11,
        "features": [
          "Seductive Art +5"
        ]
      },
      "19": {
        "bab": 14,
        "attackSequence": "+14/+9/+4",
        "dodge": 9,
        "parry": 7,
        "magicAttack": 4,
        "fort": 6,
        "ref": 11,
        "will": 11,
        "features": [
          "Compelling Performance 5/day"
        ]
      },
      "20": {
        "bab": 15,
        "attackSequence": "+15/+10/+5",
        "dodge": 10,
        "parry": 7,
        "magicAttack": 5,
        "fort": 6,
        "ref": 12,
        "will": 12,
        "features": [
          "Glorious"
        ]
      }
    }
  },
  "thief": {
    "hitDie": 8,
    "skillPointsPerLevel": 8,
    "classType": "Base Class",
    "source": "CR p. 67",
    "requirements": "",
    "proficiencies": "",
    "classSkillsText": "Appraise (Int), Balance (Dex), Bluff (Cha), Climb (Str), Craft (any mundane) (Int),Decipher Script (Int), Diplomacy (Cha), Disable Device (Int), Disguise (Cha), Escape Artist (Dex), Forgery (Int), Gather Information (Cha), Hide (Dex), Intimidate (Cha), Jump (Str), Knowledge (arcana) (Int), Knowledge (local) (Int), Knowledge (nobility) (Int), Knowledge (rumours) (Int), Listen (Wis), Move Silently (Dex), Open Lock (Dex), Profession (Wis), Profession (mummifier) (Wis), Profession (scribe) (Wis), Search (Int), Sense Motive (Wis), Sharpen (Wis), Sleight of Hand (Dex), Spot (Wis), Tumble (Dex), Use Rope (Dex).",
    "levels": {
      "1": {
        "bab": 0,
        "attackSequence": "",
        "dodge": 0,
        "parry": 0,
        "magicAttack": 0,
        "fort": 0,
        "ref": 2,
        "will": 0,
        "features": [
          "Sneak Attack Style",
          "Sneak Attack +1d6/+1d8",
          "Trap Disarming"
        ]
      },
      "2": {
        "bab": 1,
        "attackSequence": "+1",
        "dodge": 1,
        "parry": 1,
        "magicAttack": 0,
        "fort": 0,
        "ref": 3,
        "will": 0,
        "features": [
          "Eyes of the Cat"
        ]
      },
      "3": {
        "bab": 2,
        "attackSequence": "+2",
        "dodge": 1,
        "parry": 1,
        "magicAttack": 0,
        "fort": 1,
        "ref": 3,
        "will": 1,
        "features": [
          "Sneak Attack +2d6/+2d8",
          "Trap Sense +1"
        ]
      },
      "4": {
        "bab": 3,
        "attackSequence": "+3",
        "dodge": 2,
        "parry": 2,
        "magicAttack": 1,
        "fort": 1,
        "ref": 4,
        "will": 1,
        "features": [
          "Sneak Attack Style",
          "Light-Footed"
        ]
      },
      "5": {
        "bab": 3,
        "attackSequence": "+3",
        "dodge": 2,
        "parry": 2,
        "magicAttack": 1,
        "fort": 1,
        "ref": 4,
        "will": 1,
        "features": [
          "Sneak Attack +3d6/+3d8"
        ]
      },
      "6": {
        "bab": 4,
        "attackSequence": "+4",
        "dodge": 3,
        "parry": 3,
        "magicAttack": 1,
        "fort": 2,
        "ref": 5,
        "will": 2,
        "features": [
          "Trap Sense +2",
          "Special Ability"
        ]
      },
      "7": {
        "bab": 5,
        "attackSequence": "+5",
        "dodge": 3,
        "parry": 3,
        "magicAttack": 1,
        "fort": 2,
        "ref": 5,
        "will": 2,
        "features": [
          "Sneak Attack +4d6/+4d8"
        ]
      },
      "8": {
        "bab": 6,
        "attackSequence": "+6/+1",
        "dodge": 4,
        "parry": 4,
        "magicAttack": 2,
        "fort": 2,
        "ref": 6,
        "will": 2,
        "features": [
          "Sneak Attack Style",
          "Poison Use"
        ]
      },
      "9": {
        "bab": 6,
        "attackSequence": "+6/+1",
        "dodge": 4,
        "parry": 4,
        "magicAttack": 2,
        "fort": 3,
        "ref": 6,
        "will": 3,
        "features": [
          "Sneak Attack +5d6/+5d8",
          "Trap Sense +3"
        ]
      },
      "10": {
        "bab": 7,
        "attackSequence": "+7/+2",
        "dodge": 5,
        "parry": 5,
        "magicAttack": 2,
        "fort": 3,
        "ref": 7,
        "will": 3,
        "features": [
          "Special Ability"
        ]
      },
      "11": {
        "bab": 8,
        "attackSequence": "+8/+3",
        "dodge": 5,
        "parry": 5,
        "magicAttack": 2,
        "fort": 3,
        "ref": 7,
        "will": 3,
        "features": [
          "Sneak Attack +6d6/+6d8"
        ]
      },
      "12": {
        "bab": 9,
        "attackSequence": "+9/+4",
        "dodge": 6,
        "parry": 6,
        "magicAttack": 3,
        "fort": 4,
        "ref": 8,
        "will": 4,
        "features": [
          "Sneak Attack Style",
          "Trap Sense +4"
        ]
      },
      "13": {
        "bab": 9,
        "attackSequence": "+9/+4",
        "dodge": 6,
        "parry": 6,
        "magicAttack": 3,
        "fort": 4,
        "ref": 8,
        "will": 4,
        "features": [
          "Sneak Attack +7d6/+7d8"
        ]
      },
      "14": {
        "bab": 10,
        "attackSequence": "+10/+5",
        "dodge": 7,
        "parry": 7,
        "magicAttack": 3,
        "fort": 4,
        "ref": 9,
        "will": 4,
        "features": [
          "Special Ability"
        ]
      },
      "15": {
        "bab": 11,
        "attackSequence": "+11/+6/+1",
        "dodge": 7,
        "parry": 7,
        "magicAttack": 3,
        "fort": 5,
        "ref": 9,
        "will": 5,
        "features": [
          "Sneak Attack +8d6/+8d8",
          "Trap Sense +5"
        ]
      },
      "16": {
        "bab": 12,
        "attackSequence": "+12/+7/+2",
        "dodge": 8,
        "parry": 8,
        "magicAttack": 4,
        "fort": 5,
        "ref": 10,
        "will": 5,
        "features": [
          "Sneak Attack Style"
        ]
      },
      "17": {
        "bab": 12,
        "attackSequence": "+12/+7/+2",
        "dodge": 8,
        "parry": 8,
        "magicAttack": 4,
        "fort": 5,
        "ref": 10,
        "will": 5,
        "features": [
          "Sneak Attack +9d6/+9d8"
        ]
      },
      "18": {
        "bab": 13,
        "attackSequence": "+13/+8/+3",
        "dodge": 9,
        "parry": 9,
        "magicAttack": 4,
        "fort": 6,
        "ref": 11,
        "will": 6,
        "features": [
          "Trap Sense +6",
          "Special Ability"
        ]
      },
      "19": {
        "bab": 14,
        "attackSequence": "+14/+9/+4",
        "dodge": 9,
        "parry": 9,
        "magicAttack": 4,
        "fort": 6,
        "ref": 11,
        "will": 6,
        "features": [
          "Sneak Attack +10d6/+10d8"
        ]
      },
      "20": {
        "bab": 15,
        "attackSequence": "+15/+10/+5",
        "dodge": 10,
        "parry": 10,
        "magicAttack": 5,
        "fort": 6,
        "ref": 12,
        "will": 6,
        "features": [
          "Sneak Attack Style"
        ]
      }
    }
  },
  "agentOfTheCrown": {
    "hitDie": 10,
    "skillPointsPerLevel": 2,
    "classType": "Prestige Class",
    "source": "MCR p. 9",
    "requirements": "Base Attack Bonus: +4 or better. Feat: Investigator. Skills: Diplomacy 4 ranks, Sense Motive 4 ranks, Spot 6 ranks. Special: Must previously have been deputised as a Patrolman or soldier in the armies of Argos; service under contract or letter of marque as a mercenary can also qualify.",
    "proficiencies": "",
    "classSkillsText": "Appraise (Int), Climb (Str), Diplomacy (Cha), Gather Information (Cha), Intimidate (Cha), Jump (Str), Knowledge (geography) (Int), Knowledge (local) (Int), Knowledge (nobility) (Int), Listen (Wis), Ride (Dex), Search (Int), Sense Motive (Wis), Spot (Wis), Survival (Wis), Use Rope (Dex)",
    "levels": {
      "1": {
        "bab": 1,
        "attackSequence": "+1",
        "dodge": 0,
        "parry": 0,
        "magicAttack": 0,
        "fort": 2,
        "ref": 0,
        "will": 0,
        "features": [
          "Agent of the Crown Ability",
          "Authority"
        ]
      },
      "2": {
        "bab": 2,
        "attackSequence": "+2",
        "dodge": 1,
        "parry": 1,
        "magicAttack": 0,
        "fort": 3,
        "ref": 0,
        "will": 0,
        "features": [
          "Interrogation +2"
        ]
      },
      "3": {
        "bab": 3,
        "attackSequence": "+3",
        "dodge": 1,
        "parry": 2,
        "magicAttack": 0,
        "fort": 3,
        "ref": 1,
        "will": 1,
        "features": [
          "Bonus Feat"
        ]
      },
      "4": {
        "bab": 4,
        "attackSequence": "+4",
        "dodge": 2,
        "parry": 3,
        "magicAttack": 1,
        "fort": 4,
        "ref": 1,
        "will": 1,
        "features": [
          "Agent of the Crown Ability"
        ]
      },
      "5": {
        "bab": 5,
        "attackSequence": "+5",
        "dodge": 2,
        "parry": 3,
        "magicAttack": 1,
        "fort": 4,
        "ref": 1,
        "will": 1,
        "features": [
          "Interrogation +4"
        ]
      },
      "6": {
        "bab": 6,
        "attackSequence": "+6/+1",
        "dodge": 3,
        "parry": 4,
        "magicAttack": 1,
        "fort": 5,
        "ref": 2,
        "will": 2,
        "features": [
          "Bonus Feat"
        ]
      },
      "7": {
        "bab": 6,
        "attackSequence": "+6/+1",
        "dodge": 3,
        "parry": 5,
        "magicAttack": 1,
        "fort": 5,
        "ref": 2,
        "will": 2,
        "features": [
          "Agent of the Crown Ability"
        ]
      },
      "8": {
        "bab": 8,
        "attackSequence": "+8/+3",
        "dodge": 4,
        "parry": 6,
        "magicAttack": 2,
        "fort": 6,
        "ref": 2,
        "will": 2,
        "features": [
          "Interrogation +6"
        ]
      },
      "9": {
        "bab": 9,
        "attackSequence": "+9/+4",
        "dodge": 4,
        "parry": 6,
        "magicAttack": 2,
        "fort": 6,
        "ref": 3,
        "will": 3,
        "features": [
          "Bonus Feat"
        ]
      },
      "10": {
        "bab": 10,
        "attackSequence": "+10/+5",
        "dodge": 5,
        "parry": 7,
        "magicAttack": 2,
        "fort": 7,
        "ref": 3,
        "will": 3,
        "features": [
          "Agent of the Crown Ability"
        ]
      }
    }
  },
  "axeman": {
    "hitDie": 12,
    "skillPointsPerLevel": 3,
    "classType": "Prestige Class",
    "source": "WC p. 58",
    "requirements": "Base Attack Bonus: +4 or higher; Feats: Power Attack, Weapon Focus (any axe-type weapon); Skills: Intimidate 4 ranks",
    "proficiencies": "",
    "classSkillsText": "Balance (Dex), Bluff (Cha), Climb (Str), Craft (any mundane) (Int), Handle Animal (Cha), Intimidate (Cha), Jump (Str), Listen (Wis), Perform (Cha), Profession (any) (Wis), Ride (Dex), Search (Int), Sense Motive (Wis), Spot (Wis), Survival (Wis), Tumble (Dex), Use Rope (Dex).",
    "levels": {
      "1": {
        "bab": 1,
        "attackSequence": "+1",
        "dodge": 0,
        "parry": 1,
        "magicAttack": 0,
        "fort": 1,
        "ref": 2,
        "will": 0,
        "features": [
          "Axe Mastery (+0/+1)"
        ]
      },
      "2": {
        "bab": 2,
        "attackSequence": "+2",
        "dodge": 0,
        "parry": 1,
        "magicAttack": 0,
        "fort": 2,
        "ref": 2,
        "will": 0,
        "features": [
          "Bonus Feat",
          "Low Grip"
        ]
      },
      "3": {
        "bab": 3,
        "attackSequence": "+3",
        "dodge": 1,
        "parry": 2,
        "magicAttack": 0,
        "fort": 3,
        "ref": 3,
        "will": 1,
        "features": [
          "Axe Mastery (+1/+1)",
          "Power Hurler"
        ]
      },
      "4": {
        "bab": 4,
        "attackSequence": "+4",
        "dodge": 1,
        "parry": 3,
        "magicAttack": 1,
        "fort": 3,
        "ref": 3,
        "will": 1,
        "features": [
          "Butcher's Cleave"
        ]
      },
      "5": {
        "bab": 5,
        "attackSequence": "+5",
        "dodge": 2,
        "parry": 3,
        "magicAttack": 1,
        "fort": 4,
        "ref": 4,
        "will": 2,
        "features": [
          "Axe Mastery (+1/+2)",
          "Bonus Feat"
        ]
      },
      "6": {
        "bab": 6,
        "attackSequence": "+6/+1",
        "dodge": 2,
        "parry": 4,
        "magicAttack": 1,
        "fort": 5,
        "ref": 4,
        "will": 2,
        "features": [
          "To the Bone",
          "High Grip"
        ]
      },
      "7": {
        "bab": 7,
        "attackSequence": "+7/+2",
        "dodge": 3,
        "parry": 5,
        "magicAttack": 1,
        "fort": 6,
        "ref": 5,
        "will": 3,
        "features": [
          "Axe Mastery (+2/+2)",
          "Disarming Stroke"
        ]
      },
      "8": {
        "bab": 8,
        "attackSequence": "+8/+3",
        "dodge": 3,
        "parry": 5,
        "magicAttack": 2,
        "fort": 6,
        "ref": 5,
        "will": 3,
        "features": [
          "Bonus Feat",
          "Brutal Force"
        ]
      },
      "9": {
        "bab": 9,
        "attackSequence": "+9/+4",
        "dodge": 4,
        "parry": 6,
        "magicAttack": 2,
        "fort": 7,
        "ref": 6,
        "will": 4,
        "features": [
          "Sundering Stroke"
        ]
      },
      "10": {
        "bab": 10,
        "attackSequence": "+10/+5",
        "dodge": 4,
        "parry": 7,
        "magicAttack": 2,
        "fort": 8,
        "ref": 6,
        "will": 4,
        "features": [
          "Unstoppable Stroke"
        ]
      }
    }
  },
  "dancingSavage": {
    "hitDie": 10,
    "skillPointsPerLevel": 4,
    "classType": "Prestige Class",
    "source": "ATR p. 144",
    "requirements": "Race: Pict; Base Attack Bonus: +6; Skills: Perform (Dance) 8 ranks; Feats: Mobility, Improved Initiative, Combat Expertise, Improved Feint",
    "proficiencies": "",
    "classSkillsText": "Climb (Str), Craft (herbalism) (Int), Craft (any mundane) (Int), Craft (body paint) (Int), Craft (talking drum) (Int), Handle Animal (Cha), Hide (Dex), Jump (Str), Knowledge (geography), Knowledge (local), Knowledge (nature) (Int), Listen (Wis), Move Silently (Dex), Profession (Wis), Search (Int), Speak Language (none), Spot (Wis), Swim (Str), Survival (Wis), Use Rope (Dex).",
    "levels": {
      "1": {
        "bab": 1,
        "attackSequence": "+1",
        "dodge": 0,
        "parry": 0,
        "magicAttack": 0,
        "fort": 1,
        "ref": 1,
        "will": 0,
        "features": [
          "Improved Uncanny Dodge",
          "Sneak Attack +1d6"
        ]
      },
      "2": {
        "bab": 2,
        "attackSequence": "+2",
        "dodge": 1,
        "parry": 0,
        "magicAttack": 0,
        "fort": 2,
        "ref": 2,
        "will": 0,
        "features": [
          "Whirlwind Attack"
        ]
      },
      "3": {
        "bab": 3,
        "attackSequence": "+3",
        "dodge": 2,
        "parry": 1,
        "magicAttack": 0,
        "fort": 2,
        "ref": 2,
        "will": 1,
        "features": [
          "Improved Mobility"
        ]
      },
      "4": {
        "bab": 4,
        "attackSequence": "+4",
        "dodge": 3,
        "parry": 1,
        "magicAttack": 1,
        "fort": 3,
        "ref": 3,
        "will": 1,
        "features": [
          "Sneak Attack +2d6"
        ]
      },
      "5": {
        "bab": 5,
        "attackSequence": "+5",
        "dodge": 3,
        "parry": 1,
        "magicAttack": 1,
        "fort": 3,
        "ref": 3,
        "will": 1,
        "features": []
      },
      "6": {
        "bab": 6,
        "attackSequence": "+6/+1",
        "dodge": 4,
        "parry": 2,
        "magicAttack": 1,
        "fort": 4,
        "ref": 4,
        "will": 2,
        "features": [
          "Greater Uncanny Dodge"
        ]
      },
      "7": {
        "bab": 7,
        "attackSequence": "+7/+2",
        "dodge": 5,
        "parry": 2,
        "magicAttack": 1,
        "fort": 4,
        "ref": 4,
        "will": 2,
        "features": [
          "Sneak Attack +3d6",
          "Greater Feint"
        ]
      },
      "8": {
        "bab": 8,
        "attackSequence": "+8/+3",
        "dodge": 6,
        "parry": 3,
        "magicAttack": 2,
        "fort": 5,
        "ref": 5,
        "will": 2,
        "features": [
          "Greater Mobility"
        ]
      },
      "9": {
        "bab": 9,
        "attackSequence": "+9/+4",
        "dodge": 6,
        "parry": 3,
        "magicAttack": 2,
        "fort": 5,
        "ref": 5,
        "will": 3,
        "features": [
          "Dance of Death"
        ]
      },
      "10": {
        "bab": 10,
        "attackSequence": "+10/+5",
        "dodge": 7,
        "parry": 3,
        "magicAttack": 2,
        "fort": 6,
        "ref": 6,
        "will": 3,
        "features": [
          "Sneak Attack +4d6"
        ]
      }
    }
  },
  "drummerInTheDark": {
    "hitDie": 8,
    "skillPointsPerLevel": 4,
    "classType": "Prestige Class",
    "source": "ATR p. 146",
    "requirements": "Race: Pict; Skills: Perform (Talking Drum) 8 ranks, Craft (Talking Drum) 6 ranks, Knowledge (nature) 4 ranks; Feats: Drum Focus and at least one other Drum feat.",
    "proficiencies": "",
    "classSkillsText": "Bluff (Cha), Climb (Str), Craft (any mundane) (Int), Craft (body paint) (Int), Craft (talking drum) (Int), Diplomacy (Cha), Gather Information (Cha), Hide (Dex), Intimidate (Cha), Jump (Str), Knowledge (nature) (Int), Move Silently (Dex), Perform (Cha), Search (Int), Spot (Wis), Survival (Wis), Swim (Str), Tumble (Dex), Use Rope (Dex).",
    "levels": {
      "1": {
        "bab": 0,
        "attackSequence": "",
        "dodge": 0,
        "parry": 0,
        "magicAttack": 0,
        "fort": 0,
        "ref": 2,
        "will": 2,
        "features": [
          "Carried with the Wind"
        ]
      },
      "2": {
        "bab": 1,
        "attackSequence": "+1",
        "dodge": 1,
        "parry": 0,
        "magicAttack": 0,
        "fort": 0,
        "ref": 3,
        "will": 3,
        "features": [
          "Drum Bonus Feat"
        ]
      },
      "3": {
        "bab": 2,
        "attackSequence": "+2",
        "dodge": 2,
        "parry": 1,
        "magicAttack": 0,
        "fort": 1,
        "ref": 3,
        "will": 3,
        "features": [
          "Drum Mastery (not flat-footed)"
        ]
      },
      "4": {
        "bab": 3,
        "attackSequence": "+3",
        "dodge": 3,
        "parry": 1,
        "magicAttack": 1,
        "fort": 1,
        "ref": 4,
        "will": 4,
        "features": [
          "Counter Drumming"
        ]
      },
      "5": {
        "bab": 3,
        "attackSequence": "+3",
        "dodge": 3,
        "parry": 1,
        "magicAttack": 1,
        "fort": 1,
        "ref": 4,
        "will": 4,
        "features": [
          "Drum Mastery (movement)"
        ]
      },
      "6": {
        "bab": 4,
        "attackSequence": "+4",
        "dodge": 4,
        "parry": 2,
        "magicAttack": 1,
        "fort": 2,
        "ref": 5,
        "will": 5,
        "features": [
          "Drum Bonus Feat"
        ]
      },
      "7": {
        "bab": 5,
        "attackSequence": "+5",
        "dodge": 5,
        "parry": 2,
        "magicAttack": 1,
        "fort": 2,
        "ref": 5,
        "will": 5,
        "features": [
          "Drum Mastery (alert)"
        ]
      },
      "8": {
        "bab": 6,
        "attackSequence": "+6/+1",
        "dodge": 6,
        "parry": 3,
        "magicAttack": 2,
        "fort": 2,
        "ref": 6,
        "will": 6,
        "features": [
          "Echoes in the Forests"
        ]
      },
      "9": {
        "bab": 6,
        "attackSequence": "+6/+1",
        "dodge": 6,
        "parry": 3,
        "magicAttack": 2,
        "fort": 3,
        "ref": 6,
        "will": 6,
        "features": [
          "Drum Mastery (take 10)"
        ]
      },
      "10": {
        "bab": 7,
        "attackSequence": "+7/+2",
        "dodge": 7,
        "parry": 3,
        "magicAttack": 2,
        "fort": 3,
        "ref": 7,
        "will": 7,
        "features": [
          "Drum Master",
          "Drum Bonus Feat"
        ]
      }
    }
  },
  "duellist": {
    "hitDie": 8,
    "skillPointsPerLevel": 6,
    "classType": "Prestige Class",
    "source": "WC p. 61",
    "requirements": "Base Attack Bonus: +6 or higher; Feats: Combat Reflexes, Parry; Skills: Bluff 6 ranks, Sense Motive 6 ranks.",
    "proficiencies": "",
    "classSkillsText": "Balance (Dex), Bluff (Cha), Challenge (Cha), Climb (Str), Craft (any mundane) (Int), Diplomacy (Cha), Gather Information (Cha), Intimidate (Cha), Jump (Str), Listen (Wis), Perform (Cha), Profession (any) (Wis), Sense Motive (Wis), Spot (Wis), Tumble (Dex).",
    "levels": {
      "1": {
        "bab": 1,
        "attackSequence": "+1",
        "dodge": 1,
        "parry": 1,
        "magicAttack": 0,
        "fort": 0,
        "ref": 2,
        "will": 1,
        "features": [
          "One-on-One (+1)"
        ]
      },
      "2": {
        "bab": 2,
        "attackSequence": "+2",
        "dodge": 1,
        "parry": 2,
        "magicAttack": 0,
        "fort": 1,
        "ref": 3,
        "will": 1,
        "features": [
          "Bonus Feat",
          "Lunge"
        ]
      },
      "3": {
        "bab": 2,
        "attackSequence": "+2",
        "dodge": 1,
        "parry": 3,
        "magicAttack": 1,
        "fort": 1,
        "ref": 3,
        "will": 2,
        "features": [
          "Improved Critical",
          "Opportunist (+1d6)"
        ]
      },
      "4": {
        "bab": 3,
        "attackSequence": "+3",
        "dodge": 2,
        "parry": 3,
        "magicAttack": 1,
        "fort": 2,
        "ref": 4,
        "will": 2,
        "features": [
          "Bonus Feat",
          "Misdirect Charge"
        ]
      },
      "5": {
        "bab": 4,
        "attackSequence": "+4",
        "dodge": 2,
        "parry": 4,
        "magicAttack": 1,
        "fort": 2,
        "ref": 5,
        "will": 3,
        "features": [
          "Counterstroke",
          "One-on-One (+3)"
        ]
      },
      "6": {
        "bab": 4,
        "attackSequence": "+4",
        "dodge": 3,
        "parry": 5,
        "magicAttack": 2,
        "fort": 3,
        "ref": 5,
        "will": 3,
        "features": [
          "Bonus Feat",
          "Off-Handed"
        ]
      },
      "7": {
        "bab": 5,
        "attackSequence": "+5",
        "dodge": 3,
        "parry": 6,
        "magicAttack": 2,
        "fort": 3,
        "ref": 6,
        "will": 4,
        "features": [
          "Confidence",
          "Opportunist (+2d6)"
        ]
      },
      "8": {
        "bab": 6,
        "attackSequence": "+6/+1",
        "dodge": 3,
        "parry": 6,
        "magicAttack": 2,
        "fort": 4,
        "ref": 7,
        "will": 4,
        "features": [
          "Bonus Feat",
          "On All Sides"
        ]
      },
      "9": {
        "bab": 6,
        "attackSequence": "+6/+1",
        "dodge": 4,
        "parry": 7,
        "magicAttack": 3,
        "fort": 4,
        "ref": 7,
        "will": 5,
        "features": [
          "One-on-One (+5)"
        ]
      },
      "10": {
        "bab": 7,
        "attackSequence": "+7/+2",
        "dodge": 4,
        "parry": 8,
        "magicAttack": 3,
        "fort": 5,
        "ref": 8,
        "will": 5,
        "features": [
          "Bonus Feat",
          "Two-on-One"
        ]
      }
    }
  },
  "forestRunner": {
    "hitDie": 8,
    "skillPointsPerLevel": 6,
    "classType": "Prestige Class",
    "source": "ATR p. 147",
    "requirements": "Base Attack Bonus: +5; Skills: Move Silently 8 ranks, Hide 8 ranks; Feats: Fleet-Footed, Stealthy, Run.",
    "proficiencies": "",
    "classSkillsText": "Balance (Dex), Climb (Str), Craft (any mundane) (Int), Craft (herbalism) (Int), Escape Artist (Dex), Handle Animal (Cha), Heal (Wis), Hide (Dex), Jump (Str), Knowledge (geography), Knowledge (local), Knowledge (nature) (Int), Listen (Wis), Move Silently (Dex), Profession (Wis), Search (Int), Speak Language (none), Spot (Wis), Swim (Str), Survival (Wis), Tumble (Dex).",
    "levels": {
      "1": {
        "bab": 0,
        "attackSequence": "",
        "dodge": 0,
        "parry": 0,
        "magicAttack": 0,
        "fort": 1,
        "ref": 1,
        "will": 0,
        "features": [
          "Woodland Stride"
        ]
      },
      "2": {
        "bab": 1,
        "attackSequence": "+1",
        "dodge": 1,
        "parry": 0,
        "magicAttack": 0,
        "fort": 2,
        "ref": 2,
        "will": 0,
        "features": [
          "Fleet-Footed"
        ]
      },
      "3": {
        "bab": 2,
        "attackSequence": "+2",
        "dodge": 2,
        "parry": 1,
        "magicAttack": 0,
        "fort": 2,
        "ref": 2,
        "will": 1,
        "features": [
          "Eyes of the Cat"
        ]
      },
      "4": {
        "bab": 3,
        "attackSequence": "+3",
        "dodge": 3,
        "parry": 1,
        "magicAttack": 1,
        "fort": 3,
        "ref": 3,
        "will": 1,
        "features": [
          "Swift Tracker (full speed)"
        ]
      },
      "5": {
        "bab": 3,
        "attackSequence": "+3",
        "dodge": 3,
        "parry": 1,
        "magicAttack": 1,
        "fort": 3,
        "ref": 3,
        "will": 1,
        "features": [
          "Mobility"
        ]
      },
      "6": {
        "bab": 4,
        "attackSequence": "+4",
        "dodge": 4,
        "parry": 2,
        "magicAttack": 1,
        "fort": 4,
        "ref": 4,
        "will": 2,
        "features": [
          "Camouflage"
        ]
      },
      "7": {
        "bab": 5,
        "attackSequence": "+5",
        "dodge": 5,
        "parry": 2,
        "magicAttack": 1,
        "fort": 4,
        "ref": 4,
        "will": 2,
        "features": [
          "Fleet-Footed",
          "Melt Away"
        ]
      },
      "8": {
        "bab": 6,
        "attackSequence": "+6/+1",
        "dodge": 6,
        "parry": 3,
        "magicAttack": 2,
        "fort": 5,
        "ref": 5,
        "will": 2,
        "features": [
          "Improved Mobility"
        ]
      },
      "9": {
        "bab": 6,
        "attackSequence": "+6/+1",
        "dodge": 6,
        "parry": 3,
        "magicAttack": 2,
        "fort": 5,
        "ref": 5,
        "will": 3,
        "features": [
          "Hide in Plain Sight"
        ]
      },
      "10": {
        "bab": 7,
        "attackSequence": "+7/+2",
        "dodge": 7,
        "parry": 3,
        "magicAttack": 2,
        "fort": 6,
        "ref": 6,
        "will": 3,
        "features": [
          "Swift Tracker (run)"
        ]
      }
    }
  },
  "gunderlandMercenary": {
    "hitDie": 8,
    "skillPointsPerLevel": 4,
    "classType": "Prestige Class",
    "source": "AFW p. 141",
    "requirements": "Base Attack Bonus: +6; Code of Honour: Mercenary Code of Honour; Feat: Toughness.",
    "proficiencies": "",
    "classSkillsText": "Bluff (Cha), Climb (Str), Craft (Int), Intimidate (Cha), Jump (Str), Knowledge (geography) (Int), Knowledge (local) (Int), Profession (Wis), Ride (Dex), Sense Motive (Wis), Swim (Str).",
    "levels": {
      "1": {
        "bab": 1,
        "attackSequence": "+1",
        "dodge": 0,
        "parry": 0,
        "magicAttack": 0,
        "fort": 2,
        "ref": 2,
        "will": 0,
        "features": [
          "Blood Money 1/day"
        ]
      },
      "2": {
        "bab": 2,
        "attackSequence": "+2",
        "dodge": 1,
        "parry": 1,
        "magicAttack": 0,
        "fort": 3,
        "ref": 3,
        "will": 0,
        "features": [
          "At Home in Armour"
        ]
      },
      "3": {
        "bab": 3,
        "attackSequence": "+3",
        "dodge": 1,
        "parry": 2,
        "magicAttack": 0,
        "fort": 3,
        "ref": 3,
        "will": 1,
        "features": [
          "Patchwork Armour +1"
        ]
      },
      "4": {
        "bab": 4,
        "attackSequence": "+4",
        "dodge": 2,
        "parry": 3,
        "magicAttack": 1,
        "fort": 4,
        "ref": 4,
        "will": 1,
        "features": [
          "Cheap Shot +1d6"
        ]
      },
      "5": {
        "bab": 5,
        "attackSequence": "+5",
        "dodge": 2,
        "parry": 3,
        "magicAttack": 1,
        "fort": 4,
        "ref": 4,
        "will": 1,
        "features": [
          "Blood Money 2/day"
        ]
      },
      "6": {
        "bab": 6,
        "attackSequence": "+6/+1",
        "dodge": 3,
        "parry": 4,
        "magicAttack": 1,
        "fort": 5,
        "ref": 5,
        "will": 2,
        "features": [
          "Patchwork Armour +2"
        ]
      },
      "7": {
        "bab": 7,
        "attackSequence": "+7/+2",
        "dodge": 3,
        "parry": 5,
        "magicAttack": 1,
        "fort": 5,
        "ref": 5,
        "will": 2,
        "features": [
          "Cat Nap"
        ]
      },
      "8": {
        "bab": 8,
        "attackSequence": "+8/+3",
        "dodge": 4,
        "parry": 6,
        "magicAttack": 2,
        "fort": 6,
        "ref": 6,
        "will": 2,
        "features": [
          "Cheap Shot +2d6"
        ]
      },
      "9": {
        "bab": 9,
        "attackSequence": "+9/+4",
        "dodge": 4,
        "parry": 6,
        "magicAttack": 2,
        "fort": 6,
        "ref": 6,
        "will": 3,
        "features": [
          "Patchwork Armour +3"
        ]
      },
      "10": {
        "bab": 10,
        "attackSequence": "+10/+5",
        "dodge": 5,
        "parry": 7,
        "magicAttack": 2,
        "fort": 7,
        "ref": 7,
        "will": 3,
        "features": [
          "Blood Money 3/day",
          "Cheap Shot 2/day"
        ]
      }
    }
  },
  "gunderlandPikeman": {
    "hitDie": 10,
    "skillPointsPerLevel": 2,
    "classType": "Prestige Class",
    "source": "AFW p. 143",
    "requirements": "Race: Gunderman; Feat: Gunderland Pike-and-Shield Fighting; Weapon Proficiency: Must be proficient with the standard pike; Base Attack Bonus: +5.",
    "proficiencies": "",
    "classSkillsText": "Balance (Dex), Climb (Str), Craft (Int), Intimidate (Cha), Jump (Str), Knowledge (geography) (Int), Knowledge (local) (Int), Perform (Cha), Profession (Wis), Ride (Dex), Search (Int), Survival (Wis), Swim (Str).",
    "levels": {
      "1": {
        "bab": 1,
        "attackSequence": "+1",
        "dodge": 0,
        "parry": 0,
        "magicAttack": 0,
        "fort": 2,
        "ref": 0,
        "will": 0,
        "features": [
          "Gunderland Pike",
          "Pike Mastery"
        ]
      },
      "2": {
        "bab": 2,
        "attackSequence": "+2",
        "dodge": 1,
        "parry": 1,
        "magicAttack": 0,
        "fort": 3,
        "ref": 0,
        "will": 0,
        "features": [
          "Close Combat Weapon"
        ]
      },
      "3": {
        "bab": 3,
        "attackSequence": "+3",
        "dodge": 1,
        "parry": 2,
        "magicAttack": 0,
        "fort": 3,
        "ref": 1,
        "will": 1,
        "features": [
          "Pike Bash",
          "Bonus Feat"
        ]
      },
      "4": {
        "bab": 4,
        "attackSequence": "+4",
        "dodge": 2,
        "parry": 3,
        "magicAttack": 1,
        "fort": 4,
        "ref": 1,
        "will": 1,
        "features": [
          "Charge Barricade"
        ]
      },
      "5": {
        "bab": 5,
        "attackSequence": "+5",
        "dodge": 2,
        "parry": 3,
        "magicAttack": 1,
        "fort": 4,
        "ref": 1,
        "will": 1,
        "features": [
          "Pike Mastery"
        ]
      },
      "6": {
        "bab": 6,
        "attackSequence": "+6/+1",
        "dodge": 3,
        "parry": 4,
        "magicAttack": 1,
        "fort": 5,
        "ref": 2,
        "will": 2,
        "features": [
          "Bonus Feat"
        ]
      },
      "7": {
        "bab": 7,
        "attackSequence": "+7/+2",
        "dodge": 3,
        "parry": 5,
        "magicAttack": 1,
        "fort": 5,
        "ref": 2,
        "will": 2,
        "features": [
          "Greater Gunderland Pike-and-Shield Fighting"
        ]
      },
      "8": {
        "bab": 8,
        "attackSequence": "+8/+3",
        "dodge": 4,
        "parry": 6,
        "magicAttack": 2,
        "fort": 6,
        "ref": 2,
        "will": 2,
        "features": [
          "Supreme Bravery"
        ]
      },
      "9": {
        "bab": 9,
        "attackSequence": "+9/+4",
        "dodge": 4,
        "parry": 6,
        "magicAttack": 2,
        "fort": 6,
        "ref": 3,
        "will": 3,
        "features": [
          "Bonus Feat"
        ]
      },
      "10": {
        "bab": 10,
        "attackSequence": "+10/+5",
        "dodge": 5,
        "parry": 7,
        "magicAttack": 2,
        "fort": 7,
        "ref": 3,
        "will": 3,
        "features": [
          "Pike Mastery"
        ]
      }
    }
  },
  "houseAgent": {
    "hitDie": 8,
    "skillPointsPerLevel": 6,
    "classType": "Prestige Class",
    "source": "MCR p. 7",
    "requirements": "Feats: Deceitful or Investigator, and Light-Footed. Skills: Bluff 4 ranks, Diplomacy 4 ranks, Disguise 6 ranks.",
    "proficiencies": "",
    "classSkillsText": "Appraise (Int), Balance (Dex), Bluff (Cha), Climb (Str), Concentration (Con), Craft (any mundane) (Int), Decipher Script (Int), Diplomacy (Cha), Disable Device (Cha), Disguise (Cha), Escape Artist (Dex), Forgery (Int), Gather Information (Cha), Hide (Dex), Intimidate (Cha), Jump (Str), Knowledge (geography) (Int), Knowledge (history) (Int), Knowledge (local) (Int), Knowledge (nobility) (Int), Knowledge (religion) (Int), Listen (Wis), Move Silently (Dex), Open Lock (Dex), Perform (Cha), Profession (Wis), Ride (Dex), Search (Int), Sense Motive (Wis), Sleight of Hand (Dex), Spot (Wis), Survival (Wis), Tumble (Dex), Use Rope (Dex).",
    "levels": {
      "1": {
        "bab": 0,
        "attackSequence": "",
        "dodge": 0,
        "parry": 0,
        "magicAttack": 0,
        "fort": 0,
        "ref": 2,
        "will": 0,
        "features": [
          "Bonus Feat",
          "House Agent Ability"
        ]
      },
      "2": {
        "bab": 1,
        "attackSequence": "+1",
        "dodge": 1,
        "parry": 1,
        "magicAttack": 0,
        "fort": 0,
        "ref": 3,
        "will": 0,
        "features": [
          "Shadowing +2"
        ]
      },
      "3": {
        "bab": 2,
        "attackSequence": "+2",
        "dodge": 1,
        "parry": 1,
        "magicAttack": 0,
        "fort": 1,
        "ref": 3,
        "will": 1,
        "features": [
          "House Agent Ability"
        ]
      },
      "4": {
        "bab": 3,
        "attackSequence": "+3",
        "dodge": 2,
        "parry": 2,
        "magicAttack": 1,
        "fort": 1,
        "ref": 4,
        "will": 1,
        "features": [
          "Alias",
          "Bonus Feat"
        ]
      },
      "5": {
        "bab": 3,
        "attackSequence": "+3",
        "dodge": 2,
        "parry": 2,
        "magicAttack": 1,
        "fort": 1,
        "ref": 4,
        "will": 1,
        "features": [
          "Shadowing +4"
        ]
      },
      "6": {
        "bab": 4,
        "attackSequence": "+4",
        "dodge": 3,
        "parry": 3,
        "magicAttack": 1,
        "fort": 2,
        "ref": 5,
        "will": 2,
        "features": [
          "House Agent Ability"
        ]
      },
      "7": {
        "bab": 5,
        "attackSequence": "+5",
        "dodge": 3,
        "parry": 3,
        "magicAttack": 1,
        "fort": 2,
        "ref": 5,
        "will": 2,
        "features": [
          "Alias",
          "Bonus Feat"
        ]
      },
      "8": {
        "bab": 6,
        "attackSequence": "+6/+1",
        "dodge": 4,
        "parry": 4,
        "magicAttack": 2,
        "fort": 2,
        "ref": 6,
        "will": 2,
        "features": [
          "Shadowing +6"
        ]
      },
      "9": {
        "bab": 6,
        "attackSequence": "+6/+1",
        "dodge": 4,
        "parry": 4,
        "magicAttack": 2,
        "fort": 3,
        "ref": 6,
        "will": 3,
        "features": [
          "House Agent Ability"
        ]
      },
      "10": {
        "bab": 7,
        "attackSequence": "+7/+2",
        "dodge": 5,
        "parry": 5,
        "magicAttack": 2,
        "fort": 3,
        "ref": 7,
        "will": 3,
        "features": [
          "Alias",
          "Bonus Feat"
        ]
      }
    }
  },
  "huntMaster": {
    "hitDie": 8,
    "skillPointsPerLevel": 6,
    "classType": "Prestige Class",
    "source": "ATR p. 148",
    "requirements": "Race: Pict; Base Attack Bonus: +6; Skills: Spot 8 ranks, Knowledge (nature) 4 ranks; Feats: Stealthy, Track, Point Blank Shot, Endurance.",
    "proficiencies": "",
    "classSkillsText": "Climb (Str), Craft (any mundane) (Int), Craft (body paint) (Int), Craft (herbalism) (Int), Craft (talking drum) (Int), Handle Animal (Cha), Hide (Dex), Jump (Str), Knowledge (geography) (Int), Knowledge (local) (Int), Knowledge (nature) (Int), Listen (Wis), Move Silently (Dex), Profession (Wis), Search (Int), Spot (Wis), Swim (Str), Survival (Wis), Use Rope (Dex).",
    "levels": {
      "1": {
        "bab": 1,
        "attackSequence": "+1",
        "dodge": 0,
        "parry": 0,
        "magicAttack": 0,
        "fort": 2,
        "ref": 2,
        "will": 0,
        "features": [
          "Wild Empathy",
          "Poison Use"
        ]
      },
      "2": {
        "bab": 2,
        "attackSequence": "+2",
        "dodge": 1,
        "parry": 0,
        "magicAttack": 0,
        "fort": 3,
        "ref": 3,
        "will": 0,
        "features": [
          "Woodland Stride"
        ]
      },
      "3": {
        "bab": 3,
        "attackSequence": "+3",
        "dodge": 2,
        "parry": 1,
        "magicAttack": 0,
        "fort": 3,
        "ref": 3,
        "will": 1,
        "features": [
          "Swift Tracker (full speed)"
        ]
      },
      "4": {
        "bab": 4,
        "attackSequence": "+4",
        "dodge": 3,
        "parry": 1,
        "magicAttack": 1,
        "fort": 4,
        "ref": 4,
        "will": 1,
        "features": []
      },
      "5": {
        "bab": 5,
        "attackSequence": "+5",
        "dodge": 3,
        "parry": 1,
        "magicAttack": 1,
        "fort": 4,
        "ref": 4,
        "will": 1,
        "features": [
          "Camouflage"
        ]
      },
      "6": {
        "bab": 6,
        "attackSequence": "+6/+1",
        "dodge": 4,
        "parry": 2,
        "magicAttack": 1,
        "fort": 5,
        "ref": 5,
        "will": 2,
        "features": [
          "Improved Precise Shot"
        ]
      },
      "7": {
        "bab": 7,
        "attackSequence": "+7/+2",
        "dodge": 5,
        "parry": 2,
        "magicAttack": 1,
        "fort": 5,
        "ref": 5,
        "will": 2,
        "features": [
          "Passing of the Panther"
        ]
      },
      "8": {
        "bab": 8,
        "attackSequence": "+8/+3",
        "dodge": 6,
        "parry": 3,
        "magicAttack": 2,
        "fort": 6,
        "ref": 6,
        "will": 2,
        "features": [
          "Out of Thin Air"
        ]
      },
      "9": {
        "bab": 9,
        "attackSequence": "+9/+4",
        "dodge": 6,
        "parry": 3,
        "magicAttack": 2,
        "fort": 6,
        "ref": 6,
        "will": 3,
        "features": [
          "Hide in Plain Sight"
        ]
      },
      "10": {
        "bab": 10,
        "attackSequence": "+10/+5",
        "dodge": 7,
        "parry": 3,
        "magicAttack": 2,
        "fort": 7,
        "ref": 7,
        "will": 3,
        "features": [
          "Swift Tracker (run)"
        ]
      }
    }
  },
  "lordOfTheBlackRing": {
    "hitDie": 6,
    "skillPointsPerLevel": 6,
    "classType": "Prestige Class",
    "source": "SoS p. 161",
    "requirements": "Sorcery Styles: At least four, including Summonings; Code of Honour: None; Skills: Knowledge (arcana) 12 ranks, Perform (ritual) 12 ranks; Race: Stygian; Religion: Worshipper of Set in good standing; Corruption: 3+; Special: Member of the Black Ring coven for at least one year.",
    "proficiencies": "",
    "classSkillsText": "Bluff (Cha), Concentration (Con), Craft (alchemy) (Int), Craft (herbalism) (Int), Diplomacy (Cha), Gather Information (Cha), Intimidate (Cha), Knowledge (any) (Int), Perform (Cha), Sense Motive (Wis), Sleight of Hand (Dex).",
    "levels": {
      "1": {
        "bab": 0,
        "attackSequence": "",
        "dodge": 0,
        "parry": 0,
        "magicAttack": 0,
        "fort": 0,
        "ref": 0,
        "will": 2,
        "features": [
          "1 Power Point",
          "Advanced Spell",
          "Scholar Levels",
          "Demonologist"
        ]
      },
      "2": {
        "bab": 1,
        "attackSequence": "+1",
        "dodge": 0,
        "parry": 0,
        "magicAttack": 1,
        "fort": 0,
        "ref": 0,
        "will": 3,
        "features": [
          "Advanced Spell"
        ]
      },
      "3": {
        "bab": 1,
        "attackSequence": "+1",
        "dodge": 1,
        "parry": 1,
        "magicAttack": 2,
        "fort": 1,
        "ref": 1,
        "will": 3,
        "features": [
          "Advanced Spell x2 or New Sorcery Style"
        ]
      },
      "4": {
        "bab": 2,
        "attackSequence": "+2",
        "dodge": 1,
        "parry": 1,
        "magicAttack": 3,
        "fort": 1,
        "ref": 1,
        "will": 4,
        "features": [
          "+1 Power Point",
          "Advanced Spell"
        ]
      },
      "5": {
        "bab": 2,
        "attackSequence": "+2",
        "dodge": 1,
        "parry": 1,
        "magicAttack": 3,
        "fort": 1,
        "ref": 1,
        "will": 4,
        "features": [
          "Advanced Spell"
        ]
      },
      "6": {
        "bab": 3,
        "attackSequence": "+3",
        "dodge": 2,
        "parry": 2,
        "magicAttack": 4,
        "fort": 2,
        "ref": 2,
        "will": 5,
        "features": [
          "Advanced Spell x2 or New Sorcery Style"
        ]
      },
      "7": {
        "bab": 3,
        "attackSequence": "+3",
        "dodge": 2,
        "parry": 2,
        "magicAttack": 5,
        "fort": 2,
        "ref": 2,
        "will": 5,
        "features": [
          "+1 Power Point",
          "Advanced Spell"
        ]
      },
      "8": {
        "bab": 4,
        "attackSequence": "+4",
        "dodge": 3,
        "parry": 3,
        "magicAttack": 6,
        "fort": 2,
        "ref": 2,
        "will": 6,
        "features": [
          "Advanced Spell"
        ]
      },
      "9": {
        "bab": 4,
        "attackSequence": "+4",
        "dodge": 3,
        "parry": 3,
        "magicAttack": 6,
        "fort": 3,
        "ref": 3,
        "will": 6,
        "features": [
          "Advanced Spell x2 or New Sorcery Style"
        ]
      },
      "10": {
        "bab": 5,
        "attackSequence": "+5",
        "dodge": 3,
        "parry": 3,
        "magicAttack": 7,
        "fort": 3,
        "ref": 3,
        "will": 7,
        "features": [
          "+1 Power Point",
          "Advanced Spell"
        ]
      }
    }
  },
  "masterOfDeath": {
    "hitDie": 6,
    "skillPointsPerLevel": 6,
    "classType": "Prestige Class",
    "source": "SoS p. 167",
    "requirements": "Sorcery Styles: At least three, including Necromancy and Summonings; Skills: Knowledge (arcana) 8 ranks, Concentration 8 ranks; Corruption: 5+; Special: Must have a demonic pact, must be dead and mummified, and must have the soul returned to the body by a third party.",
    "proficiencies": "",
    "classSkillsText": "Appraise (Int), Bluff (Cha), Concentration (Con), Craft (alchemy) (Int), Craft (herbalism) (Int), Craft (any mundane) (Int), Decipher Script (Int), Heal (Wis), Intimidate (Cha), Knowledge (any) (Int), Listen (Wis), Move Silently (Dex), Search (Int), Sense Motive (Wis), Sleight of Hand (Dex)",
    "levels": {
      "1": {
        "bab": 0,
        "attackSequence": "",
        "dodge": 0,
        "parry": 0,
        "magicAttack": 0,
        "fort": 2,
        "ref": 0,
        "will": 2,
        "features": [
          "Undeath",
          "Scholar Levels",
          "+1 Power Point",
          "Advanced Spell"
        ]
      },
      "2": {
        "bab": 1,
        "attackSequence": "+1",
        "dodge": 0,
        "parry": 0,
        "magicAttack": 1,
        "fort": 3,
        "ref": 0,
        "will": 3,
        "features": [
          "New Sorcery Style or Advanced Spell"
        ]
      },
      "3": {
        "bab": 1,
        "attackSequence": "+1",
        "dodge": 1,
        "parry": 1,
        "magicAttack": 2,
        "fort": 3,
        "ref": 1,
        "will": 3,
        "features": [
          "\"+1 Power Point",
          "Advanced Spell"
        ]
      },
      "4": {
        "bab": 2,
        "attackSequence": "+2",
        "dodge": 1,
        "parry": 1,
        "magicAttack": 3,
        "fort": 4,
        "ref": 1,
        "will": 4,
        "features": [
          "Improved Undeath",
          "Advanced Spell"
        ]
      },
      "5": {
        "bab": 2,
        "attackSequence": "+2",
        "dodge": 1,
        "parry": 1,
        "magicAttack": 3,
        "fort": 4,
        "ref": 1,
        "will": 4,
        "features": [
          "New Sorcery Style or Advanced Spell"
        ]
      },
      "6": {
        "bab": 3,
        "attackSequence": "+3",
        "dodge": 2,
        "parry": 2,
        "magicAttack": 4,
        "fort": 5,
        "ref": 2,
        "will": 5,
        "features": [
          "\"+1 Power Point",
          "Advanced Spell"
        ]
      },
      "7": {
        "bab": 3,
        "attackSequence": "+3",
        "dodge": 2,
        "parry": 2,
        "magicAttack": 5,
        "fort": 5,
        "ref": 2,
        "will": 5,
        "features": [
          "Greater Undeath",
          "Advanced Spell"
        ]
      },
      "8": {
        "bab": 4,
        "attackSequence": "+4",
        "dodge": 3,
        "parry": 3,
        "magicAttack": 6,
        "fort": 6,
        "ref": 2,
        "will": 6,
        "features": [
          "New Sorcery Style or Advanced Spell"
        ]
      },
      "9": {
        "bab": 4,
        "attackSequence": "+4",
        "dodge": 3,
        "parry": 3,
        "magicAttack": 6,
        "fort": 6,
        "ref": 3,
        "will": 6,
        "features": [
          "\"+1 Power Point",
          "Advanced Spell"
        ]
      },
      "10": {
        "bab": 5,
        "attackSequence": "+5",
        "dodge": 3,
        "parry": 3,
        "magicAttack": 7,
        "fort": 7,
        "ref": 3,
        "will": 7,
        "features": [
          "Perfected Undeath",
          "Advanced Spell"
        ]
      }
    }
  },
  "masterOfTheBlackCircle": {
    "hitDie": 6,
    "skillPointsPerLevel": 8,
    "classType": "Prestige Class",
    "source": "SoS p. 163",
    "requirements": "Sorcery Styles: At least five, including Summonings, Cosmic Magic and Oriental Magic; Spells: ranged hypnotism, greater demonic pact, summon demon, form demon; Magic Attack Bonus: +7; Feats: Craft Magic Item, Craft Major Magic Item, Permanent Sorcery, Leadership; Skills: Knowledge (arcana) 18 ranks, Perform (ritual) 18 ranks; Corruption: 5+; Special: Construct the pomegranate altar of the Black Circle, hold Mount Yimsha or a comparable stronghold, slay any existing rival Master of the Black Circle, and maintain a greater demonic pact with a demon lord.",
    "proficiencies": "",
    "classSkillsText": "Bluff (Cha), Concentration (Con), Craft (alchemy) (Int), Craft (herbalism) (Int), Craft (any mundane) (Int), Decipher Script (Int), Diplomacy (Cha), Gather Information (Cha), Intimidate (Cha), Knowledge (any) (Int), Perform (Cha), Search (Int), Sense Motive (Wis), Sleight of Hand (Dex).",
    "levels": {
      "1": {
        "bab": 0,
        "attackSequence": "",
        "dodge": 0,
        "parry": 0,
        "magicAttack": 0,
        "fort": 2,
        "ref": 0,
        "will": 2,
        "features": [
          "\"+1 Power Point",
          "Advanced Spell",
          "Summon Lords of the Black Circle",
          "Scholar Levels"
        ]
      },
      "2": {
        "bab": 1,
        "attackSequence": "+1",
        "dodge": 1,
        "parry": 0,
        "magicAttack": 1,
        "fort": 3,
        "ref": 0,
        "will": 3,
        "features": [
          "\"+1 Power Point",
          "Advanced Spell",
          "New Sorcery Style"
        ]
      },
      "3": {
        "bab": 2,
        "attackSequence": "+2",
        "dodge": 2,
        "parry": 1,
        "magicAttack": 1,
        "fort": 3,
        "ref": 1,
        "will": 3,
        "features": [
          "\"+1 Power Point",
          "Advanced Spell",
          "Master Mesmerist"
        ]
      },
      "4": {
        "bab": 3,
        "attackSequence": "+3",
        "dodge": 3,
        "parry": 1,
        "magicAttack": 2,
        "fort": 4,
        "ref": 1,
        "will": 4,
        "features": [
          "\"+1 Power Point",
          "Advanced Spell",
          "New Sorcery Style"
        ]
      },
      "5": {
        "bab": 3,
        "attackSequence": "+3",
        "dodge": 3,
        "parry": 1,
        "magicAttack": 2,
        "fort": 4,
        "ref": 1,
        "will": 4,
        "features": [
          "\"+1 Power Point",
          "Advanced Spell",
          "Spellcraft"
        ]
      }
    }
  },
  "merchantPrince": {
    "hitDie": 8,
    "skillPointsPerLevel": 4,
    "classType": "Prestige Class",
    "source": "MCR p. 2",
    "requirements": "Race: Native-born Argossean, or sponsored by / married into a native Merchant House. Class Ability: Title, Social Ability. Reputation: 20+. Skills: Diplomacy 6 ranks, Knowledge (local) 6 ranks. Special: Must belong to one or more guilds to trade legally in Messantia.",
    "proficiencies": "",
    "classSkillsText": "Appraise (Int), Bluff (Cha), Craft (any), Diplomacy (Cha), Gather Information (Cha), Handle Animal (Cha), Intimidate (Cha), Knowledge (local) (Int), Knowledge (nobility) (Int), Listen (Wis), Perform (Cha), Profession (any) (Wis), Ride (Dex), Sense Motive (Wis), Spot (Wis).",
    "levels": {
      "1": {
        "bab": 0,
        "attackSequence": "",
        "dodge": 0,
        "parry": 0,
        "magicAttack": 0,
        "fort": 0,
        "ref": 0,
        "will": 2,
        "features": [
          "Assistance I",
          "Contact",
          "Property"
        ]
      },
      "2": {
        "bab": 1,
        "attackSequence": "+1",
        "dodge": 0,
        "parry": 1,
        "magicAttack": 0,
        "fort": 0,
        "ref": 0,
        "will": 3,
        "features": [
          "Bonus Social Feat",
          "Hard Bargain +1"
        ]
      },
      "3": {
        "bab": 2,
        "attackSequence": "+2",
        "dodge": 1,
        "parry": 1,
        "magicAttack": 0,
        "fort": 1,
        "ref": 1,
        "will": 3,
        "features": [
          "Communicator",
          "Contact",
          "Investment"
        ]
      },
      "4": {
        "bab": 3,
        "attackSequence": "+3",
        "dodge": 1,
        "parry": 2,
        "magicAttack": 1,
        "fort": 1,
        "ref": 1,
        "will": 4,
        "features": [
          "Bonus Social Feat"
        ]
      },
      "5": {
        "bab": 3,
        "attackSequence": "+3",
        "dodge": 1,
        "parry": 2,
        "magicAttack": 1,
        "fort": 1,
        "ref": 1,
        "will": 4,
        "features": [
          "Assistance II",
          "Communicator",
          "Contact",
          "Hard Bargain +2"
        ]
      },
      "6": {
        "bab": 4,
        "attackSequence": "+4",
        "dodge": 2,
        "parry": 3,
        "magicAttack": 1,
        "fort": 2,
        "ref": 2,
        "will": 5,
        "features": [
          "Bonus Social Feat",
          "Investment"
        ]
      },
      "7": {
        "bab": 5,
        "attackSequence": "+5",
        "dodge": 2,
        "parry": 3,
        "magicAttack": 1,
        "fort": 2,
        "ref": 2,
        "will": 5,
        "features": [
          "Contact",
          "Communicator",
          "Entrepreneur"
        ]
      },
      "8": {
        "bab": 6,
        "attackSequence": "+6/+1",
        "dodge": 3,
        "parry": 4,
        "magicAttack": 2,
        "fort": 2,
        "ref": 2,
        "will": 6,
        "features": [
          "Bonus Social Feat",
          "Hard Bargain +3"
        ]
      },
      "9": {
        "bab": 6,
        "attackSequence": "+6/+1",
        "dodge": 3,
        "parry": 4,
        "magicAttack": 2,
        "fort": 3,
        "ref": 3,
        "will": 6,
        "features": [
          "Contact",
          "Communicator",
          "Investment"
        ]
      },
      "10": {
        "bab": 7,
        "attackSequence": "+7/+2",
        "dodge": 3,
        "parry": 5,
        "magicAttack": 2,
        "fort": 3,
        "ref": 3,
        "will": 7,
        "features": [
          "Bonus Social Feat",
          "Assistance III",
          "Hard Bargain +4"
        ]
      }
    }
  },
  "paramountChief": {
    "hitDie": 10,
    "skillPointsPerLevel": 4,
    "classType": "Prestige Class",
    "source": "ATR p. 150",
    "requirements": "Race: Pict; Skills: Diplomacy 9 ranks, Sense Motive 5 ranks, Intimidate 5 ranks; Feat: Leadership; Special: Must be granted the title by the chiefs and councils of the tribes.",
    "proficiencies": "",
    "classSkillsText": "Bluff (Cha), Climb (Str), Craft (any mundane) (Int), Craft (body paint) (Int), Craft (talking drum) (Int), Diplomacy (Cha), Gather Information (Cha), Handle Animal (Cha), Intimidate (Cha), Jump (Str), Knowledge (local) (Int), Knowledge (nobility) (Int), Perform (Cha), Profession (Wis), Search (Int), Sense Motive (Wis), Speak Language (none), Swim (Str).",
    "levels": {
      "1": {
        "bab": 1,
        "attackSequence": "+1",
        "dodge": 0,
        "parry": 0,
        "magicAttack": 0,
        "fort": 1,
        "ref": 1,
        "will": 0,
        "features": [
          "Blood Feud",
          "Natural Leader"
        ]
      },
      "2": {
        "bab": 2,
        "attackSequence": "+2",
        "dodge": 1,
        "parry": 1,
        "magicAttack": 0,
        "fort": 2,
        "ref": 2,
        "will": 0,
        "features": [
          "Culling the Weak"
        ]
      },
      "3": {
        "bab": 3,
        "attackSequence": "+3",
        "dodge": 2,
        "parry": 2,
        "magicAttack": 0,
        "fort": 2,
        "ref": 2,
        "will": 1,
        "features": [
          "Negotiator"
        ]
      },
      "4": {
        "bab": 4,
        "attackSequence": "+4",
        "dodge": 3,
        "parry": 3,
        "magicAttack": 1,
        "fort": 3,
        "ref": 3,
        "will": 1,
        "features": [
          "Horde"
        ]
      },
      "5": {
        "bab": 5,
        "attackSequence": "+5",
        "dodge": 3,
        "parry": 3,
        "magicAttack": 1,
        "fort": 3,
        "ref": 3,
        "will": 1,
        "features": [
          "War of Nations"
        ]
      }
    }
  },
  "pitFighter": {
    "hitDie": 10,
    "skillPointsPerLevel": 2,
    "classType": "Prestige Class",
    "source": "WC p. 65",
    "requirements": "Base Attack Bonus: +4 or higher; Ability: Charisma 12+; Feats: Endurance, Weapon Focus (any Exotic Weapon); Skills: Heal 4 ranks; Special: Cannot have the Civilised Code of Honour.",
    "proficiencies": "",
    "classSkillsText": "Balance (Dex), Bluff (Cha), Climb (Str), Disguise (Cha), Handle Animal (Cha), Heal (Wis), Intimidate (Cha), Jump (Str), Listen (Wis), Perform (showmanship) (Cha), Profession (gladiator/fighter) (Wis), Sense Motive (Wis), Sleight of Hand (Dex), Spot (Wis), Survival (Wis), Swim (Str), Tumble (Dex), Use Rope (Dex).",
    "levels": {
      "1": {
        "bab": 1,
        "attackSequence": "+1",
        "dodge": 1,
        "parry": 1,
        "magicAttack": 0,
        "fort": 1,
        "ref": 2,
        "will": 0,
        "features": [
          "Combat Mastery I",
          "Fighting Style"
        ]
      },
      "2": {
        "bab": 2,
        "attackSequence": "+2",
        "dodge": 1,
        "parry": 2,
        "magicAttack": 0,
        "fort": 2,
        "ref": 3,
        "will": 1,
        "features": [
          "Maximise Protection (+2)"
        ]
      },
      "3": {
        "bab": 3,
        "attackSequence": "+3",
        "dodge": 1,
        "parry": 2,
        "magicAttack": 0,
        "fort": 2,
        "ref": 3,
        "will": 1,
        "features": [
          "Bonus Feat",
          "Fame/Infamy"
        ]
      },
      "4": {
        "bab": 4,
        "attackSequence": "+4",
        "dodge": 2,
        "parry": 3,
        "magicAttack": 1,
        "fort": 3,
        "ref": 4,
        "will": 2,
        "features": [
          "Combat Mastery II",
          "Showman Macabre"
        ]
      },
      "5": {
        "bab": 5,
        "attackSequence": "+5",
        "dodge": 2,
        "parry": 3,
        "magicAttack": 1,
        "fort": 4,
        "ref": 4,
        "will": 2,
        "features": [
          "Bloody Mess",
          "Fighting Style"
        ]
      },
      "6": {
        "bab": 6,
        "attackSequence": "+6/+1",
        "dodge": 2,
        "parry": 4,
        "magicAttack": 1,
        "fort": 4,
        "ref": 5,
        "will": 3,
        "features": [
          "Bonus Feat",
          "Maximise Protection (+4)"
        ]
      },
      "7": {
        "bab": 7,
        "attackSequence": "+7/+2",
        "dodge": 3,
        "parry": 4,
        "magicAttack": 1,
        "fort": 5,
        "ref": 5,
        "will": 3,
        "features": [
          "Combat Mastery III"
        ]
      },
      "8": {
        "bab": 8,
        "attackSequence": "+8/+3",
        "dodge": 3,
        "parry": 5,
        "magicAttack": 2,
        "fort": 6,
        "ref": 6,
        "will": 4,
        "features": [
          "Back from the Brink"
        ]
      },
      "9": {
        "bab": 9,
        "attackSequence": "+9/+4",
        "dodge": 3,
        "parry": 5,
        "magicAttack": 2,
        "fort": 6,
        "ref": 6,
        "will": 4,
        "features": [
          "Bonus Feat",
          "Fighting Style"
        ]
      },
      "10": {
        "bab": 10,
        "attackSequence": "+10/+5",
        "dodge": 4,
        "parry": 6,
        "magicAttack": 2,
        "fort": 7,
        "ref": 7,
        "will": 5,
        "features": [
          "Combat Mastery IV",
          "Merchant of Death"
        ]
      }
    }
  },
  "poitainianKnight": {
    "hitDie": 10,
    "skillPointsPerLevel": 4,
    "classType": "Prestige Class",
    "source": "AFR p. 145",
    "requirements": "Base Attack Bonus: +5; Code of Honour: Chivalrous Code of Honour; Skills: Ride 8 ranks; Feat: Mounted Combat; Special: Must possess the Heavy Cavalry Formation Combat ability from the Soldier class.",
    "proficiencies": "",
    "classSkillsText": "Climb (Str), Handle Animal (Cha), Intimidate (Cha), Jump (Str), Knowledge (geography) (Int), Knowledge (local) (Int), Knowledge (nobility) (Int), Ride (Dex).",
    "levels": {
      "1": {
        "bab": 1,
        "attackSequence": "+1",
        "dodge": 0,
        "parry": 0,
        "magicAttack": 0,
        "fort": 2,
        "ref": 0,
        "will": 0,
        "features": [
          "Born to the Saddle",
          "Horsemanship +1"
        ]
      },
      "2": {
        "bab": 2,
        "attackSequence": "+2",
        "dodge": 1,
        "parry": 1,
        "magicAttack": 0,
        "fort": 3,
        "ref": 0,
        "will": 0,
        "features": [
          "Armour Tolerance +1"
        ]
      },
      "3": {
        "bab": 3,
        "attackSequence": "+3",
        "dodge": 1,
        "parry": 2,
        "magicAttack": 0,
        "fort": 3,
        "ref": 1,
        "will": 1,
        "features": [
          "Horsemanship +2"
        ]
      },
      "4": {
        "bab": 4,
        "attackSequence": "+4",
        "dodge": 2,
        "parry": 3,
        "magicAttack": 1,
        "fort": 4,
        "ref": 1,
        "will": 1,
        "features": [
          "Armour Tolerance +2",
          "Lance Charge +1"
        ]
      },
      "5": {
        "bab": 5,
        "attackSequence": "+5",
        "dodge": 2,
        "parry": 3,
        "magicAttack": 1,
        "fort": 4,
        "ref": 1,
        "will": 1,
        "features": [
          "Born to the Saddle"
        ]
      },
      "6": {
        "bab": 6,
        "attackSequence": "+6/+1",
        "dodge": 3,
        "parry": 4,
        "magicAttack": 1,
        "fort": 5,
        "ref": 2,
        "will": 2,
        "features": [
          "Armour Tolerance +3",
          "Horsemanship +3"
        ]
      },
      "7": {
        "bab": 7,
        "attackSequence": "+7/+2",
        "dodge": 3,
        "parry": 5,
        "magicAttack": 1,
        "fort": 5,
        "ref": 2,
        "will": 2,
        "features": [
          "Improved Heavy Cavalry"
        ]
      },
      "8": {
        "bab": 8,
        "attackSequence": "+8/+3",
        "dodge": 4,
        "parry": 6,
        "magicAttack": 2,
        "fort": 6,
        "ref": 2,
        "will": 2,
        "features": [
          "Armour Tolerance +4",
          "Lance Charge +2"
        ]
      },
      "9": {
        "bab": 9,
        "attackSequence": "+9/+4",
        "dodge": 4,
        "parry": 6,
        "magicAttack": 2,
        "fort": 6,
        "ref": 3,
        "will": 3,
        "features": [
          "Horsemanship +4"
        ]
      },
      "10": {
        "bab": 10,
        "attackSequence": "+10/+5",
        "dodge": 5,
        "parry": 7,
        "magicAttack": 2,
        "fort": 7,
        "ref": 3,
        "will": 3,
        "features": [
          "Armour Tolerance +5",
          "Born to the Saddle"
        ]
      }
    }
  },
  "savage": {
    "hitDie": 10,
    "skillPointsPerLevel": 2,
    "classType": "Prestige Class",
    "source": "WC p. 68",
    "requirements": "Base Attack Bonus: +3 or higher; Feats: Fighting-Madness, Power Attack; Skills: Survival 4 ranks; Special: Cannot have the Civilised Code of Honour.",
    "proficiencies": "",
    "classSkillsText": "Balance (Dex), Climb (Str), Craft (any mundane) (Int), Handle Animal (Cha), Heal (Wis), Hide (Dex), Intimidate (Cha), Jump (Str), Listen (Wis), Move Silently (Dex), Search (Int), Sense Motive (Wis), Spot (Wis), Survival (Wis), Swim (Str), Tumble (Dex).",
    "levels": {
      "1": {
        "bab": 1,
        "attackSequence": "+1",
        "dodge": 1,
        "parry": 1,
        "magicAttack": 0,
        "fort": 1,
        "ref": 1,
        "will": 1,
        "features": [
          "Know No Fear",
          "Simple Weapon Focus"
        ]
      },
      "2": {
        "bab": 2,
        "attackSequence": "+2",
        "dodge": 1,
        "parry": 1,
        "magicAttack": 0,
        "fort": 2,
        "ref": 2,
        "will": 1,
        "features": [
          "As Good as Steel",
          "Savage Charge"
        ]
      },
      "3": {
        "bab": 3,
        "attackSequence": "+3",
        "dodge": 2,
        "parry": 1,
        "magicAttack": 1,
        "fort": 2,
        "ref": 3,
        "will": 2,
        "features": [
          "Dedication I",
          "Simple Weapon Master"
        ]
      },
      "4": {
        "bab": 4,
        "attackSequence": "+4",
        "dodge": 2,
        "parry": 2,
        "magicAttack": 1,
        "fort": 3,
        "ref": 3,
        "will": 2,
        "features": [
          "Cold Anger"
        ]
      },
      "5": {
        "bab": 5,
        "attackSequence": "+5",
        "dodge": 3,
        "parry": 2,
        "magicAttack": 2,
        "fort": 3,
        "ref": 4,
        "will": 3,
        "features": [
          "Dedication II",
          "Felling Blow"
        ]
      }
    }
  },
  "sorcererOfTheScarletCircle": {
    "hitDie": 6,
    "skillPointsPerLevel": 6,
    "classType": "Prestige Class",
    "source": "SoS p. 145",
    "requirements": "Sorcery Styles: At least three, including Oriental Magic; Feats: Brawl, Defensive Martial Arts, Improved Unarmed Strike; Skills: Knowledge (arcana) 8 ranks, Perform (ritual) 8 ranks; Race: Born east of the Vilayet Sea (including Khitans, Vendhyans, Himelian tribesmen and some Hyrkanians); Corruption: 1+.",
    "proficiencies": "",
    "classSkillsText": "Appraise (Int), Bluff (Cha), Concentration (Con), Craft (alchemy) (Int), Craft (herbalism) (Int), Craft (any mundane) (Int), Decipher Script (Int), Diplomacy (Cha), Heal (Wis), Intimidate (Cha), Knowledge (any) (Int), Listen (Wis), Move Silently (Dex), Perform (Cha), Profession (Wis), Search (Int), Sense Motive (Wis), Sleight of Hand (Dex).",
    "levels": {
      "1": {
        "bab": 0,
        "attackSequence": "",
        "dodge": 0,
        "parry": 0,
        "magicAttack": 0,
        "fort": 0,
        "ref": 0,
        "will": 2,
        "features": [
          "Unarmed Strike (1d8)",
          "Scholar Levels"
        ]
      },
      "2": {
        "bab": 1,
        "attackSequence": "+1",
        "dodge": 1,
        "parry": 0,
        "magicAttack": 0,
        "fort": 0,
        "ref": 0,
        "will": 3,
        "features": [
          "Combination Attack",
          "Advanced Spell"
        ]
      },
      "3": {
        "bab": 2,
        "attackSequence": "+2",
        "dodge": 2,
        "parry": 1,
        "magicAttack": 1,
        "fort": 1,
        "ref": 1,
        "will": 3,
        "features": [
          "New Sorcery Style",
          "Advanced Spell"
        ]
      },
      "4": {
        "bab": 3,
        "attackSequence": "+3",
        "dodge": 3,
        "parry": 1,
        "magicAttack": 1,
        "fort": 1,
        "ref": 1,
        "will": 4,
        "features": [
          "Unarmed Strike (1d10)",
          "Advanced Spell"
        ]
      },
      "5": {
        "bab": 3,
        "attackSequence": "+3",
        "dodge": 3,
        "parry": 1,
        "magicAttack": 1,
        "fort": 1,
        "ref": 1,
        "will": 4,
        "features": [
          "\"+1 Power Point",
          "Advanced Spell"
        ]
      },
      "6": {
        "bab": 4,
        "attackSequence": "+4",
        "dodge": 4,
        "parry": 2,
        "magicAttack": 2,
        "fort": 2,
        "ref": 2,
        "will": 5,
        "features": [
          "Impenetrable Fortress",
          "Advanced Spell"
        ]
      },
      "7": {
        "bab": 5,
        "attackSequence": "+5",
        "dodge": 5,
        "parry": 2,
        "magicAttack": 2,
        "fort": 2,
        "ref": 2,
        "will": 5,
        "features": [
          "Unarmed Strike (1d12)",
          "Advanced Spell"
        ]
      },
      "8": {
        "bab": 6,
        "attackSequence": "+6/+1",
        "dodge": 6,
        "parry": 3,
        "magicAttack": 3,
        "fort": 2,
        "ref": 2,
        "will": 6,
        "features": [
          "New Sorcery Style",
          "Advanced Spell"
        ]
      },
      "9": {
        "bab": 6,
        "attackSequence": "+6/+1",
        "dodge": 6,
        "parry": 3,
        "magicAttack": 3,
        "fort": 3,
        "ref": 3,
        "will": 6,
        "features": [
          "Arrow Fist",
          "Advanced Spell"
        ]
      },
      "10": {
        "bab": 7,
        "attackSequence": "+7/+2",
        "dodge": 7,
        "parry": 3,
        "magicAttack": 3,
        "fort": 3,
        "ref": 3,
        "will": 7,
        "features": [
          "Unarmed Strike (2d6)",
          "+1 Power Point",
          "Advanced Spell"
        ]
      }
    }
  },
  "warlord": {
    "hitDie": 10,
    "skillPointsPerLevel": 6,
    "classType": "Prestige Class",
    "source": "WC p. 71",
    "requirements": "Base Attack Bonus: +5 or higher; Feat: Leadership; Ability: Charisma 13+; Skills: Profession (mercenary or soldier) 6 ranks; Special: Must possess one form of the Formation Combat class feature.",
    "proficiencies": "",
    "classSkillsText": "Balance (Dex), Bluff (Cha), Challenge (Cha), Climb (Str), Diplomacy (Cha), Gather Information (Cha), Handle Animal (Cha), Heal (Wis), Intimidate (Cha), Jump (Str), Knowledge (any) (Int), Listen (Wis), Perform (oratory) (Cha), Profession (mercenary or soldier) (Wis), Ride (Dex), Search (Wis), Sense Motive (Wis), Sharpen (Wis), Spot (Wis), Survival (Wis), Tactics (Int), Tumble (Dex).",
    "levels": {
      "1": {
        "bab": 0,
        "attackSequence": "",
        "dodge": 0,
        "parry": 1,
        "magicAttack": 0,
        "fort": 1,
        "ref": 1,
        "will": 1,
        "features": [
          "Inspire (+1)",
          "Instinctual Attack"
        ]
      },
      "2": {
        "bab": 1,
        "attackSequence": "+1",
        "dodge": 1,
        "parry": 2,
        "magicAttack": 0,
        "fort": 1,
        "ref": 1,
        "will": 2,
        "features": [
          "Bonus Feat",
          "Formation Combat"
        ]
      },
      "3": {
        "bab": 2,
        "attackSequence": "+2",
        "dodge": 1,
        "parry": 2,
        "magicAttack": 1,
        "fort": 2,
        "ref": 2,
        "will": 2,
        "features": [
          "Soldier's Life"
        ]
      },
      "4": {
        "bab": 3,
        "attackSequence": "+3",
        "dodge": 2,
        "parry": 3,
        "magicAttack": 1,
        "fort": 2,
        "ref": 2,
        "will": 3,
        "features": [
          "Bonus Feat",
          "Lead the Charge"
        ]
      },
      "5": {
        "bab": 4,
        "attackSequence": "+4",
        "dodge": 3,
        "parry": 4,
        "magicAttack": 1,
        "fort": 3,
        "ref": 3,
        "will": 3,
        "features": [
          "Inspire (+2)",
          "Formation Combat"
        ]
      },
      "6": {
        "bab": 5,
        "attackSequence": "+5",
        "dodge": 3,
        "parry": 4,
        "magicAttack": 2,
        "fort": 3,
        "ref": 3,
        "will": 4,
        "features": [
          "Bonus Feat",
          "Never Surrender"
        ]
      },
      "7": {
        "bab": 6,
        "attackSequence": "+6/+1",
        "dodge": 4,
        "parry": 5,
        "magicAttack": 2,
        "fort": 4,
        "ref": 4,
        "will": 4,
        "features": [
          "Enemy Evaluation"
        ]
      },
      "8": {
        "bab": 7,
        "attackSequence": "+7/+2",
        "dodge": 5,
        "parry": 6,
        "magicAttack": 2,
        "fort": 4,
        "ref": 4,
        "will": 5,
        "features": [
          "Bonus Feat",
          "Formation Combat"
        ]
      },
      "9": {
        "bab": 8,
        "attackSequence": "+8/+3",
        "dodge": 5,
        "parry": 6,
        "magicAttack": 3,
        "fort": 5,
        "ref": 5,
        "will": 5,
        "features": [
          "Embodiment of Victory"
        ]
      },
      "10": {
        "bab": 9,
        "attackSequence": "+9/+4",
        "dodge": 6,
        "parry": 7,
        "magicAttack": 3,
        "fort": 5,
        "ref": 5,
        "will": 6,
        "features": [
          "Bonus Feat",
          "Inspire (+3)"
        ]
      }
    }
  },
  "wrestler": {
    "hitDie": 10,
    "skillPointsPerLevel": 2,
    "classType": "Prestige Class",
    "source": "WC p. 74",
    "requirements": "Base Attack Bonus: +3 or higher; Feats: Improved Grapple, Improved Initiative; Skills: Tumble 4 ranks.",
    "proficiencies": "",
    "classSkillsText": "Balance (Dex), Bluff (Cha), Challenge (Cha), Climb (Str), Escape Artist (Dex), Heal (Wis), Intimidate (Cha), Jump (Str), Listen (Wis), Search (Int), Sense Motive (Wis), Spot (Wis), Survival (Wis), Tumble (Dex), Use Rope (Dex).",
    "levels": {
      "1": {
        "bab": 1,
        "attackSequence": "+1",
        "dodge": 0,
        "parry": 1,
        "magicAttack": 0,
        "fort": 2,
        "ref": 1,
        "will": 0,
        "features": [
          "Critical Grapple",
          "Improved Hold"
        ]
      },
      "2": {
        "bab": 2,
        "attackSequence": "+2",
        "dodge": 1,
        "parry": 1,
        "magicAttack": 0,
        "fort": 2,
        "ref": 2,
        "will": 1,
        "features": [
          "Reactionary Grapple",
          "Unflinching Form I"
        ]
      },
      "3": {
        "bab": 3,
        "attackSequence": "+3",
        "dodge": 1,
        "parry": 2,
        "magicAttack": 1,
        "fort": 3,
        "ref": 2,
        "will": 1,
        "features": [
          "Turn Weapon",
          "Wrench Limb"
        ]
      },
      "4": {
        "bab": 4,
        "attackSequence": "+4",
        "dodge": 2,
        "parry": 2,
        "magicAttack": 1,
        "fort": 3,
        "ref": 3,
        "will": 2,
        "features": [
          "Stranglehold",
          "Unflinching Form II"
        ]
      },
      "5": {
        "bab": 5,
        "attackSequence": "+5",
        "dodge": 2,
        "parry": 3,
        "magicAttack": 2,
        "fort": 4,
        "ref": 4,
        "will": 2,
        "features": [
          "Deathgrip"
        ]
      }
    }
  }
};

export const CONAN_CLASS_FEATURES = [
  {
    "classKey": "barbarian",
    "className": "Barbarian",
    "name": "Bite Sword",
    "levels": "2",
    "abilityType": "Core / supplemental base-class ability",
    "description": "Once per round as a free action, a barbarian of 2nd level or higher can place a light weapon or a one-handed slashing weapon in his mouth. He can carry it there for 3 + Strength modifier rounds, or that many minutes for a light weapon, then take it back into his hand as a free action. He can otherwise act normally, but cannot attack with the weapon in his mouth and his speech is muffled.",
    "requirements": "Light weapon or one-handed slashing weapon; cannot attack with it while held in the mouth.",
    "source": "CR p. 43",
    "masterId": "classFeatures-1"
  },
  {
    "classKey": "barbarian",
    "className": "Barbarian",
    "name": "Crimson Mist / Greater Crimson Mist",
    "levels": "2, 11",
    "abilityType": "Core / supplemental base-class ability",
    "description": "Any time a barbarian of 2nd level or higher succeeds in a Will saving throw against Terror (see page 376), he flies into a furious anger instead of becoming terrified. This is treated in all respects as the Fighting-Madness feat (see page 126), including the restriction that it may only occur once per day. A character who has the Fighting-Madness feat and is also a barbarian of 2nd level or higher may voluntarily go into a Fighting-Madness once per day and may also enter a crimson mist once per day if he succeeds in a Will saving throw against Terror. From 11th level onwards, the barbarian’s crimson mist becomes more powerful, with the bonus to Strength and Constitution increasing to +6 and the bonus to Will saving throws increasing to +3. Note that if the barbarian also has the Fighting-Madness feat, this improved crimson mist ability has no effect on his Fighting-Madness.",
    "requirements": "Successful Will save against Terror; Crimson Mist once per day. Fighting-Madness remains a separate daily use.",
    "source": "CR p. 43",
    "masterId": "classFeatures-2"
  },
  {
    "classKey": "barbarian",
    "className": "Barbarian",
    "name": "Damage Reduction",
    "levels": "10, 13, 16, 19",
    "abilityType": "Core / supplemental base-class ability",
    "description": "Starting at 10th level, the barbarian gains the extraordinary ability to shrug off some amount of injury from each blow or attack. Subtract one from the damage the barbarian takes each time he is dealt damage. At 13th level, this damage reduction rises to two. At 16th, it rises to three. At 19th, it rises to four. Damage reduction can reduce damage to a minimum of zero.",
    "requirements": "N/A",
    "source": "CR p. 44",
    "masterId": "classFeatures-3"
  },
  {
    "classKey": "barbarian",
    "className": "Barbarian",
    "name": "Diehard",
    "levels": "6",
    "abilityType": "Core / supplemental base-class ability",
    "description": "At 6th level the barbarian gains Diehard as a bonus feat. If he already has Diehard, he instead gains Toughness.",
    "requirements": "N/A",
    "source": "CR p. 43",
    "masterId": "classFeatures-4"
  },
  {
    "classKey": "barbarian",
    "className": "Barbarian",
    "name": "Endurance",
    "levels": "3",
    "abilityType": "Core / supplemental base-class ability",
    "description": "At 3rd level, the barbarian gains Endurance as a bonus feat. If he already has Endurance, he instead gains Diehard.",
    "requirements": "N/A",
    "source": "CR p. 43",
    "masterId": "classFeatures-5"
  },
  {
    "classKey": "barbarian",
    "className": "Barbarian",
    "name": "Fearless",
    "levels": "1",
    "abilityType": "Core / supplemental base-class ability",
    "description": "Gain a +2 resistance bonus to Will saves against any fear effect, including Terror (Core 2E p. 376).",
    "requirements": "N/A",
    "source": "CR p. 43",
    "masterId": "classFeatures-6"
  },
  {
    "classKey": "barbarian",
    "className": "Barbarian",
    "name": "Mobility / Improved Mobility / Greater Mobility",
    "levels": "5, 10, 15",
    "abilityType": "Core / supplemental base-class ability",
    "description": "From 5th level onwards, the barbarian gets a +4 dodge bonus to Dodge Defence against attacks of opportunity when he moves out of or within a threatened area. If the barbarian already has mobility from some other source, such as from being a 5th level nomad already, he instead gains improved mobility (see below). Note that mobility does not apply if the barbarian is mounted. From 10th level onwards the barbarian never provokes attacks of opportunity so long as he moves at least 10 feet during that combat round. If the barbarian somehow already has improved mobility, he instead gains greater mobility (see below). Note that improved mobility does not apply if the barbarian is mounted. From 15th level onwards the barbarian may move up to his normal speed as part of a full attack action rather than merely taking a five-foot step. He may move and attack in any order, so he might for example move five feet, attack once, move ten feet, attack twice more and then move again for the remaining fifteen feet of his movement. Note that greater mobility does not apply if the barbarian is mounted or wearing heavy armour.",
    "requirements": "Mobility and Improved Mobility: unmounted. Greater Mobility: unmounted and not in heavy armour.",
    "source": "CR p. 43–44",
    "masterId": "classFeatures-7"
  },
  {
    "classKey": "barbarian",
    "className": "Barbarian",
    "name": "Track",
    "levels": "1",
    "abilityType": "Core / supplemental base-class ability",
    "description": "At 1st level the barbarian gains the Track feat for free. If the barbarian already has the Track feat, he instead gains Skill Focus (Survival).",
    "requirements": "N/A",
    "source": "CR p. 43",
    "masterId": "classFeatures-8"
  },
  {
    "classKey": "barbarian",
    "className": "Barbarian",
    "name": "Trap Sense",
    "levels": "3, 6, 9, 12, 15, 18",
    "abilityType": "Core / supplemental base-class ability",
    "description": "At 3rd level, the barbarian gains a +1 bonus to Reflex saving throws made to avoid traps and a +1 dodge bonus to Dodge Defence against traps. Every three levels thereafter these bonuses increase by +1. T rap sense bonuses gained from different classes stack.",
    "requirements": "N/A",
    "source": "CR p. 43",
    "masterId": "classFeatures-9"
  },
  {
    "classKey": "barbarian",
    "className": "Barbarian",
    "name": "Uncanny Dodge / Improved Uncanny Dodge",
    "levels": "4, 8",
    "abilityType": "Core / supplemental base-class ability",
    "description": "From 4th level and above, the barbarian can still use Dodge Defence when caught flat-footed or when struck by an invisible attacker. If the barbarian already has uncanny dodge from some other source, such as from being a 4th level pirate already, he instead gains improved uncanny dodge (see below). At 8th level, the barbarian can no longer be flanked, except by a character with at least four more levels in thief or pirate than he has in barbarian.",
    "requirements": "N/A",
    "source": "CR p. 43",
    "masterId": "classFeatures-10"
  },
  {
    "classKey": "barbarian",
    "className": "Barbarian",
    "name": "Unconquerable",
    "levels": "17",
    "abilityType": "Core / supplemental base-class ability",
    "description": "A barbarian of 17th level or higher who is reduced to less than zero hit points (but is still alive) no longer takes a point of damage for performing a standard action, as he usually would according to the Diehard feat. Furthermore, he does not die until he is reduced to a number of negative hit points equal to his class level and may continue to perform either a move action or a standard action each round until that point.",
    "requirements": "N/A",
    "source": "CR p. 44",
    "masterId": "classFeatures-11"
  },
  {
    "classKey": "barbarian",
    "className": "Barbarian",
    "name": "Versatility",
    "levels": "1, 7, 14, 20",
    "abilityType": "Core / supplemental base-class ability",
    "description": "Barbarians have little time for the niceties of civilised swordplay but their unorthodox fighting style allows them to pick up and wield almost any weapon with ease or turn an everyday object such as a heavy bench or treasure chest into a deadly improvised weapon. All barbarians suffer only a –2 penalty when using a weapon with which they are not proficient, including exotic weapons, improvised weapons and melee weapons that cannot usually be thrown. From 7th level onwards, the barbarian suffers no penalty at all when using weapons with which he is not proficient, whether they are exotic weapons, improvised weapons or melee weapons which cannot usually be thrown. In effect, he is proficient with all weapons. At 14th level, the barbarian doubles the threat range when wielding any melee weapon, including simple, martial, exotic and improvised weapons, as well as unarmed attacks and grapples. At 20th level this threat range is tripled.",
    "requirements": "14th/20th-level threat-range increase applies to melee weapons, unarmed attacks and grapples.",
    "source": "CR p. 43",
    "masterId": "classFeatures-12"
  },
  {
    "classKey": "barbarian",
    "className": "Barbarian",
    "name": "Wheel of Death",
    "levels": "18",
    "abilityType": "Core / supplemental base-class ability",
    "description": "From 18th level, the barbarian gains a bonus attack at his highest attack bonus on any round in which he has no allies within five feet and at least three opponents within five feet.",
    "requirements": "No allies within 5 feet; at least three opponents within 5 feet.",
    "source": "CR p. 44",
    "masterId": "classFeatures-13"
  },
  {
    "classKey": "barbarian",
    "className": "Barbarian",
    "name": "Argossean Gladiator Barbarian",
    "levels": "Varies",
    "abilityType": "Regional / cultural class variant",
    "description": "Class feature changes: Power Attack replaces Track. Skill/proficiency changes: Remove Survival, Craft, Hide and Move Silently from the barbarian class skill list; add Bluff, Sense Motive and Tumble.",
    "requirements": "Region/culture: Argos",
    "source": "AZ p. 11–12",
    "masterId": "classFeatures-14"
  },
  {
    "classKey": "barbarian",
    "className": "Barbarian",
    "name": "Argossean Inland Barbarian",
    "levels": "Varies",
    "abilityType": "Regional / cultural class variant",
    "description": "Class feature changes: Uses an inland agrarian/wilderness emphasis rather than the default coastal Argossean assumptions. Skill/proficiency changes: Profession (farmer) and Survival are emphasized as background skills in place of the more nautical assumptions.",
    "requirements": "Region/culture: Argos",
    "source": "AZ p. 11",
    "masterId": "classFeatures-15"
  },
  {
    "classKey": "barbarian",
    "className": "Barbarian",
    "name": "Black Kingdom Tribal Magician",
    "levels": "Varies",
    "abilityType": "Regional / cultural class variant",
    "description": "Class feature changes: Performed Magic may replace Trap Sense beginning at 3rd level and scales at the same rate. Skill/proficiency changes: Adds a competence bonus to Perform checks and magic attack rolls equal to the sacrificed Trap Sense bonus.",
    "requirements": "Region/culture: Black Kingdoms Replaces/modifies: Trap Sense; Prerequisite/culture: Tribal magician of the Black Kingdoms",
    "source": "FF p. 26",
    "masterId": "classFeatures-16"
  },
  {
    "classKey": "barbarian",
    "className": "Barbarian",
    "name": "Zingaran Gladiator Barbarian",
    "levels": "Varies",
    "abilityType": "Regional / cultural class variant",
    "description": "Class feature changes: Power Attack replaces Track. Skill/proficiency changes: Remove Survival, Craft, Hide and Move Silently from the barbarian class skill list; add Bluff, Sense Motive and Tumble.",
    "requirements": "Region/culture: Zingara",
    "source": "AZ p. 55–56",
    "masterId": "classFeatures-17"
  },
  {
    "classKey": "barbarian",
    "className": "Barbarian",
    "name": "Cultural Weapon",
    "levels": "1, 7, 14, 20",
    "abilityType": "Supplemental alternative / replacement",
    "description": "Choose one culturally important weapon type at level 1 (source examples include spears, swords and axes). Gain +1 to attack and damage with that type, increasing to +3 at level 7. At level 14 expand its threat range by one point after all other threat-range modifiers. At level 20 increase its critical multiplier by one (for example x2 becomes x3).",
    "requirements": "Replaces the full Versatility progression. Select the cultural weapon for the campaign; no published culture is automatically assigned.",
    "source": "WC p. 26",
    "masterId": "classFeatures-18"
  },
  {
    "classKey": "barbarian",
    "className": "Barbarian",
    "name": "Fighting Frenzy",
    "levels": "2, 11",
    "abilityType": "Supplemental alternative / replacement",
    "description": "From level 2, enter a frenzy whenever you succeed on a Will save against Terror. It otherwise uses Fighting-Madness rules (Core p. 126) with the changes below. Fighting Frenzy and Fighting-Madness cannot operate together. Possessing both permits choosing either as a free action once per day.\nWhile frenzied: +2 Strength, +4 Dexterity, +10 feet speed, +2 Will saves; –2 Parry Defence, with no Dodge penalty. No patience/concentration abilities, including sneak attacks and finesse fighting; no sorcery feats or Skill Focus for an unusable skill. The referenced Fighting-Madness rule also forbids Combat Expertise and allows voluntary termination.\nDuration: 4 + Constitution bonus rounds. On ending, take –1 to attack and damage rolls, –1 Dodge Defence and –10 feet speed for as many rounds as the frenzy lasted. At level 11, Strength becomes +4, Dexterity +6 and Will +3; other stated effects stay the same.",
    "requirements": "Replaces Crimson Mist and Greater Crimson Mist. Duration units are editorially supplied as rounds from the following sentence and the referenced feat; WC omits the unit after “4 + Constitution bonus”. No Constitution increase is granted.",
    "source": "WC p. 26–27",
    "masterId": "classFeatures-19"
  },
  {
    "classKey": "borderer",
    "className": "Borderer",
    "name": "Track",
    "levels": "1",
    "abilityType": "Core / supplemental base-class ability",
    "description": "At 1st level, gain Track as a free feat. If Track is already known, gain Skill Focus (Survival) instead.",
    "requirements": "N/A",
    "source": "CR p. 45",
    "masterId": "classFeatures-20"
  },
  {
    "classKey": "borderer",
    "className": "Borderer",
    "name": "Bonus Feats / Endurance / Diehard",
    "levels": "3, 6, 10, 14, 18",
    "abilityType": "Core / supplemental base-class ability",
    "description": "3rd level: gain Endurance as a bonus feat; if already known, gain Diehard instead (p. 46).\n6th level: gain Diehard as a bonus feat; if already known, gain Toughness instead (p. 47).\n10th level and every four levels thereafter (14th, 18th): select one bonus feat from Toughness, Great Fortitude, Lightning Reflexes, Dodge, Improved Initiative, Self-Sufficient, Stealthy, Quick Draw, Alertness or Run (p. 47).",
    "requirements": "N/A",
    "source": "CR p. 46–47",
    "masterId": "classFeatures-21",
    "aliases": [
      "Bonus Feat"
    ]
  },
  {
    "classKey": "borderer",
    "className": "Borderer",
    "name": "Combat Style / Improved Combat Style / Combat Style Mastery",
    "levels": "2, 5, 11",
    "abilityType": "Core / supplemental base-class ability",
    "description": "At 2nd level, choose archery, trapping or two-weapon combat. The same style improves at 5th level and reaches mastery at 11th. See the three Core style entries for their feats and procedures. Style-granted feat benefits apply only in light or no armour; prerequisite waivers are stated in the individual entries. Optional Fierce alternatives: rows 271-295 and the reprinted styles at 35, 37-38. Choose one at level 2 instead of a standard style; that legacy choice cannot later change. Cultural names do not impose racial prerequisites (Fierce 76).",
    "requirements": "Style feat benefits require light or no armour.",
    "source": "CR p. Core 45-47; Fierce 76",
    "masterId": "classFeatures-22"
  },
  {
    "classKey": "borderer",
    "className": "Borderer",
    "name": "Combat Style - Archery",
    "levels": "2, 5, 11",
    "abilityType": "Core feature choice",
    "description": "2nd level: treated as having Rapid Shot.\n5th level: treated as having Shot on the Run.\n11th level: treated as having Improved Precise Shot.\nEach feat is granted even if its prerequisites are not met. These feat benefits apply only in light or no armour.",
    "requirements": "Archery chosen at 2nd level; light or no armour.",
    "source": "CR p. 46–47",
    "masterId": "classFeatures-23"
  },
  {
    "classKey": "borderer",
    "className": "Borderer",
    "name": "Combat Style - Trapping",
    "levels": "2, 5, 11",
    "abilityType": "Core feature choice",
    "description": "2nd level: gain Stealthy.\n5th level: spend 20 minutes preparing a site for each trick that acts as an aid another action. The trick need not be specified in advance: in any round, the player may choose a free aid another action if it can be justified by a trick prepared earlier. The maximum number of tricks set up is the Wisdom score, not the Wisdom modifier. Also gain Poison Use even if its prerequisites are not met.\n11th level: treated as having Monster Slayer even if its prerequisites are not met.\nStyle-granted feat benefits apply only in light or no armour. The source does not specify a separate check/DC, expiry or consumption rule for prepared tricks.",
    "requirements": "Trapping chosen at 2nd level; style feat benefits require light or no armour.",
    "source": "CR p. 46–47",
    "masterId": "classFeatures-24"
  },
  {
    "classKey": "borderer",
    "className": "Borderer",
    "name": "Combat Style - Two-Weapon Combat",
    "levels": "2, 5, 11",
    "abilityType": "Core feature choice",
    "description": "2nd level: treated as having Two-Weapon Defence.\n5th level: treated as having Improved Two-Weapon Combat, even if its prerequisites are not met.\n11th level: treated as having Reflexive Parry, even if its prerequisites are not met.\nThese feat benefits apply only in light or no armour.",
    "requirements": "Two-weapon combat chosen at 2nd level; light or no armour.",
    "source": "CR p. 46–47",
    "masterId": "classFeatures-25"
  },
  {
    "classKey": "borderer",
    "className": "Borderer",
    "name": "Argossean Trident Combat Style",
    "levels": "2, 5, 11",
    "abilityType": "Supplemental alternative / replacement",
    "description": "2nd level: treated as having Exotic Weapon Proficiency (trident), even without its normal prerequisites. If that feat is already possessed, treated as having Weapon Focus (trident).\n5th level: an opponent held immobile on the trident suffers -4 to attacks, Defence and Reflex saves. As a STANDARD ACTION, make an opposed Strength check to deny that opponent his Dexterity OR Strength bonus to Defence. The larger participant gains +4 on this check for EACH size-category difference.\n11th level: count as one size category larger than actual size when making an opposed Strength check against a foe caught on the trident.\nThe held/caught-target condition still applies; the style does not itself supply a new automatic impaling attack. Source: Argos and Zingara (legacy 1E), printed 86.",
    "requirements": "Optional legacy 1E alternative to a standard Borderer Combat Style. Choose at borderer level 2; once chosen it cannot later be changed. No racial prerequisite: the cultural name describes likely origin. Core style feat benefits require light or no armour unless a specific exception says otherwise. The printed level-2 prerequisite waiver is retained.",
    "source": "Argos and Zingara p. 86",
    "masterId": "classFeatures-26"
  },
  {
    "classKey": "borderer",
    "className": "Borderer",
    "name": "Crossbowman Combat Style",
    "levels": "2, 5, 11",
    "abilityType": "Supplemental alternative / replacement",
    "description": "Level 2: gain Precise Shot benefits without its prerequisites. Level 5: gain Ranged Finesse benefits without its prerequisites. Level 11: reload any crossbow as a move action, except an arbalest requires one full-round action.",
    "requirements": "Chosen instead of a standard Borderer Combat Style at level 2; upgrades follow that style at 5 and 11. Retain applicable Core Combat Style restrictions (Core pp. 46–47).",
    "source": "WC p. 27",
    "masterId": "classFeatures-27"
  },
  {
    "classKey": "borderer",
    "className": "Borderer",
    "name": "Mountaineering Combat Style",
    "levels": "2, 5, 11",
    "abilityType": "Supplemental alternative / replacement",
    "description": "Level 2: gain Skill Focus (Climb). Level 5: use Climb to avoid attacks of opportunity as with Tumble, while moving along a wall, cliff or similar surface. Level 11: add your Favoured Terrain (Mountains) bonus to attack rolls and Parry Defence when fighting in mountains.",
    "requirements": "Chosen instead of a standard Borderer Combat Style at level 2; upgrades follow that style at 5 and 11. Retain applicable Core Combat Style restrictions (Core pp. 46–47). The level-11 benefit uses an existing Mountains bonus; it does not grant a new favoured terrain.",
    "source": "WC p. 27",
    "masterId": "classFeatures-28"
  },
  {
    "classKey": "borderer",
    "className": "Borderer",
    "name": "Pugilism Combat Style",
    "levels": "2, 5, 11",
    "abilityType": "Supplemental alternative / replacement",
    "description": "Level 2: gain the feat printed as “Improved Unarmed Combat”. Level 5: gain Brawl. Level 11: gain One-Two Punch.\nEditorial name cross-reference: Core calls the corresponding unarmed feat Improved Unarmed Strike. The source wording is retained here; no separate feat is created.",
    "requirements": "Chosen instead of a standard Borderer Combat Style at level 2; upgrades follow that style at 5 and 11. Retain applicable Core Combat Style restrictions (Core pp. 46–47). This paragraph does not expressly waive the listed feats’ prerequisites.",
    "source": "WC p. 27",
    "masterId": "classFeatures-29"
  },
  {
    "classKey": "borderer",
    "className": "Borderer",
    "name": "Spearman Combat Style",
    "levels": "2, 5, 11",
    "abilityType": "Supplemental alternative / replacement",
    "description": "Level 2: hold any spear as a one-handed weapon. Level 5: gain Hold Ground benefits without its prerequisites. Level 11: gain Improved Critical benefits with any spear you wield, without its prerequisites.",
    "requirements": "Chosen instead of a standard Borderer Combat Style at level 2; upgrades follow that style at 5 and 11. Retain applicable Core Combat Style restrictions (Core pp. 46–47).",
    "source": "WC p. 27",
    "masterId": "classFeatures-30"
  },
  {
    "classKey": "borderer",
    "className": "Borderer",
    "name": "Stygian Tomb Avenger Combat Style",
    "levels": "2, 5, 11",
    "abilityType": "Supplemental alternative / replacement",
    "description": "2, Killing Rage: against the tomb robbers you seek, increase critical MULTIPLIER by one (x3 to x4).\n5, Guided by the Ancients: once/day reroll a failed attack, save or skill check. Declare immediately after learning the first result; use the SAME BONUSES and accept the second result, even if it fails.\n11, Death Comes on Swift Wings: ranged attack against a flat-footed target within point-blank range extends threat range by +1 AFTER all other changes (19-20 to 18-20), stacking with Improved Critical. The preceding text frames this as vengeance against thieves of tomb goods/mummies under your charge; its mechanical sentence says flat-footed opponent. Retain that target-scope ambiguity.",
    "requirements": "Optional 1E alternative: choose at borderer level 2 INSTEAD OF a standard style; cannot later change. No racial prerequisite. Core style FEAT benefits require light/no armour unless expressly excepted. Prerequisite waivers only as stated. No named deity is required. SSS and Fierce agree; one style, not two grants.",
    "source": "SSS / Fierce p. SSS 121; Fierce 80",
    "masterId": "classFeatures-31"
  },
  {
    "classKey": "borderer",
    "className": "Borderer",
    "name": "Woodsman Combat Style",
    "levels": "2, 5, 11",
    "abilityType": "Supplemental alternative / replacement",
    "description": "Level 2: gain Self-Sufficient for free. Level 5: gain Cleave benefits when wielding any axe, without its prerequisites. Level 11: gain Light-Footed benefits while in a forested environment, without its prerequisites.",
    "requirements": "Chosen instead of a standard Borderer Combat Style at level 2; upgrades follow that style at 5 and 11. Retain applicable Core Combat Style restrictions (Core pp. 46–47).",
    "source": "WC p. 27",
    "masterId": "classFeatures-32"
  },
  {
    "classKey": "borderer",
    "className": "Borderer",
    "name": "Zingaran Sneak Attack Combat Style",
    "levels": "2, 5, 11",
    "abilityType": "Supplemental alternative / replacement",
    "description": "2: Improved Feint.\n5: Intricate Swordplay.\n11: Zingaran Surprise. All three expressly ignore normal prerequisites, including the last feat's racial prerequisite. No racial traits or sneak-attack dice are granted.\nCore Intricate Swordplay still requires its stated weapon/armour use conditions; its seven-barbarian-level loss clause is a Special restriction, not expressly waived here. Keep that conversion issue distinct from the prerequisite waiver. AZ and Fierce agree.",
    "requirements": "Optional 1E alternative: choose at borderer level 2 INSTEAD OF a standard style; cannot later change. No racial prerequisite. Core style FEAT benefits require light/no armour unless expressly excepted. Prerequisite waivers only as stated.",
    "source": "AZ / Fierce p. AZ 86; Fierce 82",
    "masterId": "classFeatures-33"
  },
  {
    "classKey": "borderer",
    "className": "Borderer",
    "name": "Zingaran Whip Style",
    "levels": "2, 5, 11",
    "abilityType": "Supplemental alternative / replacement",
    "description": "2: treated as having Exotic Weapon Proficiency (whip).\n5: may inflict normal damage with a whip, but still cannot injure a creature with DR 1 or higher.\n11: may inflict normal damage against any creature regardless of DR, but DR still reduces damage normally.\nThis is not DR bypass. The level-2 grant does not expressly waive prerequisites. AZ and Fierce agree; shared citations do not confer two style benefits.",
    "requirements": "Optional 1E alternative: choose at borderer level 2 INSTEAD OF a standard style; cannot later change. No racial prerequisite. Core style FEAT benefits require light/no armour unless expressly excepted. Prerequisite waivers only as stated.",
    "source": "AZ / Fierce p. AZ 86; Fierce 82",
    "masterId": "classFeatures-34",
    "aliases": [
      "Zingaran Whip Combat Style"
    ]
  },
  {
    "classKey": "borderer",
    "className": "Borderer",
    "name": "Favoured Terrain",
    "levels": "1, 4, 7, 8, 12, 13, 16, 17, 19, 20",
    "abilityType": "Core / supplemental base-class ability",
    "description": "Choose a first favoured terrain at 1st level: Plains, Swamp, Hills, Forest or Mountains, or a particular region. Choose additional favoured terrains at levels 7, 13 and 19. In a favoured terrain while wearing light or no armour, gain a circumstance bonus to Hide, Listen, Move Silently, Search, Spot and Survival, plus an equal dodge bonus to Dodge Defence. A selected region also adds its terrain bonus to Reputation within that region.\nEach terrain starts at +1. First terrain: +2 at 4th, +3 at 8th, +4 at 12th, +5 at 16th and +6 at 20th. Second terrain: +2 at 12th, +3 at 17th. Third terrain: +2 at 19th.\nFor the terrain occupied: at +2, gain +10 feet movement (circumstance); at +3, use Hide even without normal cover or concealment; at +4, movement becomes +20 feet, replacing +10; at +5, use Hide while observed.",
    "requirements": "In the relevant favoured terrain; light or no armour.",
    "source": "CR p. 45",
    "masterId": "classFeatures-35"
  },
  {
    "classKey": "borderer",
    "className": "Borderer",
    "name": "Guide",
    "levels": "7, 13, 20",
    "abilityType": "Core / supplemental base-class ability",
    "description": "At 7th level, the borderer learns to guide others expertly through any of the terrains he has mastered. Whenever he is leading or guiding other characters, to a maximum of one per two borderer levels, through a terrain for which he has the favoured terrain class feature, they all gain +1 circumstance bonuses to Move Silently, Survival and Search checks. By assisting the other characters in finding appropriate hiding places, the borderer can also grant them +1 circumstance bonuses to Hide checks, though he must spend one move action to assist with their attempt to hide. At 13th level, any characters being guided as above also gain +10 feet circumstance bonuses to their movement, so long as the borderer has favoured terrain +2 or higher for the appropriate terrain. At 20th level, the bonuses extend to any mounts being ridden by the characters the borderer is guiding.",
    "requirements": "Lead/guide through a terrain for which the borderer has Favoured Terrain.",
    "source": "CR p. 47",
    "masterId": "classFeatures-36"
  },
  {
    "classKey": "borderer",
    "className": "Borderer",
    "name": "Terrain Tactics",
    "levels": "7, 13, 20",
    "abilityType": "Supplemental alternative / replacement",
    "description": "At level 7, actively and verbally advise other characters in one of your favoured terrains; they gain +2 to attack rolls and Tumble checks. At level 13, advised characters also gain +2 circumstance to Initiative if your bonus for that terrain is at least +2. At level 20, the bonuses extend to the advised characters’ mounts and pets.",
    "requirements": "Replaces Guide and its later upgrades. Requires active verbal combat advice in favoured terrain. The source does not specify an action cost, range or lingering duration; none is invented here.",
    "source": "WC p. 27–28",
    "masterId": "classFeatures-37"
  },
  {
    "classKey": "borderer",
    "className": "Borderer",
    "name": "Heroic Sacrifice",
    "levels": "15",
    "abilityType": "Core / supplemental base-class ability",
    "description": "At 15th level the borderer gains the ability to sacrifice his life for the benefit of his friends, allies or dependents, allowing him to prevail even against overwhelming odds at the cost of his own life. When he is reduced to –10 hit points, he may elect to either continue fighting or collapse as though Left for Dead (see page 75). If he chooses to continue fighting, his death is certain. Even after he is reduced to –10 hit points he may continue to take either a standard action or a move action each round, still barely clinging to life, until the end of a combat round during which he is not adjacent to any opponents. At that point he dies. He does not die from hit point damage or massive damage until that point, however much additional damage is inflicted upon him, though he could still potentially die from other means such as poison or sorcery. Once the borderer reaches –10 hit points he may not be healed or otherwise restored to life by any means. He will definitely die at the end of the encounter, whatever measures may be taken to save him.",
    "requirements": "N/A",
    "source": "CR p. 47",
    "masterId": "classFeatures-38"
  },
  {
    "classKey": "borderer",
    "className": "Borderer",
    "name": "Swift Tracker",
    "levels": "9, 18",
    "abilityType": "Core / supplemental base-class ability",
    "description": "A borderer of at least 9th level may move at his normal speed without penalty while tracking. He may move at up to twice his normal speed while following tracks and take only a –10 penalty, rather than the usual –20. From 19th level, the borderer may track while moving at his run speed without penalty. His tracking abilities are legendary. Source conflict: the Core 2E class table (p. 46) places the full-speed improvement at level 18, while the ability description (p. 47) says level 19. The Level field follows the table; choose the governing level with the GM.",
    "requirements": "N/A",
    "source": "CR p. 46–47",
    "masterId": "classFeatures-39"
  },
  {
    "classKey": "noble",
    "className": "Noble",
    "name": "Absolute Power",
    "levels": "20",
    "abilityType": "Core / supplemental base-class ability",
    "description": "The noble is now in such a position of power as to be all but inviolate. The noble receives the benefits of the 11th level ability Do You Know Who I Am? without having to spend the full-round action to declare his name and heritage.",
    "requirements": "",
    "source": "CR p. 53",
    "masterId": "classFeatures-40"
  },
  {
    "classKey": "noble",
    "className": "Noble",
    "name": "Do You Know Who I Am?",
    "levels": "11",
    "abilityType": "Core / supplemental base-class ability",
    "description": "As a full-round action, loudly declare your name, titles and heritage. Anyone wishing to attack you physically or verbally must make a Will save: DC 10 + noble class level + Charisma modifier + Reputation bonus to skill checks. On failure, the listener cannot assault you. Even on success, listeners at least five levels below you are shaken (–2 attack rolls, saves and skill checks) for the combat.\nListeners must see and hear you and have reason to fear your power. The effect lasts until they can leave and collect their thoughts, after which it cannot be used on those people again. Listeners of equal Social Standing, and those at negative Social Standing relative to you, are immune. The GM also decides immunity through lack of fear; player characters should usually be unaffected. Core 2E p. 53.",
    "requirements": "",
    "source": "CR p. 53",
    "masterId": "classFeatures-41"
  },
  {
    "classKey": "noble",
    "className": "Noble",
    "name": "Enhanced Leadership",
    "levels": "6",
    "abilityType": "Core / supplemental base-class ability",
    "description": "At 6th noble level, gain Leadership for free; if already known, gain Skill Focus (Diplomacy) instead. With Leadership, add +1 to your Leadership score per full three noble levels: +2 at levels 6–8, +3 at 9–11, +4 at 12–14, +5 at 15–17, and +6 at 18 or higher. A multiclass character who already has Leadership can benefit earlier, gaining +1 at noble level 3. A single-class noble does not receive the bonus before gaining Leadership at level 6. Cohorts and followers need not be hereditary retainers or national troops. See the Leadership feat and its tables for recruitment limits.",
    "requirements": "Leadership-score bonus can begin at noble level 3 if Leadership is already possessed; free feat/replacement is at level 6.",
    "source": "CR p. 52–53",
    "masterId": "classFeatures-42"
  },
  {
    "classKey": "noble",
    "className": "Noble",
    "name": "Lead By Example",
    "levels": "5, 10, 15, 20",
    "abilityType": "Core / supplemental base-class ability",
    "description": "When your aid-another attack roll succeeds, choose to grant your ally a total +4 bonus to its attack roll or Defence at noble level 5. The total becomes +6 at level 10, +8 at level 15 and +10 at level 20 (ability description, p. 52).\nSource discrepancy: the class table (p. 51) labels this feature +2/+4/+6/+8, two less than the totals stated in the ability text. This entry follows the prose totals; the class table retains its printed labels. The source does not explicitly explain the difference.",
    "requirements": "",
    "source": "CR p. 51–52",
    "masterId": "classFeatures-43"
  },
  {
    "classKey": "noble",
    "className": "Noble",
    "name": "Rally",
    "levels": "16",
    "abilityType": "Core / supplemental base-class ability",
    "description": "As a full round action, the noble can rally his allies. Allies within a 30-foot radius gain a +2 morale bonus to all attack rolls and saving throws. Furthermore, if they are already affected by Terror (see page 376), they may make new saving throws at their original DCs to attempt to shake off the terror. This ability lasts for one round per class level. If the noble is attacked while using this ability he must make a Concentration check (DC 10 + damage received) or the rally is ineffective.",
    "requirements": "",
    "source": "CR p. 53",
    "masterId": "classFeatures-44"
  },
  {
    "classKey": "noble",
    "className": "Noble",
    "name": "Rank Hath Its Privileges",
    "levels": "1",
    "abilityType": "Core / supplemental base-class ability",
    "description": "The character is a noble within his native land. As such he possesses all benefits and privileges bestowed on one of noble birth and title. Depending on his country, such benefits might include the right to bear arms, the right to have armed and liveried retainers, the right of hospitality in another noble’s domain, the right to attend the king’s court and the right of trial by his peers. Along with these benefits, however, comes the responsibility to uphold them. The character is expected to uphold the nobility of the land and support the king (or Queen, Khan, Prince or Duke as may be appropriate). As such he is expected to behave in a manner befitting his station, to remain free of the suspicion of treason and to appear, in all ways, to be a peer of the realm. Should the character fail to uphold his status he will at best become a social outcast and at worst be executed for treason.",
    "requirements": "",
    "source": "CR p. 49",
    "masterId": "classFeatures-45"
  },
  {
    "classKey": "noble",
    "className": "Noble",
    "name": "Social Ability",
    "levels": "4, 9, 14, 19",
    "abilityType": "Core / supplemental base-class ability",
    "description": "The noble receives a social ability from the list below at levels 4, 9, 14 and 19. All gained abilities must be supported by roleplay and cannot be chosen without the approval of the Games Master. At the Games Master’s discretion, a noble may declare that he is spending his time off hunting instead of socialising, in which case he may choose a bonus feat from the following list instead of a social ability: Alertness or Skill Focus (Handle Animal, Ride or Survival).",
    "requirements": "Requires roleplay support and GM approval.",
    "source": "CR p. 49",
    "masterId": "classFeatures-46"
  },
  {
    "classKey": "noble",
    "className": "Noble",
    "name": "Social Ability Alternative - Hunting Bonus Feat",
    "levels": "4, 9, 14, 19",
    "abilityType": "Core feature choice",
    "description": "At the Games Master’s discretion a noble who spends his time off hunting may choose Alertness or Skill Focus (Handle Animal, Ride or Survival) instead of a social ability.",
    "requirements": "GM discretion; replaces a Social Ability selection.",
    "source": "CR p. 49",
    "masterId": "classFeatures-47"
  },
  {
    "classKey": "noble",
    "className": "Noble",
    "name": "Social Ability - Ally",
    "levels": "Selectable at 4, 9, 14 or 19",
    "abilityType": "Core selectable social ability",
    "description": "An influential ally may help when you contact them personally or send a message; distance may delay or prevent contact. The GM rolls 1d20 + your Charisma modifier + circumstance modifiers. Example modifiers: +2 for recently helping the ally, +4 for risking your life, or +6 or more for saving their life.\nExample DCs: 10 for a simple request or small loan; 15 for an introduction to someone of equal status; 25 or higher for physical help such as soldiers. Request aid once per month. Each request in successive months raises the DC by 2. You may select this ability again for a different ally; benefits do not stack.",
    "requirements": "Requires roleplay support and GM approval; selected with a Social Ability choice at level 4, 9, 14 or 19.",
    "source": "CR p. 49–50",
    "masterId": "classFeatures-48"
  },
  {
    "classKey": "noble",
    "className": "Noble",
    "name": "Social Ability - Comeliness",
    "levels": "Selectable at 4, 9, 14 or 19",
    "abilityType": "Core selectable social ability",
    "description": "You take a pride in your appearance and are naturally well dressed and groomed. You receive a +2 circumstance bonus to all Charisma-based skill checks in situations where your appearance might be important.",
    "requirements": "Requires roleplay support and GM approval; selected with a Social Ability choice at level 4, 9, 14 or 19.",
    "source": "CR p. 50",
    "masterId": "classFeatures-49"
  },
  {
    "classKey": "noble",
    "className": "Noble",
    "name": "Social Ability - Entertainer",
    "levels": "Selectable at 4, 9, 14 or 19",
    "abilityType": "Core selectable social ability",
    "description": "You are highly regarded at court as much for your skills as a poet, singer or other entertainer as for your noble blood. You gain a +2 competence bonus to all Perform checks. Furthermore, you may use a performance of one of your works, such as a poem or play, to make a political point. Creating and performing such a work takes one week and requires a Perform check. By doing so, you may achieve one of the following effects: * Attempt to alter the attitude of one or more people using your Perform check result as though it were a Diplomacy check result. * Ruin another’s Reputation: The DC for this is (10 + ¼ of target’s Reputation). If successful, the target immediately loses 50% of his base Reputation (round up) until he can clear his name. This ability can also be used to restore a damaged Reputation. * Increase the Reputation bonus from a particular deed by +1, to a maximum of +5. The DC is (10 + (the current Reputation bonus of the deed × 3)).",
    "requirements": "Requires roleplay support and GM approval; selected with a Social Ability choice at level 4, 9, 14 or 19.",
    "source": "CR p. 50",
    "masterId": "classFeatures-50"
  },
  {
    "classKey": "noble",
    "className": "Noble",
    "name": "Social Ability - Etiquette",
    "levels": "Selectable at 4, 9, 14 or 19",
    "abilityType": "Core selectable social ability",
    "description": "Smooth over the social stigma of a faux pas committed by yourself, companions or someone else, without undoing the mistake itself. If someone deliberately tries to cause a social incident, make opposed Diplomacy checks with applicable modifiers; Etiquette grants +2 on this check. Use this ability 1 + Charisma modifier times per day, minimum once.",
    "requirements": "Requires roleplay support and GM approval; selected with a Social Ability choice at level 4, 9, 14 or 19.",
    "source": "CR p. 50–51",
    "masterId": "classFeatures-51"
  },
  {
    "classKey": "noble",
    "className": "Noble",
    "name": "Social Ability - Family Ties",
    "levels": "Selectable at 4, 9, 14 or 19",
    "abilityType": "Core selectable social ability",
    "description": "Your family is willing to delay important tasks to help, and expects reciprocal support. Contact a relative personally or by message; distance may make this difficult or impossible. The GM rolls 1d20 + your Charisma modifier + circumstance modifiers: examples include +2 for a recent favour or +4/+6 for risking your life for the family.\nExample DCs: 10–15 for lodging while recovering; 15–20 for armed assistance against bandits; 35–40 for kidnapping a baron for ransom, with serious family consequences for failure. The GM sets the DC according to the request and relationship. Family may have less influence than an Ally but are more loyal and persistent.",
    "requirements": "Requires roleplay support and GM approval; selected with a Social Ability choice at level 4, 9, 14 or 19.",
    "source": "CR p. 51",
    "masterId": "classFeatures-52"
  },
  {
    "classKey": "noble",
    "className": "Noble",
    "name": "Social Ability - Improved Standing",
    "levels": "Selectable at 4, 9, 14 or 19",
    "abilityType": "Core selectable social ability",
    "description": "You may increase your Social Standing by +2, to a maximum of +9. This also increases your Reputation.",
    "requirements": "Requires roleplay support and GM approval; selected with a Social Ability choice at level 4, 9, 14 or 19.",
    "source": "CR p. 51",
    "masterId": "classFeatures-53"
  },
  {
    "classKey": "noble",
    "className": "Noble",
    "name": "Social Ability - Refuge",
    "levels": "Selectable at 4, 9, 14 or 19",
    "abilityType": "Core selectable social ability",
    "description": "You have some hidden place where you will always be welcomed and can feel safe. Your refuge might be the home of another noble, a travelling merchant caravan or just a cave outfitted for your comfort. Whatever the case, it is almost always open to you, unless of course someone else gets there first.",
    "requirements": "Requires roleplay support and GM approval; selected with a Social Ability choice at level 4, 9, 14 or 19.",
    "source": "CR p. 52",
    "masterId": "classFeatures-54"
  },
  {
    "classKey": "noble",
    "className": "Noble",
    "name": "Social Ability - Savoir-Faire",
    "levels": "Selectable at 4, 9, 14 or 19",
    "abilityType": "Core selectable social ability",
    "description": "You can try to impress witnesses by performing any task with style. Make the normal check; a result at least 5 above its DC succeeds with exceptional flair. The GM may award an appropriate benefit, such as a later initiative or Charisma-based skill bonus; no fixed numerical bonus is specified.\nAfter a bad failure, make a Bluff check as a free action to make it appear intentional. The GM sets the DC, usually 15 or 20, with higher results appearing more convincing. As a free action, you may also make a Diplomacy check to oppose someone trying to embarrass you, even when unaware of the attempt; the GM may roll for you.",
    "requirements": "Requires roleplay support and GM approval; selected with a Social Ability choice at level 4, 9, 14 or 19.",
    "source": "CR p. 52",
    "masterId": "classFeatures-55"
  },
  {
    "classKey": "noble",
    "className": "Noble",
    "name": "Social Ability - Secrets",
    "levels": "Selectable at 4, 9, 14 or 19",
    "abilityType": "Core selectable social ability",
    "description": "You have information about some other famous or influential character. You can gain a +4 circumstance bonus to Diplomacy or Intimidate checks against that character once per session. Alternatively, you can reveal this secret, which is invariably damaging to the character’s reputation, standing, wealth or position in society. This social feature may be selected more than once. Its benefits do not stack. Each new secrets social feature represents a new victim of your blackmailing ways.",
    "requirements": "Requires roleplay support and GM approval; selected with a Social Ability choice at level 4, 9, 14 or 19.",
    "source": "CR p. 52",
    "masterId": "classFeatures-56"
  },
  {
    "classKey": "noble",
    "className": "Noble",
    "name": "Social Ability - Smear Others",
    "levels": "Selectable at 4, 9, 14 or 19",
    "abilityType": "Core selectable social ability",
    "description": "Usually spend at least one night socialising with an audience to worsen its attitude toward another person, using Diplomacy. The audience need only know the target’s name or reputation. Its initial attitude toward the target when they arrive reflects your influence.\nDiplomacy DCs by initial attitude and desired attitude:\nUnfriendly → Hostile: 15.\nIndifferent → Hostile: 20; → Unfriendly: 15.\nFriendly → Hostile: 25; → Unfriendly: 20; → Indifferent: 15.\nHelpful → Hostile: 30; → Unfriendly: 25; → Indifferent: 20; → Friendly: 15.\nAdd +5 to the DC if people in the audience know the target personally.",
    "requirements": "Requires roleplay support and GM approval; selected with a Social Ability choice at level 4, 9, 14 or 19.",
    "source": "CR p. 52",
    "masterId": "classFeatures-57"
  },
  {
    "classKey": "noble",
    "className": "Noble",
    "name": "Social Ability - Born Officer",
    "levels": "4, 9, 14, 19",
    "abilityType": "Supplemental alternative / replacement",
    "description": "Add either your Strength bonus or your Dexterity bonus to your Leadership score when the cohorts chosen are soldiers, militiamen or similar military folk.",
    "requirements": "Uses a Noble Social Ability selection at level 4, 9, 14 or 19. Adds one of the two ability bonuses, not both; military cohort requirement applies.",
    "source": "WC p. 28",
    "masterId": "classFeatures-58"
  },
  {
    "classKey": "noble",
    "className": "Noble",
    "name": "Social Ability - Fighting School",
    "levels": "4, 9, 14, 19",
    "abilityType": "Supplemental alternative / replacement",
    "description": "Choose a bonus feat that has a Base Attack Bonus prerequisite, provided you meet all of the other prerequisites.\nSource wording: it requires “all of the rest” of the prerequisites. Whether this expressly waives the BAB threshold is not stated separately; confirm that interpretation with the GM rather than silently adding or waiving it.",
    "requirements": "Uses a Noble Social Ability selection. The feat must have a BAB prerequisite; all other prerequisites apply. Template-granting feats remain outside the workbook’s available options.",
    "source": "WC p. 28",
    "masterId": "classFeatures-59"
  },
  {
    "classKey": "noble",
    "className": "Noble",
    "name": "Social Ability - Soldiery Training",
    "levels": "4, 9, 14, 19",
    "abilityType": "Supplemental alternative / replacement",
    "description": "Choose one Formation Combat style. If you choose this Social Ability twice, the improved version of a previously chosen style becomes available. You count as a soldier for contributing to allied soldiers’ or nobles’ formations. Use the selected formation’s normal participant and equipment requirements.",
    "requirements": "Uses a Noble Social Ability selection at level 4, 9, 14 or 19. An improved formation requires its previously chosen basic style.",
    "source": "WC p. 28",
    "masterId": "classFeatures-60"
  },
  {
    "classKey": "noble",
    "className": "Noble",
    "name": "Social Ability - Threaten",
    "levels": "4, 9, 14, 19",
    "abilityType": "Supplemental alternative / replacement",
    "description": "Once per combat, take a standard action to threaten sentient opponents who know who you are, subject to GM discretion. Each target first makes the printed Reputation check with a modifier equal to your Noble class levels. A target that succeeds, recognising you, must immediately pass Will DC 15 or withdraw from combat in fear.",
    "requirements": "Uses a Noble Social Ability selection, not Wealth. The paragraph does not provide the recognition-check DC or a fear duration; apply the relevant Reputation rules/GM ruling rather than inventing fixed values.",
    "source": "WC p. 28–29",
    "masterId": "classFeatures-61"
  },
  {
    "classKey": "noble",
    "className": "Noble",
    "name": "Special Regional Feature",
    "levels": "2, 7, 12, 17",
    "abilityType": "Core / supplemental base-class ability",
    "description": "At noble level 2, gain the bonuses of your selected regional feature. All associated bonuses increase by +1 at levels 7, 12 and 17. Campaign regional options are listed separately. The Core rule supplies the progression; its published regional packages are not automatic mappings for another setting.",
    "requirements": "Each time this feature is gained, the regional bonuses increase by +1.",
    "source": "CR p. 49",
    "masterId": "classFeatures-62"
  },
  {
    "classKey": "noble",
    "className": "Noble",
    "name": "Special Regional Feature - Auvrenne",
    "legacyCountry": "Caldrayne",
    "levels": "2, 7, 12, 17",
    "abilityType": "Core feature choice",
    "description": "+1 Attack with Broadsword, Hunting bow, Heavy lance; +1 Ride",
    "requirements": "Each time this feature is gained, the regional bonuses increase by +1.",
    "source": "HBC p. N/A",
    "masterId": "classFeatures-63"
  },
  {
    "classKey": "noble",
    "className": "Noble",
    "name": "Special Regional Feature - Corvayne League",
    "legacyCountry": "Corvayne",
    "levels": "2, 7, 12, 17",
    "abilityType": "Core feature choice",
    "description": "+1 Attack with Broadsword and Arming sword; +1 Parry Defence.",
    "requirements": "Each time this feature is gained, the regional bonuses increase by +1.",
    "source": "HBC p. N/A",
    "masterId": "classFeatures-64"
  },
  {
    "classKey": "noble",
    "className": "Noble",
    "name": "Special Regional Feature - Sorenza",
    "legacyCountry": "Mournesse",
    "levels": "2, 7, 12, 17",
    "abilityType": "Core feature choice",
    "description": "+1 Attack with Broadsword, Hunting bow; +1 Knowledge (History)",
    "requirements": "Each time this feature is gained, the regional bonuses increase by +1.",
    "source": "HBC p. N/A",
    "masterId": "classFeatures-65"
  },
  {
    "classKey": "noble",
    "className": "Noble",
    "name": "Special Regional Feature - Hohenmark",
    "legacyCountry": "Thalmyr",
    "levels": "2, 7, 12, 17",
    "abilityType": "Core feature choice",
    "description": "+1 Attack with Pike, Crossbow; +1 Prfession (Soldier) and Diplomacy",
    "requirements": "Each time this feature is gained, the regional bonuses increase by +1.",
    "source": "HBC p. N/A",
    "masterId": "classFeatures-66"
  },
  {
    "classKey": "noble",
    "className": "Noble",
    "name": "Special Regional Feature - Valcera",
    "legacyCountry": "Vel Morath",
    "levels": "2, 7, 12, 17",
    "abilityType": "Core feature choice",
    "description": "+1 Attack with Dagger, Short Sword and Poniard; +1 Reflex saves.",
    "requirements": "Each time this feature is gained, the regional bonuses increase by +1.",
    "source": "HBC p. N/A",
    "masterId": "classFeatures-67"
  },
  {
    "classKey": "noble",
    "className": "Noble",
    "name": "Special Regional Feature - Skarnholm",
    "legacyCountry": "Skarnholl",
    "levels": "2, 7, 12, 17",
    "abilityType": "Core feature choice",
    "description": "+1 Attack with Battle Axe & Nordhimer Double Axe; +1 Knowledge (Arcane); +1 Fortitude Saves",
    "requirements": "Each time this feature is gained, the regional bonuses increase by +1.",
    "source": "HBC p. N/A",
    "masterId": "classFeatures-68"
  },
  {
    "classKey": "noble",
    "className": "Noble",
    "name": "Special Regional Feature - Sembara",
    "legacyCountry": "Xhombara",
    "levels": "2, 7, 12, 17",
    "abilityType": "Core feature choice",
    "description": "+1 Attack with War Spear and Hunting bow; +1 Perform (ritual) and Craft (alchemy).",
    "requirements": "Each time this feature is gained, the regional bonuses increase by +1.",
    "source": "HBC p. N/A",
    "masterId": "classFeatures-69"
  },
  {
    "classKey": "noble",
    "className": "Noble",
    "name": "Special Regional Feature - Kharveti",
    "legacyCountry": "Kar Vossak",
    "levels": "2, 7, 12, 17",
    "abilityType": "Core feature choice",
    "description": "+1 Attack with Warhammer; +1 Climb, Survival, Knowledge (dungeoneering), Sense Motive and Diplomacy",
    "requirements": "Each time this feature is gained, the regional bonuses increase by +1.",
    "source": "HBC p. N/A",
    "masterId": "classFeatures-70"
  },
  {
    "classKey": "noble",
    "className": "Noble",
    "name": "Special Regional Feature - Varazan",
    "legacyCountry": "Uldara",
    "levels": "2, 7, 12, 17",
    "abilityType": "Core feature choice",
    "description": "+1 Attack with Sabre; +1 Knowledge (local), Perception, Ride, Survival, and Appraise",
    "requirements": "Each time this feature is gained, the regional bonuses increase by +1.",
    "source": "HBC p. N/A",
    "masterId": "classFeatures-71"
  },
  {
    "classKey": "noble",
    "className": "Noble",
    "name": "Special Regional Feature - Tazir",
    "legacyCountry": "Qadiraq",
    "levels": "2, 7, 12, 17",
    "abilityType": "Core feature choice",
    "description": "+1 Attack with Kukri and Arming Sword: +1 Knowledge (Local), Appraise, Diplomacy",
    "requirements": "Each time this feature is gained, the regional bonuses increase by +1.",
    "source": "HBC p. N/A",
    "masterId": "classFeatures-72"
  },
  {
    "classKey": "noble",
    "className": "Noble",
    "name": "Special Regional Feature - Nesaret",
    "legacyCountry": "Sarhaddon",
    "levels": "2, 7, 12, 17",
    "abilityType": "Core feature choice",
    "description": "+1 Attack with Stygian longbow; +1 magic attack; +1 Knowledge (arcana).",
    "requirements": "Each time this feature is gained, the regional bonuses increase by +1.",
    "source": "HBC p. N/A",
    "masterId": "classFeatures-73"
  },
  {
    "classKey": "noble",
    "className": "Noble",
    "name": "Special Regional Feature - Kashara",
    "legacyCountry": "Tazul Kor",
    "levels": "2, 7, 12, 17",
    "abilityType": "Core feature choice",
    "description": "+1 Attack with Tulwar; +1 Diplomacy, Knowledge (nobility), Gather Information and Sense Motive.",
    "requirements": "Each time this feature is gained, the regional bonuses increase by +1.",
    "source": "HBC p. N/A",
    "masterId": "classFeatures-74"
  },
  {
    "classKey": "noble",
    "className": "Noble",
    "name": "Special Regional Feature - Lianshu",
    "legacyCountry": "Keshtovar",
    "levels": "2, 7, 12, 17",
    "abilityType": "Core feature choice",
    "description": "+1 Magic Attack; +1 all Knowledge checks.",
    "requirements": "Each time this feature is gained, the regional bonuses increase by +1.",
    "source": "HBC p. N/A",
    "masterId": "classFeatures-75"
  },
  {
    "classKey": "noble",
    "className": "Noble",
    "name": "Special Regional Feature - Hyboria",
    "levels": "2, 7, 12, 17",
    "abilityType": "Core feature choice",
    "description": "+1 attack with broadsword, hunting bow, heavy lance and war spear.",
    "requirements": "Each time this feature is gained, the regional bonuses increase by +1.",
    "source": "CR p. 50",
    "masterId": "classFeatures-76"
  },
  {
    "classKey": "noble",
    "className": "Noble",
    "name": "Special Regional Feature - Hyrkania",
    "levels": "2, 7, 12, 17",
    "abilityType": "Core feature choice",
    "description": "+1 attack with Hyrkanian longbow, scimitar and tulwar; +1 Intimidate and Ride.",
    "requirements": "Each time this feature is gained, the regional bonuses increase by +1.",
    "source": "CR p. 50",
    "masterId": "classFeatures-77"
  },
  {
    "classKey": "noble",
    "className": "Noble",
    "name": "Special Regional Feature - Khitai",
    "levels": "2, 7, 12, 17",
    "abilityType": "Core feature choice",
    "description": "+1 magic attack; +1 all Knowledge checks.",
    "requirements": "Each time this feature is gained, the regional bonuses increase by +1.",
    "source": "CR p. 50",
    "masterId": "classFeatures-78"
  },
  {
    "classKey": "noble",
    "className": "Noble",
    "name": "Special Regional Feature - Kush",
    "levels": "2, 7, 12, 17",
    "abilityType": "Core feature choice",
    "description": "+1 attack with war spear and hunting bow; +1 Perform (ritual) and Craft (alchemy).",
    "requirements": "Each time this feature is gained, the regional bonuses increase by +1.",
    "source": "CR p. 50",
    "masterId": "classFeatures-79"
  },
  {
    "classKey": "noble",
    "className": "Noble",
    "name": "Special Regional Feature - Shem",
    "levels": "2, 7, 12, 17",
    "abilityType": "Core feature choice",
    "description": "+1 attack with Shemite longbow and scimitar; +1 Bluff and Sense Motive; +1 Fortitude saves.",
    "requirements": "Each time this feature is gained, the regional bonuses increase by +1.",
    "source": "CR p. 50",
    "masterId": "classFeatures-80"
  },
  {
    "classKey": "noble",
    "className": "Noble",
    "name": "Special Regional Feature - Stygia",
    "levels": "2, 7, 12, 17",
    "abilityType": "Core feature choice",
    "description": "+1 attack with Stygian longbow; +1 magic attack; +1 Handle Animal and Knowledge (arcana).",
    "requirements": "Each time this feature is gained, the regional bonuses increase by +1.",
    "source": "CR p. 50",
    "masterId": "classFeatures-81"
  },
  {
    "classKey": "noble",
    "className": "Noble",
    "name": "Special Regional Feature - Vendhya",
    "levels": "2, 7, 12, 17",
    "abilityType": "Core feature choice",
    "description": "+1 attack with light lance and scimitar; +1 Diplomacy, Knowledge (nobility), Gather Information and Sense Motive.",
    "requirements": "Each time this feature is gained, the regional bonuses increase by +1.",
    "source": "CR p. 50",
    "masterId": "classFeatures-82"
  },
  {
    "classKey": "noble",
    "className": "Noble",
    "name": "Special Regional Feature - Zamora",
    "levels": "2, 7, 12, 17",
    "abilityType": "Core feature choice",
    "description": "+1 attack with dagger, short sword and poniard; +1 Reflex saves.",
    "requirements": "Each time this feature is gained, the regional bonuses increase by +1.",
    "source": "CR p. 50",
    "masterId": "classFeatures-83"
  },
  {
    "classKey": "noble",
    "className": "Noble",
    "name": "Special Regional Feature - Zingara",
    "levels": "2, 7, 12, 17",
    "abilityType": "Core feature choice",
    "description": "+1 attack with broadsword and arming sword; +1 Parry Defence.",
    "requirements": "Each time this feature is gained, the regional bonuses increase by +1.",
    "source": "CR p. 50",
    "masterId": "classFeatures-84"
  },
  {
    "classKey": "noble",
    "className": "Noble",
    "name": "Title / Noble Status",
    "levels": "1",
    "abilityType": "Core / supplemental base-class ability",
    "description": "Title (p. 49): a noble title in your native country grants Social Standing +5. Direct heirs may inherit a parent’s title; other nobles may improve their title through notable martial or diplomatic deeds. The Core book recommends that starting adventurers not already be landed nobles.\nEntering the class after play begins (p. 53): a character who did not start as a noble needs special GM permission to gain a noble level, for example after becoming ennobled during play. This is the general class-entry rule.\nEx-nobles (p. 53): normally retain their class features. Public exile or flight in disgrace may cost some or all benefits at the GM’s discretion, decided case by case; exile does not automatically remove every benefit.",
    "requirements": "",
    "source": "CR p. 49, 53",
    "masterId": "classFeatures-85",
    "aliases": [
      "Title"
    ]
  },
  {
    "classKey": "noble",
    "className": "Noble",
    "name": "Wealth",
    "levels": "1",
    "abilityType": "Core / supplemental base-class ability",
    "description": "In addition to normal starting money and equipment, receive a family stipend of 200 sp plus 200 sp per positive point of Charisma modifier. A zero or negative modifier adds nothing to the base 200 sp. Some or all of the initial stipend may be spent on starting equipment. Receive the same allowance annually, but publicly squandering it forfeits the allowance.",
    "requirements": "",
    "source": "CR p. 49",
    "masterId": "classFeatures-86"
  },
  {
    "classKey": "noble",
    "className": "Noble",
    "name": "Well-Equipped",
    "levels": "1",
    "abilityType": "Supplemental alternative / replacement",
    "description": "Replace Wealth with an equipment allowance: 500 sp + 100 sp per point of positive Charisma modifier, in addition to normal starting resources. Spend the entire allowance on weapons, armour, clothing or equipment; other starting funds may supplement it. Receive the same equipment allowance again each year on your birthday from family stockpiles.",
    "requirements": "Replaces Wealth. This is an equipment allowance, not unrestricted cash; item catalogues remain separate.",
    "source": "WC p. 28",
    "masterId": "classFeatures-87"
  },
  {
    "classKey": "nomad",
    "className": "Nomad",
    "name": "Bonus Feat",
    "levels": "2, 7, 12, 17",
    "abilityType": "Core / supplemental base-class ability",
    "description": "At nomad levels 2, 7, 12 and 17, choose a bonus feat from: Far Shot, Great Fortitude, Leadership, Lightning Reflexes, Horde, Improved Precise Shot, Mounted Archery, Mounted Combat, Point Blank Shot, Precise Shot, Rapid Shot, Ride-By Attack, Shot on the Run, Self-Sufficient, Spirited Charge, Stealthy, Toughness, or Weapon Focus (scimitar, tulwar, light lance or any bow). You must meet the usual prerequisites.",
    "requirements": "Meet the feat’s prerequisites. The inherited Weapon Focus (sabre) option is not in Core 2E p. 56; its source remains unverified.",
    "source": "CR p. 56",
    "masterId": "classFeatures-88"
  },
  {
    "classKey": "nomad",
    "className": "Nomad",
    "name": "Born to the Saddle",
    "levels": "1, 7, 13",
    "abilityType": "Core / supplemental base-class ability",
    "description": "Nomads devote an enormous amount of time to riding, studying, caring for and going to war with horses and camels. They are able to select the finest steeds, beasts with just the right blend of fierceness, speed and strength to be perfect mounts for battle. If a nomad makes a successful Handle Animal or Ride check (DC 15), he can discern the precise number of Hit Dice and hit points of any camel, horse or pony. This ability takes 1d6 rounds to perform and the nomad must be within five feet of the creature to be assessed. From 7th level, the nomad can also determine the creature’s precise ability scores (Strength, Dexterity and so forth) if he succeeds at the Handle Animal or Ride check. At 13th level, the nomad can determine all the above information as a free action, a number of times per round equal to his Wisdom modifier + 3, for any riding animal that he can see.",
    "requirements": "",
    "source": "CR p. 56",
    "masterId": "classFeatures-89"
  },
  {
    "classKey": "nomad",
    "className": "Nomad",
    "name": "Diehard",
    "levels": "6",
    "abilityType": "Core / supplemental base-class ability",
    "description": "At 6th level, the nomad gains Diehard as a bonus feat. If he already has Diehard, he instead gains Toughness.",
    "requirements": "",
    "source": "CR p. 56",
    "masterId": "classFeatures-90"
  },
  {
    "classKey": "nomad",
    "className": "Nomad",
    "name": "Endurance",
    "levels": "3",
    "abilityType": "Core / supplemental base-class ability",
    "description": "At 3rd level, the nomad gains Endurance as a bonus feat. If he already has Endurance, he instead gains Diehard.",
    "requirements": "",
    "source": "CR p. 56",
    "masterId": "classFeatures-91"
  },
  {
    "classKey": "nomad",
    "className": "Nomad",
    "name": "Favoured Terrain",
    "levels": "1, 4, 8, 9, 12, 14, 16, 19, 20",
    "abilityType": "Core / supplemental base-class ability",
    "description": "Choose Plains or Desert as your first favoured terrain at level 1, or choose a particular region. At level 9, gain a second terrain or region. In a favoured terrain while wearing light or no armour, gain a circumstance bonus to Hide, Listen, Move Silently, Search, Spot and Survival, plus an equal dodge bonus to Dodge Defence. A selected region also adds its bonus to Reputation within that region.\nEach terrain starts at +1. First terrain: +2 at level 4, +3 at 8, +4 at 12, +5 at 16 and +6 at 20. Second terrain: +2 at level 14 and +3 at 19.\nFor the terrain occupied: at +2, gain +10 feet movement (circumstance); at +3, use Hide without normal cover or concealment; at +4, movement becomes +20 feet, replacing +10; at +5, use Hide while observed.",
    "requirements": "In the relevant favoured terrain; light or no armour.",
    "source": "CR p. 55–56",
    "masterId": "classFeatures-92"
  },
  {
    "classKey": "nomad",
    "className": "Nomad",
    "name": "Mobility / Improved Mobility / Greater Mobility",
    "levels": "5, 10, 15",
    "abilityType": "Core / supplemental base-class ability",
    "description": "From 5th level onwards the nomad gets a +4 dodge bonus to Dodge Defence against attacks of opportunity when he moves out of or within a threatened area. If the nomad already has mobility from some other source, such as from being a 5th level barbarian, he instead gains improved mobility (see below). Note that mobility does not apply if the nomad is mounted. From 10th level onwards the nomad never provokes attacks of opportunity, whatever he does, so long as he moves at least 10 feet during that combat round. If the nomad somehow already has improved mobility, he instead gains greater mobility (see below). Note that improved mobility does not apply if the nomad is mounted. From 15th level onwards the nomad may move up to full speed as part of a full attack action rather than merely take a five-foot step. He may move and attack in any order, so he might for example move five feet, attack once, move five feet, attack twice more and then move again for the remaining 20 feet of his movement. If the nomad somehow already has greater mobility, he instead gains mounted mobility (see below). Note that greater mobility does not apply if the nomad is mounted or wearing heavy armour.",
    "requirements": "Normally unmounted; Greater Mobility also excludes heavy armour. Mounted Mobility overrides the mounted restriction.",
    "source": "CR p. 56",
    "masterId": "classFeatures-93"
  },
  {
    "classKey": "nomad",
    "className": "Nomad",
    "name": "Mounted Mobility",
    "levels": "20",
    "abilityType": "Core / supplemental base-class ability",
    "description": "When he reaches 20th level, the nomad may use the mobility, improved mobility and greater mobility class features even when he is mounted. All the benefits of those class features apply equally to his mount.",
    "requirements": "Applies the three Mobility features to rider and mount. Other conditions of those features still apply.",
    "source": "CR p. 56",
    "masterId": "classFeatures-94"
  },
  {
    "classKey": "nomad",
    "className": "Nomad",
    "name": "Nomad Charge",
    "levels": "4, 11, 18",
    "abilityType": "Core / supplemental base-class ability",
    "description": "A nomad of 4th level or higher gains a +1 circumstance bonus to attack and damage rolls for any charge attack he makes. The bonus applies whether he makes the charge on foot or upon a mount of some kind. This bonus increases to +2 at 11th level and to +3 at 18th level.",
    "requirements": "",
    "source": "CR p. 56",
    "masterId": "classFeatures-95"
  },
  {
    "classKey": "nomad",
    "className": "Nomad",
    "name": "Track",
    "levels": "1",
    "abilityType": "Core / supplemental base-class ability",
    "description": "At 1st level the nomad gains the Track feat for free. If he already has the Track feat, he instead gains the Skill Focus (Survival) feat.",
    "requirements": "",
    "source": "CR p. 55",
    "masterId": "classFeatures-96"
  },
  {
    "classKey": "nomad",
    "className": "Nomad",
    "name": "Common Threat",
    "levels": "1, 9",
    "abilityType": "Supplemental alternative / replacement",
    "description": "When a Favoured Terrain choice would be gained at level 1 or 9, you may instead choose a common local enemy or creature category, subject to GM approval of its breadth. Choosing this at level 1 still permits either Common Threat or Favoured Terrain at level 9.\nAgainst the chosen threat, gain +1 to Spot, Listen, Sense Motive and Survival checks outside combat, and +1 to attack and damage rolls. The bonus becomes +2 at level 4, +3 at 8, +4 at 12, +5 at 16 and +6 at 20.\nThe ability can affect a maximum number of targets equal to your Charisma bonus. This is a target limit, not a limit on the number of threat categories chosen.",
    "requirements": "Replaces a Favoured Terrain selection. The source does not give a minimum target count, target-selection action or reset timing; these remain for GM clarification. Choose threats appropriate to the homebrew setting.",
    "source": "WC p. 29",
    "masterId": "classFeatures-97"
  },
  {
    "classKey": "pirate",
    "className": "Pirate",
    "name": "Bite Sword",
    "levels": "7",
    "abilityType": "Core / supplemental base-class ability",
    "description": "The pirate often finds it useful to carry his cutlass in his teeth when boarding an enemy ship or clambering up the walls of a coastal fortress on a night raid. He has no time to replace the blade in its scabbard but he has learned how to hold it in his jaws. Up to once per round, as a free action, a pirate of 7th level or higher can place any light weapon or any one-handed slashing weapon in his mouth and carry it securely there for up to 3 + Strength modifier rounds (3 + Strength modifier minutes if it is a light weapon), before taking it back into his hand as a free action. While carrying his weapon in his mouth in this manner, the pirate can act normally, though he may not attack with the weapon in his mouth and his speech may be somewhat muffled.",
    "requirements": "N/A",
    "source": "CR p. 59",
    "masterId": "classFeatures-98"
  },
  {
    "classKey": "pirate",
    "className": "Pirate",
    "name": "Ferocious Attack",
    "levels": "1, 7, 13, 19",
    "abilityType": "Core / supplemental base-class ability",
    "description": "Declare a ferocious attack on the first round of combat. At pirate level 1, gain +2 to Initiative and all melee attack and damage rolls that round, but take –2 Defence. You cannot sneak attack during that round.\nAt level 7, the bonuses become +4 and the Defence penalty –4; also gain one additional attack at your highest attack bonus in the first round. At level 13, the bonuses become +6 and the penalty –6. Opponents you strike and damage in the first round must then make a Will save (DC 10 + half pirate class level + Charisma bonus) or be stunned by fear for 1d4 rounds. A successful first-round coup de grace increases the DC of Will saves called for by this feature by +2.\nAt level 19, the bonuses become +8 and the penalty –8. If you strike an opponent in the first round, that opponent’s allies who observe the ferocious attack must make the same Will save or take –2 on attack rolls for 1d4 rounds.",
    "requirements": "First round of combat only; prevents sneak attacks that round.",
    "source": "CR p. 58–59",
    "masterId": "classFeatures-99"
  },
  {
    "classKey": "pirate",
    "className": "Pirate",
    "name": "Mobility / Improved Mobility / Greater Mobility",
    "levels": "5, 10, 15",
    "abilityType": "Core / supplemental base-class ability",
    "description": "Mobility (level 5): +4 dodge bonus to Dodge Defence against attacks of opportunity caused by moving out of or within a threatened area. If you already have Mobility, gain Improved Mobility instead.\nImproved Mobility (level 10): you provoke no attacks of opportunity, whatever you do, provided you move at least 10 feet during that combat round. If you already have Improved Mobility, gain Greater Mobility instead.\nGreater Mobility (level 15): move up to full speed as part of a full attack, interspersing movement and attacks in any order. Mobility and Improved Mobility do not apply while mounted. Greater Mobility does not apply while mounted or in heavy armour. The Pirate entry grants no replacement if Greater Mobility is already known.",
    "requirements": "Unmounted; Greater Mobility also excludes heavy armour. Pirate does not gain Nomad’s Mounted Mobility upgrade.",
    "source": "CR p. 59–60",
    "masterId": "classFeatures-100"
  },
  {
    "classKey": "pirate",
    "className": "Pirate",
    "name": "Navigation",
    "levels": "10",
    "abilityType": "Core / supplemental base-class ability",
    "description": "At 10th level the pirate gains Navigation as a bonus feat. He need not meet the prerequisites for the feat. If he already has Navigation, he gains Skill Focus (Profession (sailor)).",
    "requirements": "Navigation prerequisites waived; if already known, gain Skill Focus (Profession (sailor)).",
    "source": "CR p. 59",
    "masterId": "classFeatures-101"
  },
  {
    "classKey": "pirate",
    "className": "Pirate",
    "name": "Pirate Code",
    "levels": "2",
    "abilityType": "Core / supplemental base-class ability",
    "description": "At pirate level 2, select one signalling code: Barachan Smoke and Rockets, Black Coast Drums, Vilayet Sea Flags or Zingaran Trumpets. It functions like an additional language for communicating with others who know that code. See the individual choices for range, transmission time and sender check (Core 2E pp. 406–407).\nListed ranges assume clear visibility and no competing sounds; the GM reduces them for adverse conditions. Visual signals cannot exceed visibility (fog may reduce this below 100 feet). Raging seas or hurricanes halve audible-signal ranges. Times are for a simple one-sentence message. Complex messages may require spelling out and take up to ten times as long; the GM may raise the sender’s check DC by +5 or more.",
    "requirements": "Both parties must know the code and have the means to send/receive it. Published names identify source options, not required homebrew origins.",
    "source": "CR p. 59, 406–407",
    "masterId": "classFeatures-102"
  },
  {
    "classKey": "pirate",
    "className": "Pirate",
    "name": "Pirate Code - Barachan",
    "levels": "2",
    "abilityType": "Core feature choice",
    "description": "Smoke and rockets: average clear-visibility range 4 miles. A simple rocket message takes 1 round; a smoke message takes 10 rounds. Sender makes Profession (sailor) DC 20. Rockets convey only the simplest messages. Smoke allows more complex messages but needs a sizeable bonfire or galley fire. Apply the shared visibility, noise and complexity rules in Pirate Code.",
    "requirements": "One Pirate Code choice at level 2; no homebrew regional mapping is implied.",
    "source": "CR p. 59, 406–407",
    "masterId": "classFeatures-103"
  },
  {
    "classKey": "pirate",
    "className": "Pirate",
    "name": "Pirate Code - Black Coast",
    "levels": "2",
    "abilityType": "Core feature choice",
    "description": "Drums: average range 1,000 feet; 4 rounds per simple message; sender makes Perform (drums) DC 15. Works regardless of visibility. Complex communication is relatively slow. Apply the shared visibility, noise and complexity rules in Pirate Code.",
    "requirements": "One Pirate Code choice at level 2; no homebrew regional mapping is implied.",
    "source": "CR p. 59, 406–407",
    "masterId": "classFeatures-104"
  },
  {
    "classKey": "pirate",
    "className": "Pirate",
    "name": "Pirate Code - Vilayet Sea",
    "levels": "2",
    "abilityType": "Core feature choice",
    "description": "Flags: average clear-visibility range 2 miles; 2 rounds per simple message; sender makes Profession (sailor) DC 20. Requires a well-maintained set of flags. Apply the shared visibility, noise and complexity rules in Pirate Code.",
    "requirements": "One Pirate Code choice at level 2; no homebrew regional mapping is implied.",
    "source": "CR p. 59, 406–407",
    "masterId": "classFeatures-105"
  },
  {
    "classKey": "pirate",
    "className": "Pirate",
    "name": "Pirate Code - Zingaran",
    "levels": "2",
    "abilityType": "Core feature choice",
    "description": "Trumpets: average range 500 feet; 2 rounds per simple message; sender makes Perform (trumpet) DC 15. Allows fairly complex communication in a short time. Apply the shared visibility, noise and complexity rules in Pirate Code.",
    "requirements": "One Pirate Code choice at level 2; no homebrew regional mapping is implied.",
    "source": "CR p. 59, 406–407",
    "masterId": "classFeatures-106"
  },
  {
    "classKey": "pirate",
    "className": "Pirate",
    "name": "Poison Resistance",
    "levels": "8, 14, 20",
    "abilityType": "Core / supplemental base-class ability",
    "description": "At 8th level, the pirate gains a +1 resistance bonus on all Fortitude saving throws against poisons, drugs and alcohol. His dissolute lifestyle has allowed him to build up an incredible tolerance to almost any poison or drug known to man. At 14th level this resistance bonus increases to +2 and at 20th level to +3. Furthermore, at 20th level the pirate only suffers half effect (rounded down) from any poison or drug, even if he fails his saving throw against it.",
    "requirements": "N/A",
    "source": "CR p. 59",
    "masterId": "classFeatures-107"
  },
  {
    "classKey": "pirate",
    "className": "Pirate",
    "name": "Seamanship",
    "levels": "1, 6, 11, 16",
    "abilityType": "Core / supplemental base-class ability",
    "description": "While aboard a ship or boat at sea, gain a circumstance bonus to Climb, Profession (sailor), Use Rope, Balance and Defence. The bonus is +1 at pirate level 1, +2 at 6, +3 at 11 and +4 at 16.",
    "requirements": "Aboard a ship or boat at sea.",
    "source": "CR p. 58",
    "masterId": "classFeatures-108"
  },
  {
    "classKey": "pirate",
    "className": "Pirate",
    "name": "Sneak Attack / Sneak Subdual",
    "levels": "3, 6, 9, 12, 15, 18",
    "abilityType": "Core / supplemental base-class ability",
    "description": "Pirate sneak attack deals +1d6 at level 3, increasing by +1d6 at levels 6, 9, 12, 15 and 18 (maximum +6d6). It follows the Thief sneak-attack rules (pp. 73–74): the target must be unable to dodge or parry, or be flanked. The attack must damage the target and bypass its armour or pierce it without counting the extra sneak damage. Sneak damage is not multiplied on a critical hit. Ranged sneak attacks require the target within 30 feet.\nThe target must be a living creature with discernible anatomy, vulnerable to critical hits, with a visible, reachable vital spot. Concealment prevents sneak attack. A sap or unarmed strike can deliver subdual sneak damage; the normal –4 attack penalty does not by itself let a lethal weapon do so.\nAt level 3, also gain Sneak Subdual for free; use that feat’s rules for its additional subdual options. Pirate levels do not grant Sneak Attack Style. A style gained from Thief levels increases only the Thief sneak-attack dice, not Pirate dice (p. 74).",
    "requirements": "No sneak attacks during a Ferocious Attack round. Sneak Subdual is a separate feat grant at level 3.",
    "source": "CR p. 58–59, 73–74",
    "masterId": "classFeatures-109"
  },
  {
    "classKey": "pirate",
    "className": "Pirate",
    "name": "To Sail a Road of Blood and Slaughter",
    "levels": "2",
    "abilityType": "Core / supplemental base-class ability",
    "description": "A pirate of 2nd level or higher may perform a coup de grace as a free action up to once per round. This coup de grace never provokes an attack of opportunity, as the pirate is so used to dispatching helpless opponents that he can do so before they can react. Furthermore, the pirate gains a +4 circumstance bonus to any Intimidate checks he makes for one round immediately following the performance of the coup de grace, if it was successful.",
    "requirements": "N/A",
    "source": "CR p. 59",
    "masterId": "classFeatures-110"
  },
  {
    "classKey": "pirate",
    "className": "Pirate",
    "name": "Uncanny Dodge / Improved Uncanny Dodge",
    "levels": "4, 8",
    "abilityType": "Core / supplemental base-class ability",
    "description": "Uncanny Dodge (level 4): you may still dodge while flat-footed or against an invisible attacker. If you already have Uncanny Dodge, gain Improved Uncanny Dodge instead.\nImproved Uncanny Dodge (level 8): you cannot be flanked except by a character with four more levels in Thief or Pirate than you have Pirate levels. Editorial correction: p. 59 prints “thief of pirate”; “or” is used here for that apparent typographical error. The paragraph does not explicitly explain how mixed Thief/Pirate levels count toward the exception.",
    "requirements": "Mixed Thief/Pirate attacker-level calculation requires a GM interpretation; the Core paragraph does not specify it.",
    "source": "CR p. 59",
    "masterId": "classFeatures-111"
  },
  {
    "classKey": "pirate",
    "className": "Pirate",
    "name": "Parting Blow",
    "levels": "3, 6, 9, 12, 15, 18",
    "abilityType": "Supplemental alternative / replacement",
    "description": "At Pirate level 3, add +1d6 damage to attacks of opportunity made with a one-handed weapon. Add another +1d6 at levels 6, 9, 12, 15 and 18, reaching +6d6. The trigger is any qualifying attack of opportunity; it is not limited to movement away from you.",
    "requirements": "Replaces the Sneak Attack progression. Requires an attack of opportunity with a one-handed weapon.",
    "source": "WC p. 29",
    "masterId": "classFeatures-112"
  },
  {
    "classKey": "pirate",
    "className": "Pirate",
    "name": "Scrapper",
    "levels": "3",
    "abilityType": "Supplemental alternative / replacement",
    "description": "At level 3, choose Brawl or the feat printed as “Improved Unarmed Combat”. If you already have both, gain Toughness instead.\nEditorial name cross-reference: Core’s corresponding feat is Improved Unarmed Strike; no separate feat is created for the printed name.",
    "requirements": "Replaces Sneak Subdual. The paragraph does not expressly waive feat prerequisites.",
    "source": "WC p. 29",
    "masterId": "classFeatures-113"
  },
  {
    "classKey": "scholar",
    "className": "Scholar",
    "name": "Monastic Meditation - All-Seeing Eye",
    "levels": "Eligible Advanced/Bonus Spell grant",
    "abilityType": "2e supplemental Scholar option",
    "description": "Reflection: 1 minute; 5 PP. Concentration DC 15.\nEffect: For one hour, gain the use of Blind-Fight and Eyes of the Cat.",
    "requirements": "Requires Monastic Wisdoms; Wisdom 13+. Shared learning and Reflection rules: Monastic Wisdoms (Feats), WC p. 37.",
    "source": "WC p. 37–38",
    "masterId": "classFeatures-114"
  },
  {
    "classKey": "scholar",
    "className": "Scholar",
    "name": "Monastic Meditation - All-Seeing Eye, Greater",
    "levels": "Eligible Advanced/Bonus Spell grant",
    "abilityType": "2e supplemental Scholar option",
    "description": "Reflection: 1 minute; 10 PP. Concentration DC 20.\nEffect: For one hour, you cannot be blinded by any means, including blindfolds, ink or wounds. If truly blind from deformity, a permanent wound, a curse or similar cause, the successful meditation lasts for the rest of the day.",
    "requirements": "Requires Monastic Wisdoms; Wisdom 15+; All-Seeing Eye. Shared learning and Reflection rules: Monastic Wisdoms (Feats), WC p. 37.",
    "source": "WC p. 38",
    "masterId": "classFeatures-115"
  },
  {
    "classKey": "scholar",
    "className": "Scholar",
    "name": "Monastic Meditation - Animalist Peace",
    "levels": "Eligible Advanced/Bonus Spell grant",
    "abilityType": "2e supplemental Scholar option",
    "description": "Reflection: 10 minutes; 4 PP. Concentration DC 12.\nEffect: Gain +5 to Handle Animal and Ride checks for the rest of the day, ending early if you attack any creature with the animal type.",
    "requirements": "Requires Monastic Wisdoms. Shared learning and Reflection rules: Monastic Wisdoms (Feats), WC p. 37.",
    "source": "WC p. 38",
    "masterId": "classFeatures-116"
  },
  {
    "classKey": "scholar",
    "className": "Scholar",
    "name": "Monastic Meditation - Culmination of Force",
    "levels": "Eligible Advanced/Bonus Spell grant",
    "abilityType": "2e supplemental Scholar option",
    "description": "Reflection: 2 full rounds; 10 PP. Concentration DC 20.\nEffect: End Reflection with one unarmed attack between combat rounds. Gain +10 to hit and damage, ignore all mundane Damage Reduction and deal lethal damage whether or not you have the feats normally needed to do so.",
    "requirements": "Requires Monastic Wisdoms; Focal Strike, Greater. The source specifies an attack between rounds without a more detailed initiative procedure.",
    "source": "WC p. 38",
    "masterId": "classFeatures-117"
  },
  {
    "classKey": "scholar",
    "className": "Scholar",
    "name": "Monastic Meditation - Endless Breath",
    "levels": "Eligible Advanced/Bonus Spell grant",
    "abilityType": "2e supplemental Scholar option",
    "description": "Reflection: 1 full round; 3 PP. Concentration DC 14.\nEffect: Take one deep breath during Reflection. It prevents drowning, suffocation and inhalation of toxins for up to one hour. Speaking or voluntarily taking another breath ends the effect immediately.",
    "requirements": "Requires Monastic Wisdoms. Shared learning and Reflection rules: Monastic Wisdoms (Feats), WC p. 37.",
    "source": "WC p. 38",
    "masterId": "classFeatures-118"
  },
  {
    "classKey": "scholar",
    "className": "Scholar",
    "name": "Monastic Meditation - Feat of Strength",
    "levels": "Eligible Advanced/Bonus Spell grant",
    "abilityType": "2e supplemental Scholar option",
    "description": "Reflection: 1 minute; 2 PP. Concentration DC 10.\nEffect: Treat your Strength score as 10 points higher for one skill check or Strength check. This does not affect combat attacks or damage.",
    "requirements": "Requires Monastic Wisdoms. This increases the score, not the check result by +10.",
    "source": "WC p. 38",
    "masterId": "classFeatures-119"
  },
  {
    "classKey": "scholar",
    "className": "Scholar",
    "name": "Monastic Meditation - Focal Strike",
    "levels": "Eligible Advanced/Bonus Spell grant",
    "abilityType": "2e supplemental Scholar option",
    "description": "Reflection: 1 standard action; 1 PP. Concentration DC 8.\nEffect: Make an unarmed attack in the round following Reflection with +2 to hit and damage.",
    "requirements": "Requires Monastic Wisdoms; Base attack bonus +1. The BAB +1 prerequisite is printed at the bottom of p. 38; the remaining rules continue on p. 39.",
    "source": "WC p. 38–39",
    "masterId": "classFeatures-120"
  },
  {
    "classKey": "scholar",
    "className": "Scholar",
    "name": "Monastic Meditation - Focal Strike, Greater",
    "levels": "Eligible Advanced/Bonus Spell grant",
    "abilityType": "2e supplemental Scholar option",
    "description": "Reflection: 1 standard action; 3 PP. Concentration DC 14.\nEffect: Make an unarmed attack in the round following Reflection with +5 to hit and damage. It ignores the target’s Parry Defence; the attack must be dodged to be avoided.",
    "requirements": "Requires Monastic Wisdoms; Base attack bonus +3; Focal Strike. Shared learning and Reflection rules: Monastic Wisdoms (Feats), WC p. 37.",
    "source": "WC p. 39",
    "masterId": "classFeatures-121"
  },
  {
    "classKey": "scholar",
    "className": "Scholar",
    "name": "Monastic Meditation - Focal Weapon",
    "levels": "Eligible Advanced/Bonus Spell grant",
    "abilityType": "2e supplemental Scholar option",
    "description": "Reflection: 1 full round; 2 PP. Concentration DC 10.\nEffect: In the round following Reflection, make a standard attack action with any light weapon, gaining +2 to hit and damage on all attacks in that action.",
    "requirements": "Requires Monastic Wisdoms; Focal Strike. The source says both “standard attack action” and “all attacks”. It does not grant a full attack or specify extra attacks.",
    "source": "WC p. 39",
    "masterId": "classFeatures-122"
  },
  {
    "classKey": "scholar",
    "className": "Scholar",
    "name": "Monastic Meditation - Focussed Aim",
    "levels": "Eligible Advanced/Bonus Spell grant",
    "abilityType": "2e supplemental Scholar option",
    "description": "Reflection: 1 standard action; 2 PP. Concentration DC 12.\nEffect: Make a ranged attack against a selected target in the round following Reflection with +2 to hit and damage. Treat the attack as at Point Blank Range for all other purposes.",
    "requirements": "Requires Monastic Wisdoms; Base attack bonus +1. Shared learning and Reflection rules: Monastic Wisdoms (Feats), WC p. 37.",
    "source": "WC p. 39",
    "masterId": "classFeatures-123"
  },
  {
    "classKey": "scholar",
    "className": "Scholar",
    "name": "Monastic Meditation - Focussed Aim, Greater",
    "levels": "Eligible Advanced/Bonus Spell grant",
    "abilityType": "2e supplemental Scholar option",
    "description": "Reflection: 1 standard action; 5 PP. Concentration DC 15.\nEffect: Make a ranged attack against a selected target in the round following Reflection with +5 to hit and damage. Treat the attack as at Point Blank Range for all other purposes and ignore Cover and Concealment.",
    "requirements": "Requires Monastic Wisdoms; Base attack bonus +4; Focussed Aim. Shared learning and Reflection rules: Monastic Wisdoms (Feats), WC p. 37.",
    "source": "WC p. 39",
    "masterId": "classFeatures-124"
  },
  {
    "classKey": "scholar",
    "className": "Scholar",
    "name": "Monastic Meditation - Healing Trance",
    "levels": "Eligible Advanced/Bonus Spell grant",
    "abilityType": "2e supplemental Scholar option",
    "description": "Reflection: 8 hours; 5 PP. Concentration DC 15.\nEffect: Spend Reflection in deep slumber, from which only damage (including nonlethal damage) can awaken you. This counts as sleep for all purposes. On a successful check, recover all hit points on waking, provided the sleep was uninterrupted.",
    "requirements": "Requires Monastic Wisdoms; Painlessness. Taking damage can interrupt the required sleep; the healing requires uninterrupted Reflection.",
    "source": "WC p. 39",
    "masterId": "classFeatures-125"
  },
  {
    "classKey": "scholar",
    "className": "Scholar",
    "name": "Monastic Meditation - Hide in Plain Sight",
    "levels": "Eligible Advanced/Bonus Spell grant",
    "abilityType": "2e supplemental Scholar option",
    "description": "Reflection: 1 full round; 5 PP. Concentration DC 15.\nEffect: Each round choose a number of targets up to your Wisdom bonus. Treat your Hide and Move Silently check results against those targets as 5 higher for all purposes. Other viewers are unaffected.",
    "requirements": "Requires Monastic Wisdoms; All-Seeing Eye. The source gives no duration, range or minimum target count. It grants a check bonus, not automatic invisibility; no extra hiding permission is specified.",
    "source": "WC p. 39",
    "masterId": "classFeatures-126"
  },
  {
    "classKey": "scholar",
    "className": "Scholar",
    "name": "Monastic Meditation - Imperviousness",
    "levels": "Eligible Advanced/Bonus Spell grant",
    "abilityType": "2e supplemental Scholar option",
    "description": "Reflection: 1 hour; 5 PP. Concentration DC 18.\nEffect: Gain natural DR 5 in any combat round in which you have not yet taken action. The effect lasts for the rest of the day or until you are rendered unconscious.",
    "requirements": "Requires Monastic Wisdoms; Painlessness. The DR condition applies each round; it is not limited to being surprised or to the first round of combat.",
    "source": "WC p. 39",
    "masterId": "classFeatures-127"
  },
  {
    "classKey": "scholar",
    "className": "Scholar",
    "name": "Monastic Meditation - Imperviousness, Greater",
    "levels": "Eligible Advanced/Bonus Spell grant",
    "abilityType": "2e supplemental Scholar option",
    "description": "Reflection: 1 hour; 10 PP. Concentration DC 22.\nEffect: Halve all mundane damage suffered (round up) in any combat round in which you have not yet taken action. Apply this halving after all other Damage Reduction. The effect lasts for the rest of the day or until you are rendered unconscious.",
    "requirements": "Requires Monastic Wisdoms; Imperviousness. The duration and unconsciousness end condition continue on p. 40.",
    "source": "WC p. 39–40",
    "masterId": "classFeatures-128"
  },
  {
    "classKey": "scholar",
    "className": "Scholar",
    "name": "Monastic Meditation - Painlessness",
    "levels": "Eligible Advanced/Bonus Spell grant",
    "abilityType": "2e supplemental Scholar option",
    "description": "Reflection: 1 full round; 3 PP. Concentration DC 10 or 15.\nEffect: With the DC 10 version, immediately heal half your current nonlethal damage. With the DC 15 version, immediately heal all current nonlethal damage.",
    "requirements": "Requires Monastic Wisdoms. Use the chosen DC version. Both versions cost 3 PP on success; failure costs 2 PP under the shared rule.",
    "source": "WC p. 40",
    "masterId": "classFeatures-129"
  },
  {
    "classKey": "scholar",
    "className": "Scholar",
    "name": "Monastic Meditation - Sanctify Body",
    "levels": "Eligible Advanced/Bonus Spell grant",
    "abilityType": "2e supplemental Scholar option",
    "description": "Reflection: 4 hours; 10 PP. Concentration DC 20 or 25.\nEffect: Spend Reflection in a deep trance that counts as sleep for all purposes; only damage, including nonlethal damage, can awaken you. With uninterrupted sleep and a successful DC 20 check, render poisons currently in your body inert. The DC 25 version removes diseases as well as poisons.",
    "requirements": "Requires Monastic Wisdoms; Healing Trance. Both versions require uninterrupted sleep. The effect does not state that previous poison or disease damage is healed.",
    "source": "WC p. 40",
    "masterId": "classFeatures-130"
  },
  {
    "classKey": "scholar",
    "className": "Scholar",
    "name": "Monastic Meditation - Shatter Strike",
    "levels": "Eligible Advanced/Bonus Spell grant",
    "abilityType": "2e supplemental Scholar option",
    "description": "Reflection: 1 full round; 4 PP. Concentration DC 15.\nEffect: Make an unarmed attack in the round following Reflection with +2 to hit and +2 to damage. It counts as a Sunder attack and ignores a weapon’s Hardness. Use Core 2E p. 211 for the Sunder procedure.",
    "requirements": "Requires Monastic Wisdoms; Focal Strike. This is a Sunder attempt, not automatic success. Normal opposed rolls and attacks of opportunity apply unless another rule removes them; the exception names weapon Hardness.",
    "source": "WC p. 40",
    "masterId": "classFeatures-131"
  },
  {
    "classKey": "scholar",
    "className": "Scholar",
    "name": "Monastic Meditation - Steadying Grace",
    "levels": "Eligible Advanced/Bonus Spell grant",
    "abilityType": "2e supplemental Scholar option",
    "description": "Reflection: 10 minutes; 5 PP. Concentration DC 14.\nEffect: Gain +5 to Balance, Jump and Tumble checks for the rest of the day or until you are rendered unconscious.",
    "requirements": "Requires Monastic Wisdoms. Shared learning and Reflection rules: Monastic Wisdoms (Feats), WC p. 37.",
    "source": "WC p. 40",
    "masterId": "classFeatures-132"
  },
  {
    "classKey": "scholar",
    "className": "Scholar",
    "name": "Monastic Meditation - Tirelessness",
    "levels": "Eligible Advanced/Bonus Spell grant",
    "abilityType": "2e supplemental Scholar option",
    "description": "Reflection: 1 hour; 2 PP. Concentration DC 12.\nEffect: The hour of Reflection counts as a full night’s rest. You can use this on consecutive days only up to your Constitution bonus, after which you must take a real night’s sleep.",
    "requirements": "Requires Monastic Wisdoms. The source gives no minimum consecutive-day allowance for a zero or negative Constitution modifier.",
    "source": "WC p. 40",
    "masterId": "classFeatures-133"
  },
  {
    "classKey": "scholar",
    "className": "Scholar",
    "name": "Monastic Meditation - Wind Runner",
    "levels": "Eligible Advanced/Bonus Spell grant",
    "abilityType": "2e supplemental Scholar option",
    "description": "Reflection: 1 full round; 5 PP. Concentration DC 12.\nEffect: Increase your base speed by 10 feet and double all jumping distances for the following minute.",
    "requirements": "Requires Monastic Wisdoms. This doubles jumping distances, not Jump check results.",
    "source": "WC p. 40",
    "masterId": "classFeatures-134"
  },
  {
    "classKey": "scholar",
    "className": "Scholar",
    "name": "Advanced Spell",
    "levels": "3–20",
    "abilityType": "Core / supplemental base-class ability",
    "description": "At 3rd level and every level thereafter, the scholar improves his knowledge of any one of the sorcery styles he already knows by gaining any one of the advanced spells listed under the style. More information about advanced spells can be found in Chapter 9: Sorcery. Alternatively, at any time at which he is eligible to gain an advanced spell, the scholar can instead gain two skill points. As with the new sorcery style class feature, the scholar may or may not be permitted to choose his advanced spell himself, depending on his Background class feature. Note that when a sorcerer gains advanced spell and new sorcery style simultaneously upon gaining a new level, he may choose to gain the advanced spell in the new sorcery style.",
    "requirements": "Advanced spell must belong to a known style; a style gained at the same level can qualify. Background controls learning access.",
    "source": "CR p. 64",
    "masterId": "classFeatures-135"
  },
  {
    "classKey": "scholar",
    "className": "Scholar",
    "name": "Base Power Points / +1 Power Point",
    "levels": "1; 2, 6, 10, 14, 18",
    "abilityType": "Core / supplemental base-class ability",
    "description": "At first Scholar level, Base Power Points equal 4 + Wisdom modifier, minimum 1. If you already have Base PP (for example, through Dabbler), instead add a one-time +2 to the existing Base PP; do not create a second pool. Increase Base PP by +1 at Scholar levels 2, 6, 10, 14 and 18.\nPP fuel spells and magical-object creation. Rest and other sorcery rules govern recovery; temporary increases may come from sacrifice or other sources. The ordinary maximum is twice Base PP, increased by the separate Increased Maximum Power Points class feature. See the Sorcery chapter for recovery and expenditure rules.",
    "requirements": "",
    "source": "CR p. 63",
    "masterId": "classFeatures-136"
  },
  {
    "classKey": "scholar",
    "className": "Scholar",
    "name": "Bonus Spell",
    "levels": "3, 7, 11, 15, 19",
    "abilityType": "Core / supplemental base-class ability",
    "description": "Gain at most one bonus advanced spell at each eligible scholar level, subject to Intelligence. The progression is: level 3 requires an Intelligence bonus of +1 or higher; level 7 requires +2 or higher; level 11 requires +3 or higher; level 15 requires +4 or higher; level 19 requires +5 or higher. The total number of bonus spells cannot exceed the Intelligence bonus. These are additional to the Advanced Spell class feature. Core 2E p. 64.",
    "requirements": "",
    "source": "CR p. 64",
    "masterId": "classFeatures-137"
  },
  {
    "classKey": "scholar",
    "className": "Scholar",
    "name": "Increased Maximum Power Points",
    "levels": "6, 13, 20",
    "abilityType": "Core / supplemental base-class ability",
    "description": "Maximum Power Points are normally twice Base PP. At Scholar level 6, the maximum becomes three times Base PP; at level 13, four times; at level 20, five times. This increases storage capacity, not current PP or Base PP. Power above the normal pool must still be obtained through sacrifice, artefacts or other permitted sources.\nExample: with Wisdom 14, a first-level Scholar has Base PP 6 and maximum 12. At Scholar level 6, Base PP is 8 (including the level-2 and level-6 increases), and maximum PP is 24.",
    "requirements": "",
    "source": "CR p. 64",
    "masterId": "classFeatures-138"
  },
  {
    "classKey": "scholar",
    "className": "Scholar",
    "name": "Iron Will",
    "levels": "5",
    "abilityType": "Core / supplemental base-class ability",
    "description": "At 5th level, the scholar gains Iron Will as a bonus feat. If he already has Iron Will, he may instead select any Sorcery feat for which he meets the prerequisites as a bonus feat.",
    "requirements": "",
    "source": "CR p. 64",
    "masterId": "classFeatures-139"
  },
  {
    "classKey": "scholar",
    "className": "Scholar",
    "name": "Knowledge Is Power",
    "levels": "1",
    "abilityType": "Core / supplemental base-class ability",
    "description": "Make a special scholarly knowledge check with a bonus equal to your level + Intelligence modifier for relevant facts about notable local people, legendary items or noteworthy places. It may hint at a magical item’s general function but does not reveal its powers. You cannot take 10 or take 20.\nDC 10: common knowledge, known to a substantial local minority.\nDC 20: uncommon but available, known to a few people nearby.\nDC 25: obscure and hard to obtain, known to few.\nDC 30: extremely obscure, possibly forgotten or known only by people who do not understand its significance.",
    "requirements": "The source says “his level” without explicitly distinguishing total character level from Scholar level; mixed-class use requires interpretation.",
    "source": "CR p. 63",
    "masterId": "classFeatures-140"
  },
  {
    "classKey": "scholar",
    "className": "Scholar",
    "name": "New Sorcery Style",
    "levels": "1, 2, 4, 8, 12, 16, 20",
    "abilityType": "Core / supplemental base-class ability",
    "description": "At 1st level, 2nd level, 4th level and every four levels thereafter, the scholar gains a new sorcery style from the table in the Sorcery chapter on pages 239–240, along with the basic spell associated with it. The sorcery styles are more fully explained in Chapter 9: Sorcery. At any time at which he is eligible to gain a new sorcery style, the scholar may instead gain a bonus feat from the following list: Skill Focus (any), Diligent, Iron Will, Investigator, Negotiator, Priest or any Sorcery feat. If the sorcerer knows the calm of the adept spell from the Oriental Magic sorcery style, he may also select from Brawl, Defensive Martial Arts, Improved Critical (staff or unarmed strike), Stunning Attack or Weapon Focus (staff or unarmed strike). In all cases, the scholar must meet the usual prerequisites for the feat. Note that the scholar may or may not be permitted to choose his new sorcery style himself, depending on his background class feature.",
    "requirements": "Background controls learning access. Bonus-feat alternatives require normal prerequisites.",
    "source": "CR p. 63",
    "masterId": "classFeatures-141"
  },
  {
    "classKey": "scholar",
    "className": "Scholar",
    "name": "Scholar",
    "levels": "1",
    "abilityType": "Core / supplemental base-class ability",
    "description": "All scholars have a special restriction when spending skill points. They must spend at least 12 skill points on Knowledge skills at 1st level and at least three skill points on Knowledge skills at each subsequent level.",
    "requirements": "",
    "source": "CR p. 61",
    "masterId": "classFeatures-142"
  },
  {
    "classKey": "scholar",
    "className": "Scholar",
    "name": "Scholar Background",
    "levels": "1",
    "abilityType": "Core / supplemental base-class ability",
    "description": "Choose exactly one background at first Scholar level, together with the GM, from those available in the campaign. It determines how you obtain sorcery styles and advanced spells. Additional backgrounds may be gained during play only at the GM’s discretion.\nThe Core options are Acolyte, Independent, Lay Priest and Pact. An acolyte or lay priest may undertake independent research, but their masters or religion may oppose or punish it. Background determines learning access; it does not automatically grant priestly authority or remove a spell’s prerequisites.",
    "requirements": "One starting background; additional backgrounds during play require GM discretion.",
    "source": "CR p. 61",
    "masterId": "classFeatures-143"
  },
  {
    "classKey": "scholar",
    "className": "Scholar",
    "name": "Advanced Spell Alternative - +2 Skill Points",
    "levels": "3–20",
    "abilityType": "Core feature choice",
    "description": "Whenever eligible to gain an advanced spell, the scholar may instead gain two skill points.",
    "requirements": "",
    "source": "CR p. 64",
    "masterId": "classFeatures-144"
  },
  {
    "classKey": "scholar",
    "className": "Scholar",
    "name": "Background - Acolyte",
    "levels": "1",
    "abilityType": "Core feature choice",
    "description": "Choose a particular sorcerous society or an individual master. You can learn new sorcery styles and advanced spells only if your masters know them. Depending on the society, you may choose among those available or have them assigned. Most societies impose a set curriculum for the first ten levels, then permit wider choices provided they can teach the material or you discover it yourself. Independent research outside the normal teaching arrangement is subject to the Background rules and potential consequences from your masters.",
    "requirements": "Learning depends on the chosen masters and their curriculum; no published society is assigned to the campaign.",
    "source": "CR p. 61–62",
    "masterId": "classFeatures-145"
  },
  {
    "classKey": "scholar",
    "className": "Scholar",
    "name": "Background - Independent",
    "levels": "1",
    "abilityType": "Core feature choice",
    "description": "Whenever you gain New Sorcery Style or Advanced Spell, make Knowledge (arcana): DC 15 for a new style, DC 20 for an advanced spell. On success, choose what you learn, subject to prerequisites. On failure with a result of at least 10, the GM randomly selects an eligible unknown style or spell.\nIf the result is below 10, you gain no style or spell and must take the corresponding alternative instead: a permitted bonus feat for New Sorcery Style, or two skill points for Advanced Spell. Meet the feat’s normal prerequisites. These checks govern the named class features; the paragraph does not explicitly state whether they also apply to Bonus Spell grants.",
    "requirements": "Knowledge (arcana) DC 15 (style) or DC 20 (advanced spell); result below 10 forces the appropriate alternative.",
    "source": "CR p. 62",
    "masterId": "classFeatures-146"
  },
  {
    "classKey": "scholar",
    "className": "Scholar",
    "name": "Background - Lay Priest",
    "levels": "1",
    "abilityType": "Core feature choice",
    "description": "Study at a temple with little or no religious authority. Full priesthood may later be obtained through the Priest feat and its requirements. For sorcery access, treat the character as an acolyte: available styles must be known to the religion. Usually there is no prescribed learning order, but the available selection may be small or empty.\nThe religion and character’s conduct determine any sorcery access; it is not automatically granted by the background. Independent research, pacts or society membership are possible under the general Background rules and may carry consequences. Shamans can normally use this background. Any temple, deity or available style list must be set for the campaign.",
    "requirements": "Campaign religion determines available teachings; no individual deity or published religious package is assigned.",
    "source": "CR p. 63",
    "masterId": "classFeatures-147"
  },
  {
    "classKey": "scholar",
    "className": "Scholar",
    "name": "Background - Pact",
    "levels": "1",
    "abilityType": "Core feature choice",
    "description": "Start with Corruption 1. At first level, you must select the Summoning sorcery style and demonic pact spell. These are required learning choices, not additional spell grants.\nFor later new styles or advanced spells, either research independently using the Independent Knowledge (arcana) checks, or ask the pact entity. When asking the entity, freely choose a style or spell it knows, but make another Corruption check for dealing with the demon.\nDemonic becomes an additional available bonus-language choice; learning it still consumes a language slot and it is not granted free. The GM may disallow starting player characters with this background.",
    "requirements": "GM may prohibit a starting Pact. Required first choices: Summoning and demonic pact. Patron teaching risks further Corruption.",
    "source": "CR p. 62",
    "masterId": "classFeatures-148"
  },
  {
    "classKey": "scholar",
    "className": "Scholar",
    "name": "Iron Will Alternative - Sorcery Feat",
    "levels": "5",
    "abilityType": "Core feature choice",
    "description": "If the scholar already has Iron Will when the 5th-level class feature is gained, select any Sorcery feat for which the prerequisites are met.",
    "requirements": "",
    "source": "CR p. 64",
    "masterId": "classFeatures-149"
  },
  {
    "classKey": "scholar",
    "className": "Scholar",
    "name": "New Sorcery Style Alternative - Bonus Feat",
    "levels": "1, 2, 4, 8, 12, 16, 20",
    "abilityType": "Core feature choice",
    "description": "Instead of a new sorcery style, select Skill Focus (any), Diligent, Iron Will, Investigator, Negotiator, Priest or any Sorcery feat. If calm of the adept is known, Brawl, Defensive Martial Arts, Improved Critical (staff or unarmed strike), Stunning Attack or Weapon Focus (staff or unarmed strike) are also available.",
    "requirements": "Must meet normal prerequisites.",
    "source": "CR p. 63",
    "masterId": "classFeatures-150"
  },
  {
    "classKey": "scholar",
    "className": "Scholar",
    "name": "Sabatean Non-Sorcerous Scholar",
    "levels": "Varies",
    "abilityType": "Regional / cultural class variant",
    "description": "Class feature changes: Can repeatedly choose bonus feats instead of new sorcery styles and skill-point alternatives instead of advanced spells. Skill/proficiency changes: Sabatean-specific feats such as Aura of Authority and the Sabatean Torturer secrets can be selected in place of new styles.",
    "requirements": "Region/culture: Shem / Sabatea",
    "source": "Shem – Gateway to the South p. 42, 82–84",
    "masterId": "classFeatures-151"
  },
  {
    "classKey": "scholar",
    "className": "Scholar",
    "name": "Aura of Authority",
    "levels": "When eligible for a new style",
    "abilityType": "Supplemental alternative / replacement",
    "description": "+2 Intimidate and Will saves (except against Corruption); rises to +3 at 8 Intimidate ranks and +4 at 11 ranks.",
    "requirements": "Replaces/modifies: New Sorcery Style; Prerequisite/culture: Sabatean, Intimidate 5 ranks",
    "source": "Shem – Gateway to the South p. 82",
    "masterId": "classFeatures-152"
  },
  {
    "classKey": "scholar",
    "className": "Scholar",
    "name": "Secret of the Acolyte Sabatean Torturer",
    "levels": "When eligible for a new style",
    "abilityType": "Supplemental alternative / replacement",
    "description": "Perform an extended domination/humiliation ritual on a helpless or restrained creature. On a failed Will save the target is demoralised and intimidated and suffers –2 Will for the intimidation duration.",
    "requirements": "Replaces/modifies: New Sorcery Style; Prerequisite/culture: Sabatean, Background (acolyte), Perform (ritual) 4 ranks",
    "source": "Shem – Gateway to the South p. 83",
    "masterId": "classFeatures-153"
  },
  {
    "classKey": "scholar",
    "className": "Scholar",
    "name": "Secret of the Expert Sabatean Torturer",
    "levels": "When eligible for a new style",
    "abilityType": "Supplemental alternative / replacement",
    "description": "Touch attack can impose Dex –2 and –4 to attacks, skill/ability checks and Will saves for scholar-level rounds; Fortitude save negates.",
    "requirements": "Replaces/modifies: New Sorcery Style; Prerequisite/culture: Sabatean, Background (acolyte), Perform (ritual) 7 ranks, Acolyte Torturer secret",
    "source": "Shem – Gateway to the South p. 84",
    "masterId": "classFeatures-154"
  },
  {
    "classKey": "scholar",
    "className": "Scholar",
    "name": "Secret of the Master Sabatean Torturer",
    "levels": "When eligible for a new style",
    "abilityType": "Supplemental alternative / replacement",
    "description": "After at least two hours with a helpless opponent, may inflict 1d6 Strength, Dexterity or Constitution damage; Fortitude DC 20 negates; can channel through a whip or torture instrument.",
    "requirements": "Replaces/modifies: New Sorcery Style; Prerequisite/culture: Sabatean, Background (acolyte), Perform (ritual) 13 ranks, earlier Sabatean Torturer secrets",
    "source": "Shem – Gateway to the South p. 84",
    "masterId": "classFeatures-155"
  },
  {
    "classKey": "soldier",
    "className": "Soldier",
    "name": "Bonus Feat",
    "levels": "1, 2, and every even level thereafter",
    "abilityType": "Core / supplemental base-class ability",
    "description": "Gain a Soldier bonus feat at level 1, level 2 and every even level thereafter through level 20 (11 choices). This is additional to normal character and racial feat grants. Meet every prerequisite, including ability scores, base attack bonus and any other listed requirements.\nThe Core Feats table marks the following 59 choices with S (pp. 120–121):\nBlind-Fight, Brawl, Combat Expertise, Improved Disarm, Improved Feint, Improved Trip, Whirlwind Attack, Combat Reflexes, Defensive Martial Arts, Dodge, Archer’s Bane, Mobility, Endurance, Diehard, Fleet-Footed, Gunderland Pike-and-Shield Fighting, Improved Critical, Greater Critical, Improved Unarmed Strike, Improved Grapple, Crushing Grip, Improved Initiative, Mounted Combat, Mounted Archery, Ride-By Attack, Spirited Charge, Trample, Parry, Intricate Swordplay, Reflexive Parry.\nPoint Blank Shot, Far Shot, Precise Shot, Improved Precise Shot, Ranged Finesse, Rapid Shot, Shot on the Run, Power Attack, Cleave, Great Cleave, Improved Bull Rush, Improved Overrun, Improved Sunder, Greater Sunder, Monster Slayer, Quick Draw, Run, Steely Gaze, Menacing Aura, Striking Cobra, Stunning Attack, Toughness, Improved Two-Weapon Combat, Two-Weapon Defence, Weapon Focus, Weapon Specialisation, Greater Weapon Focus, Greater Weapon Specialisation, Zingaran Surprise.\nSee the existing Feats entries for mechanics and prerequisites. Source-specific cultural requirements still apply unless the campaign explicitly adapts them. Supplemental Soldier bonus-feat eligibility requires its own source; it is not established merely by being a combat feat.",
    "requirements": "Select an eligible Soldier bonus feat and meet all prerequisites. Core eligibility is the S marker, not the General feat type. No homebrew origin is automatically mapped to a published prerequisite.",
    "source": "CR p. 65, 120–121",
    "masterId": "classFeatures-156"
  },
  {
    "classKey": "soldier",
    "className": "Soldier",
    "name": "Formation Combat",
    "levels": "3, 7, 11, 15, 19",
    "abilityType": "Core / supplemental base-class ability",
    "description": "Select one formation at Soldier levels 3, 7, 11, 15 and 19. The five Core basic formations are Heavy Cavalry, Heavy Infantry, Light Cavalry, Skirmisher and Fighting Spirit, each with an improved version. You must possess the corresponding basic formation before selecting its improved version.\nA formation’s benefit requires two allied soldiers with the same formation within its stated distance of you, plus the stated mount, armour and shield conditions. The armour and mounted/on-foot conditions apply to all three participants where specified. Officer can temporarily let additional characters count as soldiers with a formation, subject to its own requirements. See the individual choices for exact benefits and distances.",
    "requirements": "Improved choices require their corresponding basic formation. Formation conditions must be met while receiving the benefit.",
    "source": "CR p. 65–67",
    "masterId": "classFeatures-157"
  },
  {
    "classKey": "soldier",
    "className": "Soldier",
    "name": "Formation Combat - Fighting Spirit",
    "levels": "3, 7, 11, 15, 19",
    "abilityType": "Core feature choice",
    "description": "While two allied soldiers who also have Fighting Spirit are within 30 feet of you: Gain +1 to Will and Fortitude saves.",
    "requirements": "Two allies with Fighting Spirit, within 30 feet of you.",
    "source": "CR p. 66",
    "masterId": "classFeatures-158"
  },
  {
    "classKey": "soldier",
    "className": "Soldier",
    "name": "Formation Combat - Heavy Cavalry",
    "levels": "3, 7, 11, 15, 19",
    "abilityType": "Core feature choice",
    "description": "While two allied soldiers who also have Heavy Cavalry are within 20 feet of you: Gain a +1 circumstance bonus to Armour Piercing with any melee weapon. All three soldiers must be mounted and wear medium or heavy armour.",
    "requirements": "Two allies with Heavy Cavalry, within 20 feet of you. All three soldiers must be mounted and wear medium or heavy armour.",
    "source": "CR p. 65",
    "masterId": "classFeatures-159"
  },
  {
    "classKey": "soldier",
    "className": "Soldier",
    "name": "Formation Combat - Heavy Infantry",
    "levels": "3, 7, 11, 15, 19",
    "abilityType": "Core feature choice",
    "description": "While two allied soldiers who also have Heavy Infantry are adjacent to you: Gain a +1 circumstance bonus to damage rolls with any melee weapon. All three soldiers must be on foot and wear medium or heavy armour.",
    "requirements": "Two allies with Heavy Infantry, adjacent to you. All three soldiers must be on foot and wear medium or heavy armour.",
    "source": "CR p. 66",
    "masterId": "classFeatures-160"
  },
  {
    "classKey": "soldier",
    "className": "Soldier",
    "name": "Formation Combat - Improved Fighting Spirit",
    "levels": "3, 7, 11, 15, 19",
    "abilityType": "Core feature choice",
    "description": "While two allied soldiers who also have Improved Fighting Spirit are within 30 feet of you: Gain +2 to Will and Fortitude saves.",
    "requirements": "Requires Fighting Spirit before selecting this improved formation. Two allies with Improved Fighting Spirit, within 30 feet of you.",
    "source": "CR p. 66–67",
    "masterId": "classFeatures-161"
  },
  {
    "classKey": "soldier",
    "className": "Soldier",
    "name": "Formation Combat - Improved Heavy Cavalry",
    "levels": "3, 7, 11, 15, 19",
    "abilityType": "Core feature choice",
    "description": "While two allied soldiers who also have Improved Heavy Cavalry are within 20 feet of you: Gain a +2 circumstance bonus to Armour Piercing and damage with any melee weapon. All three soldiers must be mounted and wear medium or heavy armour.",
    "requirements": "Requires Heavy Cavalry before selecting this improved formation. Two allies with Improved Heavy Cavalry, within 20 feet of you. All three soldiers must be mounted and wear medium or heavy armour.",
    "source": "CR p. 65",
    "masterId": "classFeatures-162"
  },
  {
    "classKey": "soldier",
    "className": "Soldier",
    "name": "Formation Combat - Improved Heavy Infantry",
    "levels": "3, 7, 11, 15, 19",
    "abilityType": "Core feature choice",
    "description": "While two allied soldiers who also have Improved Heavy Infantry are adjacent to you: Gain a +2 circumstance bonus to damage rolls with any melee weapon and +2 to Parry when using a shield. All three soldiers must be on foot and wear medium or heavy armour.",
    "requirements": "Requires Heavy Infantry before selecting this improved formation. Two allies with Improved Heavy Infantry, adjacent to you. All three soldiers must be on foot and wear medium or heavy armour.",
    "source": "CR p. 66",
    "masterId": "classFeatures-163"
  },
  {
    "classKey": "soldier",
    "className": "Soldier",
    "name": "Formation Combat - Improved Light Cavalry",
    "levels": "3, 7, 11, 15, 19",
    "abilityType": "Core feature choice",
    "description": "While two allied soldiers who also have Improved Light Cavalry are within 20 feet of you: Gain a +2 circumstance bonus to all melee and ranged attack rolls. All three soldiers must be mounted and wear light or no armour.",
    "requirements": "Requires Light Cavalry before selecting this improved formation. Two allies with Improved Light Cavalry, within 20 feet of you. All three soldiers must be mounted and wear light or no armour.",
    "source": "CR p. 66",
    "masterId": "classFeatures-164"
  },
  {
    "classKey": "soldier",
    "className": "Soldier",
    "name": "Formation Combat - Improved Skirmisher",
    "levels": "3, 7, 11, 15, 19",
    "abilityType": "Core feature choice",
    "description": "While two allied soldiers who also have Improved Skirmisher are within 10 feet of you: Gain a +2 circumstance bonus to Defence and +2 to Initiative. All three soldiers must be on foot and wear light or no armour.",
    "requirements": "Requires Skirmisher before selecting this improved formation. Two allies with Improved Skirmisher, within 10 feet of you. All three soldiers must be on foot and wear light or no armour.",
    "source": "CR p. 66",
    "masterId": "classFeatures-165"
  },
  {
    "classKey": "soldier",
    "className": "Soldier",
    "name": "Formation Combat - Light Cavalry",
    "levels": "3, 7, 11, 15, 19",
    "abilityType": "Core feature choice",
    "description": "While two allied soldiers who also have Light Cavalry are within 20 feet of you: Gain a +1 circumstance bonus to all melee attack rolls. All three soldiers must be mounted and wear light or no armour.",
    "requirements": "Two allies with Light Cavalry, within 20 feet of you. All three soldiers must be mounted and wear light or no armour.",
    "source": "CR p. 66",
    "masterId": "classFeatures-166"
  },
  {
    "classKey": "soldier",
    "className": "Soldier",
    "name": "Formation Combat - Skirmisher",
    "levels": "3, 7, 11, 15, 19",
    "abilityType": "Core feature choice",
    "description": "While two allied soldiers who also have Skirmisher are within 10 feet of you: Gain a +1 circumstance bonus to Defence. All three soldiers must be on foot and wear light or no armour.",
    "requirements": "Two allies with Skirmisher, within 10 feet of you. All three soldiers must be on foot and wear light or no armour.",
    "source": "CR p. 66",
    "masterId": "classFeatures-167"
  },
  {
    "classKey": "soldier",
    "className": "Soldier",
    "name": "Advancing Infantry",
    "levels": "3, 7, 11, 15, 19",
    "abilityType": "Supplemental alternative / replacement",
    "description": "While two allied soldiers who also selected Advancing Infantry are within 5 feet of you: Gain +2 Parry Defence and +1 to melee attack rolls against adjacent enemies. All three use targe, aspis or heavy shields and wield one-handed weapons.",
    "requirements": "Uses a Formation Combat selection. Two allied soldiers with Advancing Infantry must be within 5 feet of you.",
    "source": "WC p. 29",
    "masterId": "classFeatures-168"
  },
  {
    "classKey": "soldier",
    "className": "Soldier",
    "name": "Hoplite",
    "levels": "3, 7, 11, 15, 19",
    "abilityType": "Supplemental alternative / replacement",
    "description": "While two allied soldiers who also selected Hoplite are within 10 feet of you: Gain Spearman feat benefits and +1 to hit with any spear. All three use a targe or aspis shield, wield spears and wear no heavier than light armour.",
    "requirements": "Uses a Formation Combat selection. Two allied soldiers with Hoplite must be within 10 feet of you.",
    "source": "WC p. 30",
    "masterId": "classFeatures-169"
  },
  {
    "classKey": "soldier",
    "className": "Soldier",
    "name": "Hurler",
    "levels": "3, 7, 11, 15, 19",
    "abilityType": "Supplemental alternative / replacement",
    "description": "While two allied soldiers who also selected Hurler are within 10 feet of you: Gain Precise Shot feat benefits and +2 to hit with thrown weapons. All three use thrown weapons and wear light or no armour.",
    "requirements": "Uses a Formation Combat selection. Two allied soldiers with Hurler must be within 10 feet of you.",
    "source": "WC p. 30",
    "masterId": "classFeatures-170"
  },
  {
    "classKey": "soldier",
    "className": "Soldier",
    "name": "Improved Advancing Infantry",
    "levels": "3, 7, 11, 15, 19",
    "abilityType": "Supplemental alternative / replacement",
    "description": "While two allied soldiers who also selected Improved Advancing Infantry are within 5 feet of you: Gain DR 2 against attacks from the front and +1 to damage rolls. All three face the same direction, use targe, aspis or heavy shields and wield one-handed weapons.",
    "requirements": "Uses a Formation Combat selection. Two allied soldiers with Improved Advancing Infantry must be within 5 feet of you. Requires the corresponding basic formation before selecting the improved version (Core p. 65).",
    "source": "WC p. 30",
    "masterId": "classFeatures-171"
  },
  {
    "classKey": "soldier",
    "className": "Soldier",
    "name": "Improved Hoplite",
    "levels": "3, 7, 11, 15, 19",
    "abilityType": "Supplemental alternative / replacement",
    "description": "While two allied soldiers who also selected Improved Hoplite are within 10 feet of you: Gain +2 Parry Defence and +1 to damage rolls with spears. All three use a targe or aspis shield, wield spears and wear no heavier than light armour.",
    "requirements": "Uses a Formation Combat selection. Two allied soldiers with Improved Hoplite must be within 10 feet of you. Requires the corresponding basic formation before selecting the improved version (Core p. 65).",
    "source": "WC p. 30",
    "masterId": "classFeatures-172"
  },
  {
    "classKey": "soldier",
    "className": "Soldier",
    "name": "Improved Hurler",
    "levels": "3, 7, 11, 15, 19",
    "abilityType": "Supplemental alternative / replacement",
    "description": "While two allied soldiers who also selected Improved Hurler are within 10 feet of you: Increase thrown-weapon range increments by one-half (x1.5) and gain +2 Armour Piercing with them. All three use thrown weapons and wear light or no armour.",
    "requirements": "Uses a Formation Combat selection. Two allied soldiers with Improved Hurler must be within 10 feet of you. Requires the corresponding basic formation before selecting the improved version (Core p. 65).",
    "source": "WC p. 30",
    "masterId": "classFeatures-173"
  },
  {
    "classKey": "soldier",
    "className": "Soldier",
    "name": "Improved Tortoise Heavy Infantry",
    "levels": "3, 7, 11, 15, 19",
    "abilityType": "Supplemental alternative / replacement",
    "description": "While two allied soldiers who also selected Improved Tortoise Heavy Infantry are within 5 feet of you: Gain +2 to hit with one-handed weapons and +3 additional Parry Defence against attacks from the front. All three face the same direction, use heavy shields and wear heavy armour.",
    "requirements": "Uses a Formation Combat selection. Two allied soldiers with Improved Tortoise Heavy Infantry must be within 5 feet of you. Requires the corresponding basic formation before selecting the improved version (Core p. 65).",
    "source": "WC p. 30",
    "masterId": "classFeatures-174"
  },
  {
    "classKey": "soldier",
    "className": "Soldier",
    "name": "Improved Volley Support",
    "levels": "3, 7, 11, 15, 19",
    "abilityType": "Supplemental alternative / replacement",
    "description": "While two allied soldiers who also selected Improved Volley Support are within 10 feet of you: Gain Improved Precise Shot feat benefits and +2 Armour Piercing with the formation’s bow-type weapon. All three use the same kind of bow-type weapon (bow, crossbow or arbalest) and wear the same type of armour.",
    "requirements": "Uses a Formation Combat selection. Two allied soldiers with Improved Volley Support must be within 10 feet of you. Requires the corresponding basic formation before selecting the improved version (Core p. 65).",
    "source": "WC p. 30",
    "masterId": "classFeatures-175"
  },
  {
    "classKey": "soldier",
    "className": "Soldier",
    "name": "Marine Formation",
    "levels": "3, 7, 11, 15, 19",
    "abilityType": "Supplemental alternative / replacement",
    "description": "When at least two other soldiers with Marine formation are involved in the same action, gain +1 circumstance bonus to attack rolls or skill checks required to execute or resist a boarding manoeuvre.",
    "requirements": "Replaces/modifies: Formation Combat choice; Prerequisite/culture: —",
    "source": "Argos and Zingara p. 86",
    "masterId": "classFeatures-176"
  },
  {
    "classKey": "soldier",
    "className": "Soldier",
    "name": "Tortoise Heavy Infantry",
    "levels": "3, 7, 11, 15, 19",
    "abilityType": "Supplemental alternative / replacement",
    "description": "While two allied soldiers who also selected Tortoise Heavy Infantry are within 5 feet of you: Gain +2 Parry Defence and DR 2 against attacks from the front. All three face the same direction, use heavy shields and wear heavy armour.",
    "requirements": "Uses a Formation Combat selection. Two allied soldiers with Tortoise Heavy Infantry must be within 5 feet of you.",
    "source": "WC p. 30",
    "masterId": "classFeatures-177"
  },
  {
    "classKey": "soldier",
    "className": "Soldier",
    "name": "Volley Support",
    "levels": "3, 7, 11, 15, 19",
    "abilityType": "Supplemental alternative / replacement",
    "description": "While two allied soldiers who also selected Volley Support are within 10 feet of you: Gain Far Shot feat benefits and +2 to hit with bow-type weapons (bows, crossbows and arbalests). All three use the same kind of bow-type weapon and wear the same type of armour.",
    "requirements": "Uses a Formation Combat selection. Two allied soldiers with Volley Support must be within 10 feet of you.",
    "source": "WC p. 30",
    "masterId": "classFeatures-178"
  },
  {
    "classKey": "soldier",
    "className": "Soldier",
    "name": "Officer",
    "levels": "5, 9, 13, 17",
    "abilityType": "Core / supplemental base-class ability",
    "description": "From Soldier level 5, temporarily allow other characters to count as soldiers with a specific formation. Each target must be of equal or lower level than the officer. The simultaneous target limit is the officer’s Intelligence bonus at level 5, Intelligence bonus +1 at level 9, +2 at level 13 and +3 at level 17.\nSpend a free action every round shouting orders; participants must obey. A character affected by Fighting-Madness, crimson mist, another effect incompatible with disciplined fighting, fear or terror does not count toward the formation for that effect’s duration.\nOther soldiers may be targeted to give them a formation they lack. An improved formation can be shared only if the target already possesses the corresponding basic formation. The formation’s distance, armour and mount requirements still apply.\nExample from the source: a fifth-level and third-level soldier both know Skirmisher. Using Officer to include a third character lets them form the required group of three, provided its other conditions are met.",
    "requirements": "Free action each round to shout orders; targets obey and are no higher level than the officer. Sharing an improved formation requires the target’s basic version.",
    "source": "CR p. 67",
    "masterId": "classFeatures-179"
  },
  {
    "classKey": "temptress",
    "className": "Temptress",
    "name": "Admirers",
    "levels": "7",
    "abilityType": "Core / supplemental base-class ability",
    "description": "At level 7, gain +2 to Gather Information checks around your social clique and a monthly stipend of 100 sp per point of Charisma (the score, not its modifier). After leaving an area, rebuilding a clique takes one month.\nOne admirer is a powerful Ally using Noble Ally rules (pp. 49–50): contact the ally personally or send word; the GM rolls 1d20 + your Charisma modifier + circumstance modifiers. Example DCs: simple aid 10, introduction to an equal-status person 15, physical assistance 25+. Example circumstances: recently assisted ally +2, risked your life +4, saved ally’s life +6 or more. Request aid once per month; each request in successive months raises the DC by 2.",
    "requirements": "Clique benefits depend on the local group. An ally must be reachable; distant contact can take time or be impossible.",
    "source": "CR p. 69, 49–50",
    "masterId": "classFeatures-180"
  },
  {
    "classKey": "temptress",
    "className": "Temptress",
    "name": "Binding Contract",
    "levels": "5",
    "abilityType": "Core / supplemental base-class ability",
    "description": "Create a verbal contract with an opposed Diplomacy check against the primary party responsible for the other side. Winning makes the other party bound to uphold the agreement. On failure, negotiations may not resume for at least one day.\nA sorcerer entering such a contract becomes subject to the Rule of Obsession, focused on fulfilling it or on the temptress. Core pp. 230–231: reduce Base PP by 1–3 according to the obsession’s strength and recalculate maximum PP from the reduced base. Incorporating the obsession into the sorcerer and their sorcery restores those lost points and grants an equal permanent increase. The GM adjudicates that process; merely signing or completing a contract is not stated to award PP automatically. Generally, no more than one obsession per year.",
    "requirements": "Opposed Diplomacy, not a Will save. The general Rule of Obsession expressly exempts sorcerers whose power comes from Dabbler (p. 231).",
    "source": "CR p. 69, 230–231",
    "masterId": "classFeatures-181"
  },
  {
    "classKey": "temptress",
    "className": "Temptress",
    "name": "Comeliness",
    "levels": "1",
    "abilityType": "Core / supplemental base-class ability",
    "description": "Gain a +2 circumstance bonus to Charisma-based skill checks when appearance could matter, and +2 Base Reputation. Exquisite later supersedes the appearance bonus.",
    "requirements": "Appearance must be relevant to the skill check.",
    "source": "CR p. 68",
    "masterId": "classFeatures-182"
  },
  {
    "classKey": "temptress",
    "className": "Temptress",
    "name": "Compelling Performance",
    "levels": "2, 6, 10, 14, 19",
    "abilityType": "Core / supplemental base-class ability",
    "description": "While unarmoured and with at least 5 ranks in Perform (any), fascinate all eligible observers within 30 feet who are attracted to your gender and are not otherwise distracted (such as by combat). Each may resist with Will DC 10 + your Perform skill modifier.\nFascinated targets take –4 to Listen and Spot checks while you keep performing; this becomes –6 at 10 Perform ranks and –8 at 15 ranks. A target that saves cannot be targeted again by this ability for 24 hours.\nDaily uses: 1 at level 2, 2 at level 6, 3 at level 10, 4 at level 14, and 5 at level 19 (Core table p. 70).",
    "requirements": "Requires 5+ Perform ranks and no armour; eligible, undistracted targets within 30 feet. The DC uses the skill modifier, not ranks alone.",
    "source": "CR p. 68, 70",
    "masterId": "classFeatures-183"
  },
  {
    "classKey": "temptress",
    "className": "Temptress",
    "name": "Lewd Distraction",
    "levels": "2, 6, 10, 14, 19",
    "abilityType": "Supplemental alternative / replacement",
    "description": "Replace Compelling Performance with a distracting display as a move action. Pass Reflex DC 12 to perform it, or DC 18 when wearing heavier than light armour. All combatants who can see you and find you sexually attractive, including allies, must pass Will DC 15 + your Charisma bonus or take –2 Dodge and Parry Defence until you are wounded or leave their line of sight.\nUses per day follow Compelling Performance: 1 at level 2, 2 at 6, 3 at 10, 4 at 14 and 5 at 19.",
    "requirements": "Replaces Compelling Performance. The display affects eligible friends and foes. Reflex is the Temptress’s execution check; Will is each observer’s resistance check.",
    "source": "WC p. 30",
    "masterId": "classFeatures-184"
  },
  {
    "classKey": "temptress",
    "className": "Temptress",
    "name": "Exquisite",
    "levels": "11",
    "abilityType": "Core / supplemental base-class ability",
    "description": "At level 11, the appearance-related circumstance bonus to Charisma-based skill checks becomes +4, superseding Comeliness. Gain a further one-time +2 Base Reputation.",
    "requirements": "Appearance must be relevant; the +4 skill bonus replaces Comeliness’s +2.",
    "source": "CR p. 71",
    "masterId": "classFeatures-185"
  },
  {
    "classKey": "temptress",
    "className": "Temptress",
    "name": "Glorious",
    "levels": "20",
    "abilityType": "Core / supplemental base-class ability",
    "description": "At level 20, the appearance-related circumstance bonus to Charisma-based skill checks becomes +6, superseding Exquisite. Gain another +2 Base Reputation.",
    "requirements": "Appearance must be relevant; the +6 skill bonus replaces Exquisite’s +4.",
    "source": "CR p. 71",
    "masterId": "classFeatures-186"
  },
  {
    "classKey": "temptress",
    "className": "Temptress",
    "name": "Inspire",
    "levels": "8",
    "abilityType": "Core / supplemental base-class ability",
    "description": "During your action, designate one ally within 30 feet as a free action. That ally gains +2 morale to attack rolls, saving throws and skill checks. If actively defending you, rather than merely fighting alongside you, the ally also gains +2 circumstance to Dodge or Parry Defence.",
    "requirements": "One ally within 30 feet. The paragraph does not state the bonus duration or how designating a new ally ends the previous benefit; GM clarification is needed.",
    "source": "CR p. 70",
    "masterId": "classFeatures-187"
  },
  {
    "classKey": "temptress",
    "className": "Temptress",
    "name": "Outrageous Flattery",
    "levels": "9",
    "abilityType": "Core / supplemental base-class ability",
    "description": "Flatter one target who could plausibly be attracted to you, has Intelligence above 3 and understands you. While you make compliments, the target must pass Will DC 10 + half your Temptress level + your Charisma modifier to take any hostile action toward you.\nIn combat, the target gains +2 circumstance on this save. A save total more than 10 above the DC causes offence at perceived mockery; if this occurs in combat, the target attacks you in preference to others for at least one round.",
    "requirements": "Target must understand you, have Intelligence 4+ and be plausibly attracted to you. Offence requires exceeding the DC by more than 10, not merely 10.",
    "source": "CR p. 70",
    "masterId": "classFeatures-188"
  },
  {
    "classKey": "temptress",
    "className": "Temptress",
    "name": "Savoir-Faire",
    "levels": "1",
    "abilityType": "Core / supplemental base-class ability",
    "description": "When intentionally trying to impress with a task, beating its DC by 5 or more grants +2 circumstance to your next Charisma-based skill check.\nAfter a bad failure, make a free-action Bluff check to make it look intentional; the GM sets the DC, usually 15 or 20, and a higher result makes the recovery look better. This changes how the failure appears, not the original check result.\nAs a free action, make Diplomacy opposed to someone trying to embarrass you, even if you are unaware of it; the GM can roll for you.",
    "requirements": "Flair bonus requires a successful task check at least 5 above its DC. Bluff/DC and opposed Diplomacy handle different situations.",
    "source": "CR p. 68",
    "masterId": "classFeatures-189"
  },
  {
    "classKey": "temptress",
    "className": "Temptress",
    "name": "Secret Art / Improved / Advanced / Perfected Secret Art",
    "levels": "3, 7, 11, 17",
    "abilityType": "Core / supplemental base-class ability",
    "description": "At level 3 choose one Secret Art: Politics, Sneak Attack or Sorcery. Improve the chosen path at level 7 (Improved), 11 (Advanced) and 17 (Perfected). See the three path entries for the complete grants at each level, including the ritual PP table and political protection.",
    "requirements": "Choose one path at level 3; later improvements follow that choice. These are alternative paths, not three simultaneous grants.",
    "source": "CR p. 68–71",
    "masterId": "classFeatures-190"
  },
  {
    "classKey": "temptress",
    "className": "Temptress",
    "name": "Secret Art Path - Politics",
    "levels": "3, 7, 11, 17",
    "abilityType": "Core feature choice",
    "description": "At level 3 choose one Noble social ability: Ally, Entertainer, Improved Standing, Refuge, Smear Others or Secrets. At each of levels 7, 11 and 17 choose one from Ally, Entertainer, Refuge, Smear Others or Secrets. Improved Standing is listed only for the level-3 choice. See the existing Noble social-ability entries for their mechanics (Core pp. 49–52).\nAt level 11 also become above suspicion for crimes short of premeditated murder: investigators assume innocence, and lesser crimes do not result in arrest or interrogation. You may redirect an investigator toward another target with Diplomacy opposed by the investigator’s Sense Motive. Failure has no adverse effect unless the crime is premeditated murder, in which case the investigator becomes certain you are the culprit.",
    "requirements": "Requires Politics Secret Art. Above-suspicion protection is a level-11 benefit; premeditated murder is the exception.",
    "source": "CR p. 69, 71",
    "masterId": "classFeatures-191"
  },
  {
    "classKey": "temptress",
    "className": "Temptress",
    "name": "Secret Art Path - Sneak Attack",
    "levels": "3, 7, 11, 17",
    "abilityType": "Core feature choice",
    "description": "Sneak Attack: +1d6 at level 3, +2d6 at level 7, +3d6 at level 11, +4d6 at level 17. It follows Thief Sneak Attack conditions (Core pp. 73–74), including armour, range and target restrictions; see the Thief Sneak Attack entry. This path does not grant Sneak Attack Style, and Thief style upgrades apply only to Thief-class dice.\nAt level 7 also gain a free-action body-language feint once per fight: Bluff opposed by Sense Motive; success makes the target flat-footed.",
    "requirements": "Requires Sneak Attack Secret Art. The free-feint paragraph does not specify how long flat-footed lasts; no extra duration is assumed here.",
    "source": "CR p. 68–69, 71, 73–74",
    "masterId": "classFeatures-192"
  },
  {
    "classKey": "temptress",
    "className": "Temptress",
    "name": "Secret Art Path - Sorcery",
    "levels": "3, 7, 11, 17",
    "abilityType": "Core feature choice",
    "description": "Level 3: gain one sorcery style and its basic spell, but no free defensive blast. Base PP becomes 2 + Wisdom modifier (minimum 1); if you already have Base PP, gain a one-time +2 to that existing base instead. Defensive blasts must be acquired as advanced spells (p. 230).\nLevel 7: gain one advanced spell from your style and a ritual PP method. Each hour of ritual intimacy with a suitable partner allows a Perform (ritual) check. The partner takes temporary Wisdom damage equal to PP gained.\nCheck bands, in order: below 10 / 10–14 / 15–19 / 20–24 / 25+. PP gained by partner level:\n1–10: 0 / 1 / 2 / 3 / 4.\n11–15: 0 / 2 / 4 / 6 / 8.\n16–19: 0 / 3 / 6 / 9 / 12.\n20+: 0 / 4 / 8 / 12 / 16.\nLevel 11: one advanced spell from your style and +2 Base PP. Level 17: another advanced spell from your style and another +2 Base PP.",
    "requirements": "Requires Sorcery Secret Art. Ritual gains are current PP; only the explicitly stated level benefits increase Base PP. Individual spell entries remain separate.",
    "source": "CR p. 68–69, 71, 230",
    "masterId": "classFeatures-193"
  },
  {
    "classKey": "temptress",
    "className": "Temptress",
    "name": "Self-Defence: Anatomy Knowledge",
    "levels": "3, 7, 17; level 11 unresolved",
    "abilityType": "Supplemental alternative / replacement",
    "description": "Self-Defence: +2 Heal checks and +1 damage on full-round attack actions. Improved: +4 Heal and +2 full-round attack damage. Perfected: +6 Heal and +3 full-round attack damage.\nThe damage benefit uses full-round attacks; the Heal bonus is not restricted to those attacks. These are the three printed tiers, not cumulative additions.",
    "requirements": "Replaces Secret Art and its greater versions; choose one Self-Defence path. Source gap: Core has tiers at 3, 7, 11 and 17, but WC names and tabulates only Self-Defence, Improved and Perfected. Their names align to 3, 7 and 17; the level-11 replacement is unspecified. Do not invent a fourth benefit or move Perfected to level 11 without a GM ruling.",
    "source": "WC p. 31",
    "masterId": "classFeatures-194"
  },
  {
    "classKey": "temptress",
    "className": "Temptress",
    "name": "Self-Defence: Avoidance",
    "levels": "3, 7, 17; level 11 unresolved",
    "abilityType": "Supplemental alternative / replacement",
    "description": "Self-Defence: +1 Dodge, or +2 when fighting defensively. Improved: +2 Dodge, or +4 when fighting defensively. Perfected: +3 Dodge, or +6 when fighting defensively.\nThe table gives normal and defensive values at each tier. It does not say to add the two values together or stack successive tiers.",
    "requirements": "Replaces Secret Art and its greater versions; choose one Self-Defence path. Source gap: Core has tiers at 3, 7, 11 and 17, but WC names and tabulates only Self-Defence, Improved and Perfected. Their names align to 3, 7 and 17; the level-11 replacement is unspecified. Do not invent a fourth benefit or move Perfected to level 11 without a GM ruling.",
    "source": "WC p. 31",
    "masterId": "classFeatures-195"
  },
  {
    "classKey": "temptress",
    "className": "Temptress",
    "name": "Self-Defence: Flexibility",
    "levels": "3, 7, 17; level 11 unresolved",
    "abilityType": "Supplemental alternative / replacement",
    "description": "Self-Defence: +1d4 damage when finesse fighting. Improved: +1d6 damage when finesse fighting. Perfected: +1d8 damage when finesse fighting. Use the die for the attained tier; the table describes a progression.",
    "requirements": "Replaces Secret Art and its greater versions; choose one Self-Defence path. Source gap: Core has tiers at 3, 7, 11 and 17, but WC names and tabulates only Self-Defence, Improved and Perfected. Their names align to 3, 7 and 17; the level-11 replacement is unspecified. Do not invent a fourth benefit or move Perfected to level 11 without a GM ruling.",
    "source": "WC p. 31",
    "masterId": "classFeatures-196"
  },
  {
    "classKey": "temptress",
    "className": "Temptress",
    "name": "Seductive Art",
    "levels": "2, 6, 10, 14, 18",
    "abilityType": "Core / supplemental base-class ability",
    "description": "Competence bonus to Diplomacy, Gather Information, Intimidate, Perform and Sense Motive: +1 at level 2, +2 at 6, +3 at 10, +4 at 14 and +5 at 18. Apply this bonus to magic attack bonus if Sorcery Secret Art is chosen at level 3.\nSuccessfully seducing someone of a race-and-class combination you have not previously seduced grants +2 to all attack rolls, magic attack rolls, damage rolls and saving throws for the whole next day, plus +2 Reputation for the next week.",
    "requirements": "Track new race-and-class combinations. Seductive Savant does not stack with the competence bonus on its chosen skill; no published race is automatically assigned to a homebrew origin.",
    "source": "CR p. 68, 70",
    "masterId": "classFeatures-197"
  },
  {
    "classKey": "temptress",
    "className": "Temptress",
    "name": "Seductive Savant",
    "levels": "4",
    "abilityType": "Core / supplemental base-class ability",
    "description": "Choose one skill: Bluff, Diplomacy, Gather Information, Intimidate or Perform. Gain a competence bonus equal to half your Temptress level on checks with it. This supersedes Seductive Art for that skill when higher and does not stack with it.",
    "requirements": "One chosen skill from the stated list; available from level 4.",
    "source": "CR p. 69",
    "masterId": "classFeatures-198"
  },
  {
    "classKey": "temptress",
    "className": "Temptress",
    "name": "Use Weakness as Strength",
    "levels": "13",
    "abilityType": "Core / supplemental base-class ability",
    "description": "When an opponent makes an opposed Charisma-, Intelligence- or Wisdom-based check against you, they use their lowest modifier among those three abilities instead of the check’s usual ability modifier. For example, Wisdom +3, Intelligence +0 and Charisma –1 means using –1 on an opposed Sense Motive check.",
    "requirements": "Applies to the opponent’s opposed mental-ability-based checks against you; it does not replace all skill bonuses or affect unrelated checks.",
    "source": "CR p. 71",
    "masterId": "classFeatures-199"
  },
  {
    "classKey": "temptress",
    "className": "Temptress",
    "name": "Veiled in Darkness",
    "levels": "16",
    "abilityType": "Core / supplemental base-class ability",
    "description": "If you attack a willing partner in a romantic or sexual encounter, that partner cannot act until combat’s second round unless they pass a Will save against a DC equal to your Bluff check result.\nAfter intimacy, the partner must pass Fortitude DC 10 + half your Temptress level + your Charisma modifier or fall into deep sleep for 1d6+4 hours. Violence, a bucket of water or an equivalent stimulus can wake them.",
    "requirements": "Available from level 16. The delayed-action effect and sleep effect have separate saving throws and DCs.",
    "source": "CR p. 71",
    "masterId": "classFeatures-200"
  },
  {
    "classKey": "thief",
    "className": "Thief",
    "name": "Bonus Feats - Eyes of the Cat / Light-Footed",
    "levels": "2, 4",
    "abilityType": "Core / supplemental base-class ability",
    "description": "Level 2: gain Eyes of the Cat as a bonus feat without its usual prerequisites. If already possessed, gain Alertness instead.\nLevel 4: gain Light-Footed as a bonus feat without its usual prerequisites. If already possessed, gain Fleet-Footed instead. See Feats for individual feat mechanics.",
    "requirements": "Automatic class grants at the stated levels. The source expressly waives prerequisites for Eyes of the Cat and Light-Footed.",
    "source": "CR p. 74",
    "masterId": "classFeatures-201",
    "aliases": [
      "Light-Footed"
    ]
  },
  {
    "classKey": "thief",
    "className": "Thief",
    "name": "Poison Use",
    "levels": "8",
    "abilityType": "Core / supplemental base-class ability",
    "description": "At level 8, gain Poison Use as a bonus feat without its usual prerequisites. See the Feats entry for mechanics.",
    "requirements": "No replacement feat is stated if Poison Use is already possessed.",
    "source": "CR p. 74",
    "masterId": "classFeatures-202"
  },
  {
    "classKey": "thief",
    "className": "Thief",
    "name": "Sneak Attack / Sneak Attack Style",
    "levels": "1–20",
    "abilityType": "Core / supplemental base-class ability",
    "description": "When the target cannot dodge or parry, or you flank it, a damaging attack gains Sneak Attack damage: +1 die at level 1, +1 more every two Thief levels, to +10 dice at level 19. Use d6s normally or d8s for a chosen Sneak Attack Style weapon; do not add both sets. Extra dice are not multiplied on a critical hit.\nThe attack must bypass armour or pierce it without using the extra sneak damage. Ranged sneak attacks require a target within 30 feet. A sap or unarmed strike may deal subdual sneak damage; an ordinary damage weapon cannot do so using the usual –4 attack penalty.\nOnly living creatures with discernible anatomy are eligible. Critical-hit immunity prevents sneak attacks. You must see and reach a vital spot; concealment or unreachable vitals prevents the attack.\nChoose one proficient style weapon at levels 1, 4, 8, 12, 16 and 20, including unarmed strikes or missile weapons. Sneak attacks with it gain +1 circumstance to the attack roll and upgrade only the Thief-class dice to d8s. Sneak dice from other classes remain unchanged. Example: Thief 4/Pirate 5 with poniard style adds 2d8 Thief + 1d6 Pirate sneak damage to the weapon’s base damage.",
    "requirements": "The attack must deal damage and satisfy the armour/target/range conditions. Style affects only Thief-class sneak dice; it does not upgrade Pirate or Temptress dice.",
    "source": "CR p. 73–74",
    "masterId": "classFeatures-203"
  },
  {
    "classKey": "thief",
    "className": "Thief",
    "name": "Special Ability",
    "levels": "6, 10, 14, 18",
    "abilityType": "Core / supplemental base-class ability",
    "description": "At levels 6, 10, 14 and 18 choose one: Crippling Strike, Evasion, Jack-of-all-trades, Opportunist, Skill Mastery, Sorcerous Protection, or a bonus feat. See the separate entries for each effect.",
    "requirements": "One option per grant. Skill Mastery expressly allows repeated selection for additional skills. The bonus-feat option requires all usual prerequisites.",
    "source": "CR p. 74",
    "masterId": "classFeatures-204"
  },
  {
    "classKey": "thief",
    "className": "Thief",
    "name": "Special Ability - Crippling Strike",
    "levels": "6, 10, 14, 18",
    "abilityType": "Core feature choice",
    "description": "When you damage an opponent with a sneak attack, also deal 2 points of Strength damage.",
    "requirements": "Requires a damaging sneak attack.",
    "source": "CR p. 74",
    "masterId": "classFeatures-205"
  },
  {
    "classKey": "thief",
    "className": "Thief",
    "name": "Special Ability - Evasion",
    "levels": "6, 10, 14, 18",
    "abilityType": "Core feature choice",
    "description": "When an effect allows a Reflex save for half damage, a successful save causes you to take no damage.",
    "requirements": "Works only in light armour or no armour.",
    "source": "CR p. 74",
    "masterId": "classFeatures-206"
  },
  {
    "classKey": "thief",
    "className": "Thief",
    "name": "Special Ability - Feat",
    "levels": "6, 10, 14, 18",
    "abilityType": "Core feature choice",
    "description": "Select a bonus feat instead of a special ability. Meet its usual prerequisites.",
    "requirements": "Uses one Special Ability selection. Template-granting feats remain excluded from this workbook’s available options.",
    "source": "CR p. 74",
    "masterId": "classFeatures-207"
  },
  {
    "classKey": "thief",
    "className": "Thief",
    "name": "Special Ability - Jack-of-all-trades",
    "levels": "6, 10, 14, 18",
    "abilityType": "Core feature choice",
    "description": "Gain +2 on all Craft and Profession skill checks.",
    "requirements": "Uses one Special Ability selection.",
    "source": "CR p. 74",
    "masterId": "classFeatures-208"
  },
  {
    "classKey": "thief",
    "className": "Thief",
    "name": "Special Ability - Opportunist",
    "levels": "6, 10, 14, 18",
    "abilityType": "Core feature choice",
    "description": "Once per round, make an attack of opportunity against an opponent just damaged by another character. This counts as your attack of opportunity for the round. Combat Reflexes does not permit using Opportunist more than once per round.",
    "requirements": "Opponent must have just taken damage from another character. Uses the normal attack-of-opportunity allowance.",
    "source": "CR p. 74",
    "masterId": "classFeatures-209"
  },
  {
    "classKey": "thief",
    "className": "Thief",
    "name": "Special Ability - Skill Mastery",
    "levels": "6, 10, 14, 18",
    "abilityType": "Core feature choice",
    "description": "Select 3 + Intelligence modifier skills. You may take 10 on checks with those skills even when stress or distractions would normally prevent it. You may select Skill Mastery repeatedly, choosing additional skills each time.",
    "requirements": "Record the chosen skills for each selection; no extra minimum number is stated.",
    "source": "CR p. 74",
    "masterId": "classFeatures-210"
  },
  {
    "classKey": "thief",
    "className": "Thief",
    "name": "Special Ability - Sorcerous Protection",
    "levels": "6, 10, 14, 18",
    "abilityType": "Core feature choice",
    "description": "Gain +2 resistance on all saving throws against spells and spell-like effects, whether Fortitude, Reflex or Will.",
    "requirements": "Applies to spells and spell-like effects.",
    "source": "CR p. 74",
    "masterId": "classFeatures-211"
  },
  {
    "classKey": "thief",
    "className": "Thief",
    "name": "Trap Disarming",
    "levels": "1",
    "abilityType": "Core / supplemental base-class ability",
    "description": "Use Search to locate traps with DC above 20, which the Core class text reserves for thieves. If your Disable Device check beats a trap’s DC by 10 or more, you may bypass it instead of disarming it and lead allies past at normal speed without risk.",
    "requirements": "Bypassing requires Disable Device at least 10 above the trap’s DC; locating and bypassing use different skills.",
    "source": "CR p. 74",
    "masterId": "classFeatures-212"
  },
  {
    "classKey": "thief",
    "className": "Thief",
    "name": "Trap Sense",
    "levels": "3, 6, 9, 12, 15, 18",
    "abilityType": "Core / supplemental base-class ability",
    "description": "Gain +1 to Reflex saves against traps and +1 dodge bonus to Dodge Defence against trap attacks at level 3. Both increase by +1 at levels 6, 9, 12, 15 and 18, reaching +6. Trap Sense bonuses from different classes stack.",
    "requirements": "Bonuses apply to traps; the Defence bonus applies to Dodge, not Parry.",
    "source": "CR p. 74",
    "masterId": "classFeatures-213"
  },
  {
    "classKey": "thief",
    "className": "Thief",
    "name": "Sneak Attack Style - Chosen Proficient Weapon",
    "levels": "1, 4, 8, 12, 16, 20",
    "abilityType": "Core feature choice",
    "description": "At levels 1, 4, 8, 12, 16 and 20 choose one weapon with which you are proficient, including unarmed strikes or missile weapons. Sneak attacks using it gain +1 circumstance to the attack roll and use d8s instead of d6s for Thief-class sneak damage only. Dice from other classes are not upgraded.",
    "requirements": "Requires proficiency with the chosen weapon and a valid sneak attack. Choosing a style does not grant weapon proficiency.",
    "source": "CR p. 74",
    "masterId": "classFeatures-214"
  },
  {
    "classKey": "thief",
    "className": "Thief",
    "name": "Dispatching Blow",
    "levels": "1, 3, 5, 7, 9, 11, 13, 15, 17, 19",
    "abilityType": "Supplemental alternative / replacement",
    "description": "Replace Sneak Attack with +1d6 damage on the first melee attack you inflict in a combat, provided it occurs in the first round and your initiative is faster than the target’s. Increase the bonus by +1d6 every two Thief levels, reaching +10d6 at level 19.",
    "requirements": "Replaces Sneak Attack progression. Verified source: WC p. 31, correcting the former CR pp. 73–74 citation. The phrase “first melee attack he inflicts” leaves missed-attack handling unstated; no fallback attack is assumed.",
    "source": "WC p. 31",
    "masterId": "classFeatures-215"
  },
  {
    "classKey": "thief",
    "className": "Thief",
    "name": "Poison Resistance",
    "levels": "8",
    "abilityType": "Supplemental alternative / replacement",
    "description": "At level 8, gain +5 to Fortitude saving throws against nonmagical poisons.",
    "requirements": "Replaces Poison Use. Applies to poisons that are not magical in nature.",
    "source": "WC p. 31",
    "masterId": "classFeatures-216"
  },
  {
    "classKey": "thief",
    "className": "Thief",
    "name": "Weapon Precision",
    "levels": "1, 4, 8, 12, 16, 20",
    "abilityType": "Supplemental alternative / replacement",
    "description": "Whenever you would select a Sneak Attack Style (levels 1, 4, 8, 12, 16 and 20), instead choose a light weapon for +2 Armour Piercing on all attacks with it. You may choose the same weapon repeatedly; the Armour Piercing bonuses accumulate.",
    "requirements": "Replaces Sneak Attack Style. Does not require a sneak attack; the selected weapon must be light.",
    "source": "WC p. 31",
    "masterId": "classFeatures-217"
  },
  {
    "classKey": "martialDisciple",
    "className": "Martial Disciple",
    "name": "Acrobatics",
    "levels": "3, 9, 15",
    "abilityType": "Core / supplemental base-class ability",
    "description": "Gain +5 to Jump, Tumble and Balance checks at level 3. The bonus increases to +10 at level 9 and +15 at level 15. Extraordinary ability.",
    "requirements": "Martial Disciple levels 3, 9 and 15. Each tier replaces the previous bonus.",
    "source": "WC p. 87",
    "masterId": "classFeatures-218"
  },
  {
    "classKey": "martialDisciple",
    "className": "Martial Disciple",
    "name": "Damage Reduction",
    "levels": "10, 13, 16, 19",
    "abilityType": "Core / supplemental base-class ability",
    "description": "Subtract 1 from damage taken from each blow or attack at level 10. Damage Reduction rises to 2 at level 13, 3 at level 16 and 4 at level 19. It can reduce damage to 0, never below 0. Extraordinary ability.",
    "requirements": "The class DR paragraph gives no armour restriction. Flesh of Mountains adds its separate unarmoured DR as specified in that discipline.",
    "source": "WC p. 88",
    "masterId": "classFeatures-219"
  },
  {
    "classKey": "martialDisciple",
    "className": "Martial Disciple",
    "name": "Disciplined Blow",
    "levels": "9",
    "abilityType": "Core / supplemental base-class ability",
    "description": "From level 9, add your positive Wisdom modifier to attack rolls in addition to the applicable Strength or Dexterity modifier.",
    "requirements": "The paragraph does not limit this bonus to unarmed strikes. It gives no ability-type designation.",
    "source": "WC p. 88",
    "masterId": "classFeatures-220"
  },
  {
    "classKey": "martialDisciple",
    "className": "Martial Disciple",
    "name": "Disciplined Defence",
    "levels": "3",
    "abilityType": "Core / supplemental base-class ability",
    "description": "From level 3, add your positive Wisdom modifier to Defence while unarmoured or wearing light armour. Extraordinary ability.",
    "requirements": "No benefit while wearing medium or heavy armour. The source calls this a bonus to Defence.",
    "source": "WC p. 87",
    "masterId": "classFeatures-221"
  },
  {
    "classKey": "martialDisciple",
    "className": "Martial Disciple",
    "name": "Improved Unarmed Strike",
    "levels": "1",
    "abilityType": "Core / supplemental base-class ability",
    "description": "Gain Improved Unarmed Strike as a bonus feat at level 1.",
    "requirements": "Martial Disciple level 1; no separate prerequisite waiver is printed.",
    "source": "WC p. 86",
    "masterId": "classFeatures-222"
  },
  {
    "classKey": "martialDisciple",
    "className": "Martial Disciple",
    "name": "Martial Discipline / Improved / Greater / Master Martial Discipline",
    "levels": "2, 7, 14, 20",
    "abilityType": "Core / supplemental base-class ability",
    "description": "At level 2 choose exactly one discipline: Fell Hand, Flesh of Mountains, Iron-Banded, Mighty Blows or Thousand Blows. You cannot later change it or acquire another. The GM may make other disciplines available.\nGain the chosen tree’s initial technique at level 2, Improved technique at 7, Greater technique at 14 and Master technique at 20. Every later technique must come from the same tree as the first.",
    "requirements": "One permanent discipline choice. Each of the five trees has one technique at each of levels 2, 7, 14 and 20; these are not four independent tree selections.",
    "source": "WC p. 86–89",
    "masterId": "classFeatures-223"
  },
  {
    "classKey": "martialDisciple",
    "className": "Martial Disciple",
    "name": "Fell Hand Discipline - Blind God's Eye (Su)",
    "levels": "20",
    "abilityType": "Martial Discipline technique",
    "description": "While using Strike the Soul, add 15 feet to your reach for unarmed strikes. Within that reach you can make attacks of opportunity, grant or benefit from flanking, trip, disarm, sunder and grapple. These are not ranged attacks and using this expanded reach does not itself provoke attacks of opportunity from nearby enemies.",
    "requirements": "Fell Hand discipline, Martial Disciple level 20.0. Remain in the tree selected at level 2. Requires Strike the Soul; this is not blanket immunity to attacks of opportunity.",
    "source": "WC p. 89",
    "masterId": "classFeatures-224"
  },
  {
    "classKey": "martialDisciple",
    "className": "Martial Disciple",
    "name": "Fell Hand Discipline - Blows Undreamt (Su)",
    "levels": "7",
    "abilityType": "Martial Discipline technique",
    "description": "Add your magic attack bonus to the Armour Piercing rating of your unarmed strikes.",
    "requirements": "Fell Hand discipline, Martial Disciple level 7.0. Remain in the tree selected at level 2.",
    "source": "WC p. 88",
    "masterId": "classFeatures-225"
  },
  {
    "classKey": "martialDisciple",
    "className": "Martial Disciple",
    "name": "Fell Hand Discipline - Clasp the Mind (Su)",
    "levels": "14",
    "abilityType": "Martial Discipline technique",
    "description": "Whenever an unarmed strike damages an opponent, drain 1d6 Power Points from the target. If the victim has no further Power Points, or never had any, it instead takes 1 point of temporary Wisdom damage.",
    "requirements": "Fell Hand discipline, Martial Disciple level 14.0. Remain in the tree selected at level 2. The text does not award drained Power Points to the disciple or clearly resolve a partly depleted pool; retain the printed conditional for GM adjudication.",
    "source": "WC p. 88",
    "masterId": "classFeatures-226"
  },
  {
    "classKey": "martialDisciple",
    "className": "Martial Disciple",
    "name": "Fell Hand Discipline - Strike the Soul (Su)",
    "levels": "2",
    "abilityType": "Martial Discipline technique",
    "description": "For unarmed attacks, you may use your magic attack bonus in place of your base attack bonus. When you do, the opponent must use its own magic attack bonus for defence instead of Parry or Dodge Defence. In a full attack, retain the number of iterative attacks allowed by your BAB, at the usual penalties.",
    "requirements": "Fell Hand discipline, Martial Disciple level 2.0. Remain in the tree selected at level 2. The source does not explain whether the substituted defence includes a base 10 or other modifiers. No defence formula is invented here.",
    "source": "WC p. 86",
    "masterId": "classFeatures-227"
  },
  {
    "classKey": "martialDisciple",
    "className": "Martial Disciple",
    "name": "Flesh of Mountains Discipline - Defy the Hammer (Ex)",
    "levels": "14",
    "abilityType": "Martial Discipline technique",
    "description": "While unarmoured, gain DR 6/–, functioning like armour DR. This supersedes Scorn the Blade. It stacks with DR granted by the Martial Disciple class or the Barbarian class.",
    "requirements": "Flesh of Mountains discipline, Martial Disciple level 14.0. Remain in the tree selected at level 2. Requires being unarmoured; discipline tiers replace rather than add to one another.",
    "source": "WC p. 88",
    "masterId": "classFeatures-228"
  },
  {
    "classKey": "martialDisciple",
    "className": "Martial Disciple",
    "name": "Flesh of Mountains Discipline - Dream the Mountain (Su)",
    "levels": "20",
    "abilityType": "Martial Discipline technique",
    "description": "Your damage reduction also applies to magical and energy attacks that would otherwise affect you normally.",
    "requirements": "Flesh of Mountains discipline, Martial Disciple level 20.0. Remain in the tree selected at level 2. This technique expands DR coverage; it does not state a new DR amount.",
    "source": "WC p. 89",
    "masterId": "classFeatures-229"
  },
  {
    "classKey": "martialDisciple",
    "className": "Martial Disciple",
    "name": "Flesh of Mountains Discipline - Scorn the Blade (Ex)",
    "levels": "7",
    "abilityType": "Martial Discipline technique",
    "description": "While unarmoured, gain DR 4/–, functioning like armour DR. This supersedes Surmount the Dagger. It stacks with DR granted by the Martial Disciple class or the Barbarian class.",
    "requirements": "Flesh of Mountains discipline, Martial Disciple level 7.0. Remain in the tree selected at level 2. Requires being unarmoured; discipline tiers replace rather than add to one another.",
    "source": "WC p. 88",
    "masterId": "classFeatures-230"
  },
  {
    "classKey": "martialDisciple",
    "className": "Martial Disciple",
    "name": "Flesh of Mountains Discipline - Surmount the Dagger (Ex)",
    "levels": "2",
    "abilityType": "Martial Discipline technique",
    "description": "While unarmoured, gain DR 2/–, functioning like armour DR. It stacks with DR granted by the Martial Disciple class or the Barbarian class.",
    "requirements": "Flesh of Mountains discipline, Martial Disciple level 2.0. Remain in the tree selected at level 2. Requires being unarmoured; discipline tiers replace rather than add to one another.",
    "source": "WC p. 86",
    "masterId": "classFeatures-231"
  },
  {
    "classKey": "martialDisciple",
    "className": "Martial Disciple",
    "name": "Iron-Banded Discipline - Cage of Limbs (Ex)",
    "levels": "14",
    "abilityType": "Martial Discipline technique",
    "description": "Treat yourself as Huge for grappling, with +8 on grapple checks. This may make you immune to certain creatures’ improved grab abilities.",
    "requirements": "Iron-Banded discipline, Martial Disciple level 14.0. Remain in the tree selected at level 2. The effective size applies to grappling; no general size change is granted.",
    "source": "WC p. 88",
    "masterId": "classFeatures-232"
  },
  {
    "classKey": "martialDisciple",
    "className": "Martial Disciple",
    "name": "Iron-Banded Discipline - Iron God's Grasp (Ex)",
    "levels": "20",
    "abilityType": "Martial Discipline technique",
    "description": "Treat yourself as Gargantuan for grappling, with +16 on grapple checks. This may make you immune to certain creatures’ improved grab abilities. You may grapple normally or hold the opponent one-handed. A one-handed hold imposes –20 on grapple checks, but you are not considered grappled yourself.",
    "requirements": "Iron-Banded discipline, Martial Disciple level 20.0. Remain in the tree selected at level 2. The effective size applies to grappling; no general size change is granted.",
    "source": "WC p. 89",
    "masterId": "classFeatures-233"
  },
  {
    "classKey": "martialDisciple",
    "className": "Martial Disciple",
    "name": "Iron-Banded Discipline - One Hundred Hands (Ex)",
    "levels": "7",
    "abilityType": "Martial Discipline technique",
    "description": "Treat yourself as Large for grappling, with +4 on grapple checks. This may make you immune to certain creatures’ improved grab abilities.",
    "requirements": "Iron-Banded discipline, Martial Disciple level 7.0. Remain in the tree selected at level 2. The effective size applies to grappling; no general size change is granted.",
    "source": "WC p. 88",
    "masterId": "classFeatures-234"
  },
  {
    "classKey": "martialDisciple",
    "className": "Martial Disciple",
    "name": "Iron-Banded Discipline - Snapping Mongoose Strike (Ex)",
    "levels": "2",
    "abilityType": "Martial Discipline technique",
    "description": "Whenever your unarmed strike deals damage, you may initiate a grapple attempt. Without Improved Grapple, the grapple attempt still provokes an attack of opportunity normally.",
    "requirements": "Iron-Banded discipline, Martial Disciple level 2.0. Remain in the tree selected at level 2.",
    "source": "WC p. 86",
    "masterId": "classFeatures-235"
  },
  {
    "classKey": "martialDisciple",
    "className": "Martial Disciple",
    "name": "Mighty Blows Discipline - Dread Blow (Ex)",
    "levels": "2",
    "abilityType": "Martial Discipline technique",
    "description": "Sacrifice any additional attacks to make one unarmed strike as a full-round action. A hit is automatically a critical threat.",
    "requirements": "Mighty Blows discipline, Martial Disciple level 2.0. Remain in the tree selected at level 2. This does not automatically confirm the threat; Dread God’s Hammer supplies that later benefit.",
    "source": "WC p. 86",
    "masterId": "classFeatures-236"
  },
  {
    "classKey": "martialDisciple",
    "className": "Martial Disciple",
    "name": "Mighty Blows Discipline - Dread God's Hammer (Ex)",
    "levels": "20",
    "abilityType": "Martial Discipline technique",
    "description": "Automatically confirm critical threats, including those produced by Dread Blow. A creature that fails its save against Stunning Blow is stunned for 1d4–1 minutes rather than rounds.",
    "requirements": "Mighty Blows discipline, Martial Disciple level 20.0. Remain in the tree selected at level 2. Retain the printed 1d4–1 duration, which can be zero. The confirmation sentence does not state an unarmed-only restriction.",
    "source": "WC p. 89",
    "masterId": "classFeatures-237"
  },
  {
    "classKey": "martialDisciple",
    "className": "Martial Disciple",
    "name": "Mighty Blows Discipline - Stunning Blow (Ex)",
    "levels": "7",
    "abilityType": "Martial Discipline technique",
    "description": "An unarmed critical hit stuns its target for 1d4–1 rounds unless the target succeeds on a Fortitude save, DC 10 + half your Martial Disciple class level + your Wisdom modifier.",
    "requirements": "Mighty Blows discipline, Martial Disciple level 7.0. Remain in the tree selected at level 2. Retain the printed 1d4–1 duration, which can be zero. Dread God’s Hammer later changes the unit to minutes.",
    "source": "WC p. 88",
    "masterId": "classFeatures-238"
  },
  {
    "classKey": "martialDisciple",
    "className": "Martial Disciple",
    "name": "Mighty Blows Discipline - Tree-Fell Strike (Su)",
    "levels": "14",
    "abilityType": "Martial Discipline technique",
    "description": "Your critical hits deal extra damage even to objects or creatures normally immune to critical damage, such as plants.",
    "requirements": "Mighty Blows discipline, Martial Disciple level 14.0. Remain in the tree selected at level 2. This overrides critical-damage immunity; it does not remove unrelated immunities.",
    "source": "WC p. 88",
    "masterId": "classFeatures-239"
  },
  {
    "classKey": "martialDisciple",
    "className": "Martial Disciple",
    "name": "Thousand Blows Discipline - Forest of Fists (Ex)",
    "levels": "7",
    "abilityType": "Martial Discipline technique",
    "description": "Multiple enemies attacking you do not gain the usual cumulative bonuses to their attacks. You can still be flanked.",
    "requirements": "Thousand Blows discipline, Martial Disciple level 7.0. Remain in the tree selected at level 2. Cancels the multiple-attacker cumulative bonus, not flanking.",
    "source": "WC p. 88",
    "masterId": "classFeatures-240"
  },
  {
    "classKey": "martialDisciple",
    "className": "Martial Disciple",
    "name": "Thousand Blows Discipline - One Thousand As One (Ex)",
    "levels": "14",
    "abilityType": "Martial Discipline technique",
    "description": "Add together the damage dealt to a target during the round and apply Damage Reduction to that total instead of to the individual blows.",
    "requirements": "Thousand Blows discipline, Martial Disciple level 14.0. Remain in the tree selected at level 2. The paragraph does not state an unarmed-only restriction or specify a separate damage-resolution procedure.",
    "source": "WC p. 88",
    "masterId": "classFeatures-241"
  },
  {
    "classKey": "martialDisciple",
    "className": "Martial Disciple",
    "name": "Thousand Blows Discipline - Second Hand (Ex)",
    "levels": "2",
    "abilityType": "Martial Discipline technique",
    "description": "Gain the bonus feat printed as “Two-Weapon Combat Proficiency”, even without its prerequisites. While fighting unarmed, count as fighting with two weapons.",
    "requirements": "Thousand Blows discipline, Martial Disciple level 2.0. Remain in the tree selected at level 2. Editorial name cross-reference: Core 2E calls the corresponding feat Two-Weapon Combat. No separate feat is created.",
    "source": "WC p. 87",
    "masterId": "classFeatures-242"
  },
  {
    "classKey": "martialDisciple",
    "className": "Martial Disciple",
    "name": "Thousand Blows Discipline - Storm of Wrath (Ex)",
    "levels": "20",
    "abilityType": "Martial Discipline technique",
    "description": "Gain Whirlwind Attack as a bonus feat without needing its prerequisites. You may use Whirlwind Attack as one attack instead of a full-attack action. This permits multiple Whirlwind Attacks in a round, a move action plus a Whirlwind Attack, or combining it with other attacks.",
    "requirements": "Thousand Blows discipline, Martial Disciple level 20.0. Remain in the tree selected at level 2.",
    "source": "WC p. 89",
    "masterId": "classFeatures-243"
  },
  {
    "classKey": "martialDisciple",
    "className": "Martial Disciple",
    "name": "Mobility / Improved Mobility / Greater Mobility",
    "levels": "5, 10, 15",
    "abilityType": "Core / supplemental base-class ability",
    "description": "Level 5 — Mobility: +4 Dodge Defence against attacks of opportunity caused by moving out of or within a threatened area. If you already have Mobility, gain Improved Mobility instead. Does not apply while mounted.\nLevel 10 — Improved Mobility: if you move at least 10 feet during the combat round, you do not provoke attacks of opportunity whatever you do. If you already have Improved Mobility, gain Greater Mobility instead. Does not apply while mounted.\nLevel 15 — Greater Mobility: move up to your speed as part of a full attack, taking movement and attacks in any order. Does not apply while mounted or wearing heavy armour. All three are extraordinary abilities.",
    "requirements": "Martial Disciple levels 5, 10 and 15. No further replacement benefit is stated for already possessing Greater Mobility.",
    "source": "WC p. 87–89",
    "masterId": "classFeatures-244"
  },
  {
    "classKey": "martialDisciple",
    "className": "Martial Disciple",
    "name": "Speed of the Hare",
    "levels": "11",
    "abilityType": "Core / supplemental base-class ability",
    "description": "Increase your base speed by 30 feet at level 11. Extraordinary ability.",
    "requirements": "Stacks with Speed of the Wind when that feature is gained at level 17.",
    "source": "WC p. 88",
    "masterId": "classFeatures-245"
  },
  {
    "classKey": "martialDisciple",
    "className": "Martial Disciple",
    "name": "Speed of the Wind",
    "levels": "17",
    "abilityType": "Core / supplemental base-class ability",
    "description": "Increase your base speed by an additional 30 feet at level 17. This stacks with Speed of the Hare for a total +60 feet to base speed. Extraordinary ability.",
    "requirements": "Martial Disciple level 17; additional to the level-11 increase.",
    "source": "WC p. 89",
    "masterId": "classFeatures-246"
  },
  {
    "classKey": "martialDisciple",
    "className": "Martial Disciple",
    "name": "Uncanny Dodge / Improved Uncanny Dodge",
    "levels": "4, 8",
    "abilityType": "Core / supplemental base-class ability",
    "description": "The Martial Disciple progression table grants Uncanny Dodge at level 4 and Improved Uncanny Dodge at level 8. The class chapter does not provide rules paragraphs defining either feature.",
    "requirements": "Source gap: WC pp. 85–89 lists these table grants but omits their mechanics. The previous Barbarian-specific text is not a verified Martial Disciple rule. Confirm the intended mechanics and multiclass interaction with the GM.",
    "source": "WC p. 87 (table)",
    "masterId": "classFeatures-247"
  },
  {
    "classKey": "agentOfTheCrown",
    "className": "Agent of the Crown",
    "name": "Agent of the Crown Ability",
    "levels": "1, 4, 7, 10",
    "abilityType": "Prestige class ability",
    "description": "Choose ONE ability at class levels 1, 4, 7 and 10: Informant, Promotion, Street Fighting, Streetwise or Suspicious Nature. Streetwise and Suspicious Nature are separate selections, even though their descriptions share one workbook row. Authority is a separate automatic level-1 grant. Promotion can advance through successive ranks; the text does not establish repeat-selection or stacking benefits for the other options.\nSource: Messantia – City of Riches (1E), Book II, pp. 10–11.",
    "requirements": "",
    "source": "MCR p. II: 9– 11",
    "masterId": "classFeatures-248"
  },
  {
    "classKey": "agentOfTheCrown",
    "className": "Agent of the Crown",
    "name": "Informant",
    "levels": "1, 4, 7, 10",
    "abilityType": "Prestige class ability",
    "description": "Choose an informant who trades secrets, gossip and unusual information for lenience or camaraderie. Seeking out that informant grants +5 circumstance to Gather Information. The GM may also provide plot-specific information. The bonus is tied to consulting the informant, not every Gather Information check. No time, fee or repeat-selection rule is specified.\nSource: Messantia – City of Riches (1E), Book II, p. 10.",
    "requirements": "",
    "source": "MCR p. II: 9– 11",
    "masterId": "classFeatures-249"
  },
  {
    "classKey": "agentOfTheCrown",
    "className": "Agent of the Crown",
    "name": "Promotion",
    "levels": "1, 4, 7, 10",
    "abilityType": "Prestige class ability",
    "description": "Begin with officer authority equivalent to corporal. Each Promotion advances military standing through corporal, sergeant, sergeant major, lieutenant, commander and general. The GM may require a noteworthy deed or award a promotion for deeds without spending an ability choice. Leadership is required to rise above sergeant major. Rank brings duties and command responsibilities, not a grant of the Leadership feat.\nTypical commands: sergeant, 12–18 level-1 soldiers; sergeant major, part of a platoon command of 30–40 level-1 soldiers with a level-2–3 sergeant and level-4 senior officer; lieutenant, about 100 level-1 soldiers and a command chain; Guardian commander, a garrison of 2–4 companies. No general’s troop total is specified.\nRequisitioning troops, supplies or special duty requires a valid duty-related request through the superior officer and DC 15 Diplomacy. Investigation and special duty remain the agent’s primary role. These are published organisational resources, not personal followers or homebrew appointments.\nSource: Messantia – City of Riches (1E), Book II, pp. 10–11.",
    "requirements": "",
    "source": "MCR p. II: 9– 11",
    "masterId": "classFeatures-250"
  },
  {
    "classKey": "agentOfTheCrown",
    "className": "Agent of the Crown",
    "name": "Street Fighting",
    "levels": "1, 4, 7, 10",
    "abilityType": "Prestige class ability",
    "description": "In urban combat such as confined alleys, houses, shantytowns and crowded markets, negate the flanking modifiers opponents would gain against you. Under Core 2E p. 198 this removes the normal +2 flanking attack bonus. The text does not say you cannot be flanked or explicitly remove flanking-based sneak attacks; that broader immunity is unresolved. It does not expressly negate separate multiple-opponent bonuses.\nSource: Messantia – City of Riches (1E), Book II, p. 11; Core 2E p. 198.",
    "requirements": "",
    "source": "MCR p. II: 9– 11",
    "masterId": "classFeatures-251",
    "aliases": [
      "Street Fight"
    ]
  },
  {
    "classKey": "agentOfTheCrown",
    "className": "Agent of the Crown",
    "name": "Streetwise / Suspicious Nature (separate choices)",
    "levels": "1, 4, 7, 10",
    "abilityType": "Prestige class ability",
    "description": "These are TWO separate Agent of the Crown choices, not a combined grant.\nStreetwise: you cannot become lost in Messantia and may always take 20 on Knowledge (local) checks to recall information about the city and its environs. If you possess Track, you may trail targets through the city’s streets and alleys. The source calls the feat “Tracking”; Core 2E p. 139 calls it Track and uses Survival checks. This ability does not grant that feat or automatic tracking success. City scope remains Messantia until adapted by the GM.\nSuspicious Nature: +2 on Sense Motive efforts to counter Bluff or see through a Disguise. The source names Sense Motive for both uses. Core 2E normally opposes Disguise with Spot; retain this source-specific wording and have the GM resolve how the Sense Motive attempt is triggered, rather than silently changing the bonus to Spot.\nSource: Messantia – City of Riches (1E), Book II, p. 11; Core 2E pp. 101–102, 139.",
    "requirements": "",
    "source": "MCR p. II: 9– 11",
    "masterId": "classFeatures-252",
    "aliases": [
      "Streetwise"
    ]
  },
  {
    "classKey": "agentOfTheCrown",
    "className": "Agent of the Crown",
    "name": "Authority",
    "levels": "1",
    "abilityType": "Prestige class ability",
    "description": "At level 1, choose service as a corporal/officer of the Patrol or Argossean Guardians, or as an autonomous investigator reporting to senior commanders. Authority permits arrests in the king’s name, enforcement of Argos’ laws and defence of its borders. The source refers to Book I for Messantian law. This is jurisdictional authority, not immunity from law or unrestricted command of troops.\nThe King’s Hand requires a notable deed and the king’s invitation; prestige-class entry does not automatically grant membership. Published offices and jurisdiction are retained as provenance, with homebrew equivalents left unassigned.\nSource: Messantia – City of Riches (1E), Book II, pp. 10–11.",
    "requirements": "",
    "source": "MCR p. II: 9– 11",
    "masterId": "classFeatures-253"
  },
  {
    "classKey": "agentOfTheCrown",
    "className": "Agent of the Crown",
    "name": "Interrogation",
    "levels": "2, 5, 8",
    "abilityType": "Prestige class ability",
    "description": "Gain +2 at level 2, +4 at level 5 and +6 at level 8 on interrogation attempts using Bluff, Diplomacy or Intimidate. These are replacement tiers, not cumulative grants or bonuses to every use of those skills. Use the chosen skill through the contested-skill rules to seek withheld information, a confession or an admission of guilt. The GM determines the truth of information obtained; success does not guarantee an accurate confession. The feature specifies no unique opposed skill, DC or action duration.\nSource: Messantia – City of Riches (1E), Book II, p. 11.",
    "requirements": "",
    "source": "MCR p. II: 9– 11",
    "masterId": "classFeatures-254"
  },
  {
    "classKey": "agentOfTheCrown",
    "className": "Agent of the Crown",
    "name": "Bonus Feat",
    "levels": "3, 6, 9",
    "abilityType": "Prestige class ability",
    "description": "At levels 3, 6 and 9 choose any feat for which you qualify. This is not restricted to Soldier bonus feats or the House Agent list. Apply normal feat prerequisites under the 2E baseline. The source mistakenly says “house agent” inside the Agent of the Crown entry; its heading and progression table establish the contextual attribution.\nSource: Messantia – City of Riches (1E), Book II, p. 11.",
    "requirements": "",
    "source": "MCR p. II: 9– 11",
    "masterId": "classFeatures-255"
  },
  {
    "classKey": "axeman",
    "className": "Axeman",
    "name": "Axe Mastery",
    "levels": "1, 3, 5, 7",
    "abilityType": "Prestige class ability",
    "description": "Axe Mastery grants the following melee attack/damage bonuses with axe-type weapons: level 1 +0/+1; level 3 +1/+1; level 5 +1/+2; level 7 +2/+2. These are the current bonuses at each tier, and stack normally with feats and other class features. Axe-type weapons must have “axe” in their name; merely having an axe-like blade is insufficient. Power Hurler extends these bonuses to thrown axes at level 3.\nSource: The Warrior’s Companion, pp. 58, 60.",
    "requirements": "",
    "source": "WC p. 58–60",
    "masterId": "classFeatures-256"
  },
  {
    "classKey": "axeman",
    "className": "Axeman",
    "name": "Bonus Feat",
    "levels": "2, 5, 8",
    "abilityType": "Prestige class ability",
    "description": "Choose one bonus feat at Axeman levels 2, 5 and 8. Meet all normal prerequisites. Eligible feats: Alertness, Athletic, Blind-Fight, Cleave, Combat Expertise, Combat Reflexes, Deadly, Dodge, Endurance, Fighting-Madness, Great Cleave, Hold Ground, Improved Bull Rush, Improved Critical, Improved Initiative, Improved Overrun, Improved Sunder, Parry, Reflexive Parry, Run, Shield-splitter, Two-Weapon Combat, Two-Weapon Defence, Weapon Specialisation (axe-type), Whirlwind Attack.\nSource: The Warrior’s Companion, pp. 58–59.",
    "requirements": "",
    "source": "WC p. 58–60",
    "masterId": "classFeatures-257"
  },
  {
    "classKey": "axeman",
    "className": "Axeman",
    "name": "Low Grip",
    "levels": "2",
    "abilityType": "Prestige class ability",
    "description": "As a move action, turn a two-handed axe into a Reach weapon by changing your grip. Use the normal Reach-weapon rules. The paragraph does not specify an expiry or the action needed to return to the normal grip.\nSource: The Warrior’s Companion, p. 59.",
    "requirements": "",
    "source": "WC p. 58–60",
    "masterId": "classFeatures-258"
  },
  {
    "classKey": "axeman",
    "className": "Axeman",
    "name": "Power Hurler",
    "levels": "3",
    "abilityType": "Prestige class ability",
    "description": "Apply your Axe Mastery attack and damage bonuses to thrown axe-type weapons. You may also use Power Attack with thrown axes.\nSource: The Warrior’s Companion, p. 59.",
    "requirements": "",
    "source": "WC p. 58–60",
    "masterId": "classFeatures-259"
  },
  {
    "classKey": "axeman",
    "className": "Axeman",
    "name": "Butcher's Cleave",
    "levels": "4",
    "abilityType": "Prestige class ability",
    "description": "You may trigger Cleave, or other feats based on Cleave, when you roll maximum damage on a melee attack, as well as under the feat’s normal trigger. Butcher’s Cleave cannot be used on the same target twice in one chain of cleaving attacks.\nThis modifies qualifying Cleave feats; it does not grant them. The paragraph does not define how bonus damage dice affect “maximum damage”, and does not expressly restrict this trigger to axe attacks.\nSource: The Warrior’s Companion, p. 59.",
    "requirements": "",
    "source": "WC p. 58–60",
    "masterId": "classFeatures-260"
  },
  {
    "classKey": "axeman",
    "className": "Axeman",
    "name": "To the Bone",
    "levels": "6",
    "abilityType": "Prestige class ability",
    "description": "As a full-round attack, make a single axe strike using Power Attack. For each point of attack penalty taken, add +2 damage when wielding the axe in one hand, or +3 damage when wielding it in two hands. These are the enhanced Power Attack exchange rates for this strike.\nSource: The Warrior’s Companion, p. 59.",
    "requirements": "",
    "source": "WC p. 58–60",
    "masterId": "classFeatures-261"
  },
  {
    "classKey": "axeman",
    "className": "Axeman",
    "name": "High Grip",
    "levels": "6",
    "abilityType": "Prestige class ability",
    "description": "Wield a two-handed axe-type weapon in one hand, taking –1 to hit and –1 damage. You suffer 1 point of nonlethal damage each round you use this grip.\nSource: The Warrior’s Companion, p. 59.",
    "requirements": "",
    "source": "WC p. 58–60",
    "masterId": "classFeatures-262"
  },
  {
    "classKey": "axeman",
    "className": "Axeman",
    "name": "Disarming Stroke",
    "levels": "7",
    "abilityType": "Prestige class ability",
    "description": "As a full-round attack action, make a normal melee attack with an axe-type weapon at –4 to hit, combined with the rules for a normal Disarm manoeuvre (Core 2E p. 206).\nThe source combines a normal attack and Disarm but does not specify a unified roll sequence or how failure of one part affects the other. Normal Disarm rules include opposed rolls and provoking an attack of opportunity unless prevented by a feat or other rule; no automatic disarm or blanket waiver is granted.\nSource: The Warrior’s Companion, p. 59.",
    "requirements": "",
    "source": "WC p. 58–60",
    "masterId": "classFeatures-263"
  },
  {
    "classKey": "axeman",
    "className": "Axeman",
    "name": "Brutal Force",
    "levels": "8",
    "abilityType": "Prestige class ability",
    "description": "All axe attacks of any kind impose –2 on the target’s Parry Defence and gain +1 Armour Piercing. The Parry penalty applies against those axe attacks; the text gives no lasting penalty on the target against other attackers.\nSource: The Warrior’s Companion, p. 59.",
    "requirements": "",
    "source": "WC p. 58–60",
    "masterId": "classFeatures-264"
  },
  {
    "classKey": "axeman",
    "className": "Axeman",
    "name": "Sundering Stroke",
    "levels": "9",
    "abilityType": "Prestige class ability",
    "description": "As a full-round attack action, make a normal melee attack with an axe-type weapon at –4 to hit, combined with the rules for a normal Sunder manoeuvre (Core 2E p. 211).\nThe source describes striking weapon and flesh together but does not specify the combined roll sequence or how failure of one part affects the other. Normal Sunder rules include opposed rolls and provoking an attack of opportunity unless prevented by a feat or other rule; the feature does not automatically destroy the weapon or ignore Hardness.\nSource: The Warrior’s Companion, p. 59.",
    "requirements": "",
    "source": "WC p. 58–60",
    "masterId": "classFeatures-265"
  },
  {
    "classKey": "axeman",
    "className": "Axeman",
    "name": "Unstoppable Stroke",
    "levels": "10",
    "abilityType": "Prestige class ability",
    "description": "When attacking with To the Bone, reduce the target’s Parry Defence and total Damage Reduction by the number of points taken as your Power Attack penalty. This is in addition to To the Bone’s enhanced damage. For example, a –4 Power Attack penalty reduces both target values by 4 for that attack.\nThe reductions apply to a To the Bone attack; the feature does not make every axe attack ignore all defences. The source does not specify a floor or a detailed order for combining this DR reduction with other effects.\nSource: The Warrior’s Companion, p. 59.",
    "requirements": "",
    "source": "WC p. 58–60",
    "masterId": "classFeatures-266"
  },
  {
    "classKey": "dancingSavage",
    "className": "Dancing Savage",
    "name": "Improved Uncanny Dodge",
    "levels": "1",
    "abilityType": "Prestige class ability",
    "description": "You can no longer be flanked unless the attacker has at least four more thief or pirate levels than your combined barbarian and Dancing Savage levels. Levels in other classes granting uncanny dodge also stack for this threshold, as stated in the source. This grants Improved Uncanny Dodge at level 1; it does not separately grant the basic Uncanny Dodge feature.\nSource: Across the Thunder River (1E, 2004), p. 144.",
    "requirements": "",
    "source": "ATR p. 144–145",
    "masterId": "classFeatures-267"
  },
  {
    "classKey": "dancingSavage",
    "className": "Dancing Savage",
    "name": "Sneak Attack",
    "levels": "1, 4, 7, 10",
    "abilityType": "Prestige class ability",
    "description": "Deal +1d6 sneak attack damage at Dancing Savage level 1, +2d6 at 4, +3d6 at 7 and +4d6 at 10 when the target can neither dodge nor parry, or you flank it. These dice are not multiplied on a critical hit. Ranged sneak attacks require a target within 30 feet. The target must be living, have discernible anatomy and be vulnerable to critical hits; you must see and reach a vital spot, without concealment. Sap and unarmed sneak attacks may deal nonlethal damage; ordinary lethal weapons cannot simply take –4 to convert a sneak attack.\n2E baseline: apply Core pp. 73–74 and 198—the attack must damage the target and bypass or pierce armour without using sneak dice to achieve that. Keep this class’s d6 progression; the thief’s d8 style upgrade applies only to thief-derived dice. ATR omits the explicit armour clause and has a stray “Sneak Subdual…see below” reference, but grants no Sneak Subdual feature in its text or table.\nSource: Across the Thunder River (1E, 2004), pp. 144–145; Core 2E pp. 73–74, 198.",
    "requirements": "",
    "source": "ATR p. 144–145",
    "masterId": "classFeatures-268"
  },
  {
    "classKey": "dancingSavage",
    "className": "Dancing Savage",
    "name": "Whirlwind Attack",
    "levels": "2",
    "abilityType": "Prestige class ability",
    "description": "Gain Whirlwind Attack at level 2 even without its prerequisites. Use the Core 2E p. 141 feat: replace regular full-attack attacks with one melee attack at full BAB against each opponent in your threatened area, forfeiting the bonuses or extra attacks specified by that feat. Dance of Death at level 9 is a separate class ability with a stated 10-foot area.\nSource: Across the Thunder River (1E, 2004), p. 145; Core 2E p. 141.",
    "requirements": "",
    "source": "ATR p. 144–145",
    "masterId": "classFeatures-269"
  },
  {
    "classKey": "dancingSavage",
    "className": "Dancing Savage",
    "name": "Improved Mobility",
    "levels": "3",
    "abilityType": "Prestige class ability",
    "description": "Extraordinary. If you move at least 10 feet during a combat round, you do not provoke attacks of opportunity that round, whatever you do. Does not function while mounted. If you already have Improved Mobility, gain Greater Mobility instead, with that ability’s restrictions. The source does not explain resolving an earlier provoking action before the required movement occurs.\nSource: Across the Thunder River (1E, 2004), p. 145.",
    "requirements": "",
    "source": "ATR p. 144–145",
    "masterId": "classFeatures-270"
  },
  {
    "classKey": "dancingSavage",
    "className": "Dancing Savage",
    "name": "Greater Uncanny Dodge",
    "levels": "6",
    "abilityType": "Prestige class ability",
    "description": "Gain Greater Uncanny Dodge at level 6 even without its prerequisites. Use the equivalent 2E reprint in Player’s Guide pp. 62–63: an opponent readying an action against you or your action must succeed at an opposed Initiative check. If it fails, your action completes first and the opponent is flat-footed against it. You gain +4 on this opposed check, not on ordinary Initiative. No substantive change from ATR p. 126 was found.\nSource: Across the Thunder River (1E, 2004), pp. 126, 145; Player’s Guide 2E pp. 62–63.",
    "requirements": "",
    "source": "ATR p. 144–145",
    "masterId": "classFeatures-271"
  },
  {
    "classKey": "dancingSavage",
    "className": "Dancing Savage",
    "name": "Greater Feint",
    "levels": "7",
    "abilityType": "Prestige class ability",
    "description": "Gain the ATR p. 126 version of Greater Feint at level 7, ignoring prerequisites. Make one combat-feint check against every threatened foe, opposed separately by their Sense Motive checks. The printed 1E benefit denies each failed target its dodge bonus against your next melee attack on or before your next turn.\n2E baseline: use Core p. 207 feint resolution—Bluff against Sense Motive + defender’s BAB; a successful feint prevents both dodge and parry. Improved Feint, required for this class, makes this a move action. This is the multiple-target ATR feat, not Hyboria’s Fallen’s same-named free-action feat. The Feats sheet documents both versions; do not combine them.\nSource: Across the Thunder River (1E, 2004), pp. 126, 145; Core 2E p. 207.",
    "requirements": "",
    "source": "ATR p. 144–145",
    "masterId": "classFeatures-272"
  },
  {
    "classKey": "dancingSavage",
    "className": "Dancing Savage",
    "name": "Greater Mobility",
    "levels": "8",
    "abilityType": "Prestige class ability",
    "description": "Extraordinary. Move up to your speed as part of a full attack, instead of being limited to a five-foot step. Interleave movement and attacks in any order. Does not function while mounted or wearing heavy armour. Normally gained at level 8; Improved Mobility can award it earlier if you already possess that ability. No further replacement is specified if you already have Greater Mobility at level 8.\nSource: Across the Thunder River (1E, 2004), p. 145.",
    "requirements": "",
    "source": "ATR p. 144–145",
    "masterId": "classFeatures-273"
  },
  {
    "classKey": "dancingSavage",
    "className": "Dancing Savage",
    "name": "Dance of Death",
    "levels": "9",
    "abilityType": "Prestige class ability",
    "description": "Extraordinary. As a full attack, give up your regular attacks and make one melee attack at full BAB against each opponent within 10 feet. This action does not provoke attacks of opportunity. You also forfeit bonus or extra attacks from other feats, spells or abilities. The source uses a 10-foot area rather than Whirlwind Attack’s threatened area; it does not explain combining this with movement from Greater Mobility, so no repeated attacks on the same opponent or travelling sweep is assumed.\nSource: Across the Thunder River (1E, 2004), p. 145.",
    "requirements": "",
    "source": "ATR p. 144–145",
    "masterId": "classFeatures-274"
  },
  {
    "classKey": "drummerInTheDark",
    "className": "Drummer in the Dark",
    "name": "Carried with the Wind",
    "levels": "1",
    "abilityType": "Prestige class ability",
    "description": "Extraordinary. Gain Carried with the Wind at level 1, ignoring its prerequisites. It doubles base drumming range; multiple doublings add (two give ×3), and check-based extra range is added after multipliers. If you already have the feat, choose another Drum feat. The prerequisite waiver is explicit for Carried with the Wind; the source does not expressly extend it to the replacement choice. Use the existing feat entry for range details.\nSource: Across the Thunder River (1E, 2004), pp. 119, 121, 146.",
    "requirements": "",
    "source": "ATR p. 146–147",
    "masterId": "classFeatures-275"
  },
  {
    "classKey": "drummerInTheDark",
    "className": "Drummer in the Dark",
    "name": "Drum Bonus Feat",
    "levels": "2, 6, 10",
    "abilityType": "Prestige class ability",
    "description": "Choose one Drum bonus feat at Drummer levels 2, 6 and 10. Drum-category options in this book: Carried with the Wind, Drums of Fear, Drums of the Altar, Drums of the Dusk, Drums of the Fire, Drums of the Hunt, Drums of the Serpent, Drums of Valusia, Drums of War, Drums of Zogar Sag, Gather the Tribe. Drum Focus itself is General/Pict, not a Drum-category choice. No prerequisite waiver is printed for these selections.\nDrum feat framework (pp. 119–120): normally a full-round action, no other actions or movement, flat-footed, –5 Spot and Listen, and no taking 10. Drumming normally provokes attacks of opportunity. Drum Mastery and Drum Master progressively override these restrictions; they do not make all Drum feats free actions.\nSource: Across the Thunder River (1E, 2004), pp. 119–126, 146–147.",
    "requirements": "",
    "source": "ATR p. 146–147",
    "masterId": "classFeatures-276"
  },
  {
    "classKey": "drummerInTheDark",
    "className": "Drummer in the Dark",
    "name": "Drum Mastery",
    "levels": "3, 5, 7, 9",
    "abilityType": "Prestige class ability",
    "description": "Level 3: no longer flat-footed while using a Drum feat. Level 5: move at half speed while performing Drum feats, or at full speed with a –10 penalty. Level 7: remove the normal –5 Spot and Listen penalties while performing Drum feats. Level 9: take 10 on Perform (talking drum) checks for Drum feats even when circumstances normally prevent it. Earlier benefits remain as later tiers are gained.\nThe source does not name the roll penalised by the movement clause; applying –10 to the Perform (talking drum) check is a contextual interpretation. It does not remove the normal drumming attack-of-opportunity exposure before Drum Master at level 10.\nSource: Across the Thunder River (1E, 2004), pp. 119–120, 146–147.",
    "requirements": "",
    "source": "ATR p. 146–147",
    "masterId": "classFeatures-277"
  },
  {
    "classKey": "drummerInTheDark",
    "className": "Drummer in the Dark",
    "name": "Counter Drumming",
    "levels": "4",
    "abilityType": "Prestige class ability",
    "description": "Supernatural; gained at level 4 from the table. Each round of counter drumming, make a Perform (talking drum) check. A creature within drumming range, including you, affected by another drummer’s feat or a sound-dependent magical effect may use your Perform result instead of its rolled saving throw if your result is higher.\nA creature already under such an effect receives another save each round it hears the counter drumming, but must use your Perform result for that save. Effects allowing no saving throw cannot be countered. The source specifies no separate numeric radius, base check DC for range extension, duration limit or special activation action; use the general drumming framework without inventing those values.\nSource: Across the Thunder River (1E, 2004), pp. 146–147; drumming framework pp. 119–120.",
    "requirements": "",
    "source": "ATR p. 146–147",
    "masterId": "classFeatures-278"
  },
  {
    "classKey": "drummerInTheDark",
    "className": "Drummer in the Dark",
    "name": "Echoes in the Forests",
    "levels": "8",
    "abilityType": "Prestige class ability",
    "description": "Supernatural; gained at level 8. Opponents no longer receive the normal +20 Listen bonus to locate you while you drum. You may attempt Move Silently while drumming or performing a Drum feat. This removes the printed locating bonus and permits the check; it does not automatically make the drums inaudible or the check successful. The heading is singular “Echoes in the Forest”; the class table and this workbook use “Forests”.\nSource: Across the Thunder River (1E, 2004), p. 147.",
    "requirements": "",
    "source": "ATR p. 146–147",
    "masterId": "classFeatures-279"
  },
  {
    "classKey": "drummerInTheDark",
    "className": "Drummer in the Dark",
    "name": "Drum Master",
    "levels": "10",
    "abilityType": "Prestige class ability",
    "description": "At level 10, your drumming no longer provokes attacks of opportunity. While performing Drum feats, you may move at full speed, or double move with a –10 penalty. Retain the earlier Drum Mastery benefits.\nThe movement clause does not name the penalised roll; applying –10 to Perform (talking drum) is a contextual interpretation. The protection is for drumming, not a blanket exemption for every other action or movement through threatened squares.\nSource: Across the Thunder River (1E, 2004), p. 147.",
    "requirements": "",
    "source": "ATR p. 146–147",
    "masterId": "classFeatures-280"
  },
  {
    "classKey": "duellist",
    "className": "Duelist",
    "name": "One-on-One",
    "levels": "1, 5, 9",
    "abilityType": "Prestige class ability",
    "description": "With a one-handed weapon, gain +1 to hit and damage at Duelist level 1, +3 at level 5 and +5 at level 9 on standard attacks against a foe qualifying for One-on-One. These bonuses do not apply to attacks of opportunity; Opportunist has a separate benefit.\nInitially you and the target must be the only individuals creating threatened squares for each other. The benefit is lost if you threaten or are threatened by multiple foes, or the target threatens or is threatened by other allies. On All Sides (level 8) and Two-on-One (level 10) relax these restrictions. The source says “standard attacks”; it does not expressly define that phrase as only the standard attack action.\nSource: The Warrior’s Companion, pp. 61, 63.",
    "requirements": "",
    "source": "WC p. 61–63",
    "masterId": "classFeatures-281"
  },
  {
    "classKey": "duellist",
    "className": "Duelist",
    "name": "Bonus Feat",
    "levels": "2, 4, 6, 8, 10",
    "abilityType": "Prestige class ability",
    "description": "Choose one bonus feat at Duelist levels 2, 4, 6, 8 and 10. Meet all normal prerequisites. Eligible feats: Athletic, Blind-Fight, Carouser, Combat Expertise, Deadly, Dodge, Fleet-Footed, Improved Disarm, Improved Feint, Improved Initiative, Intricate Swordplay, Keen-Eyed Fighter, Lightning Reflexes, Mobility, Quick Draw, Reflexive Parry, Run, Signature Flourish, Steely Gaze, Striking Cobra, Two-Weapon Defence, Weapon Focus, Weapon Specialisation.\nSource: The Warrior’s Companion, pp. 61–62.",
    "requirements": "",
    "source": "WC p. 61–63",
    "masterId": "classFeatures-282"
  },
  {
    "classKey": "duellist",
    "className": "Duelist",
    "name": "Lunge",
    "levels": "2",
    "abilityType": "Prestige class ability",
    "description": "You may make a normal charge movement and attack with only 5 feet of movement. All other charge requirements, bonuses and drawbacks remain. This changes the minimum movement distance; it does not turn the charge into a free five-foot step.\nSource: The Warrior’s Companion, p. 62.",
    "requirements": "",
    "source": "WC p. 61–63",
    "masterId": "classFeatures-283"
  },
  {
    "classKey": "duellist",
    "className": "Duelist",
    "name": "Improved Critical",
    "levels": "3",
    "abilityType": "Prestige class ability",
    "description": "Gain Improved Critical for a one-handed or light weapon. If you already possess Improved Critical, gain Weapon Focus for the weapon to which it was assigned. If you already have both feats, choose a feat from the Duelist bonus-feat list instead and meet its normal prerequisites.\nThe feature does not expressly waive prerequisites for its named Improved Critical/Weapon Focus awards, and is not explicit about existing Improved Critical choices outside the permitted weapon categories.\nSource: The Warrior’s Companion, p. 62.",
    "requirements": "",
    "source": "WC p. 61–63",
    "masterId": "classFeatures-284"
  },
  {
    "classKey": "duellist",
    "className": "Duelist",
    "name": "Opportunist",
    "levels": "3, 7",
    "abilityType": "Prestige class ability",
    "description": "A successful attack of opportunity against a foe qualifying for One-on-One at the time of the attack deals +1d6 damage at Duelist level 3, increasing to +2d6 at level 7. The normal One-on-One attack/damage bonus does not apply to attacks of opportunity.\nSource: The Warrior’s Companion, p. 62.",
    "requirements": "",
    "source": "WC p. 61–63",
    "masterId": "classFeatures-285"
  },
  {
    "classKey": "duellist",
    "className": "Duelist",
    "name": "Misdirect Charge",
    "levels": "4",
    "abilityType": "Prestige class ability",
    "description": "When an enemy charges you and qualifies for One-on-One at the end of its movement, gain a Parry Defence bonus equal to that attacker’s Dexterity bonus and a Dodge Defence bonus equal to its Strength bonus. After the attacker finishes its attack, you may take a free five-foot step.\nThese benefits last only to the end of the current action. The attacker retains all normal charge bonuses and drawbacks.\nSource: The Warrior’s Companion, p. 62.",
    "requirements": "",
    "source": "WC p. 61–63",
    "masterId": "classFeatures-286"
  },
  {
    "classKey": "duellist",
    "className": "Duelist",
    "name": "Counterstroke",
    "levels": "5",
    "abilityType": "Prestige class ability",
    "description": "You may make an attack of opportunity against a foe qualifying for One-on-One when it attempts to use any of these feats against you: Cleave, Great Cleave, Greater Sunder, Improved Bull Rush, Improved Disarm, Improved Feint, Improved Grapple, Improved Sunder, Improved Trip or Power Attack.\nThis creates an attack-of-opportunity trigger. The paragraph does not waive normal attack-of-opportunity limits or explain how several listed feats used together combine their triggers.\nSource: The Warrior’s Companion, p. 62; level 5 from the table on p. 63.",
    "requirements": "",
    "source": "WC p. 61–63",
    "masterId": "classFeatures-287"
  },
  {
    "classKey": "duellist",
    "className": "Duelist",
    "name": "Off-Handed",
    "levels": "6",
    "abilityType": "Prestige class ability",
    "description": "You may fight with your off hand at only –2 to hit. This feature has no effect on fighting with two weapons.\nSource: The Warrior’s Companion, p. 62.",
    "requirements": "",
    "source": "WC p. 61–63",
    "masterId": "classFeatures-288"
  },
  {
    "classKey": "duellist",
    "className": "Duelist",
    "name": "Confidence",
    "levels": "7",
    "abilityType": "Prestige class ability",
    "description": "Automatically pass Will saves against effects or actions made by a target that qualifies for One-on-One. Also gain +5 on Sense Motive checks against feinting. The second benefit is stated separately without repeating the One-on-One target condition.\nSource: The Warrior’s Companion, p. 62.",
    "requirements": "",
    "source": "WC p. 61–63",
    "masterId": "classFeatures-289"
  },
  {
    "classKey": "duellist",
    "className": "Duelist",
    "name": "On All Sides",
    "levels": "8",
    "abilityType": "Prestige class ability",
    "description": "Ignore enemies’ threatened squares when determining a target for One-on-One and abilities linked to it. Select a single enemy at the beginning of each round. Allies’ threatened squares still count: you must remain the only one fighting that enemy, although other enemies can be fighting you.\nThis changes One-on-One eligibility; it does not remove enemy threats for other combat rules.\nSource: The Warrior’s Companion, pp. 62–63.",
    "requirements": "",
    "source": "WC p. 61–63",
    "masterId": "classFeatures-290"
  },
  {
    "classKey": "duellist",
    "className": "Duelist",
    "name": "Two-on-One",
    "levels": "10",
    "abilityType": "Prestige class ability",
    "description": "Ignore allies’ threatened squares as well when determining the target for One-on-One and all linked abilities. Together with On All Sides, this permits nominating any one enemy regardless of surrounding combatants. Still select only one target at the beginning of each round.\nSource: The Warrior’s Companion, p. 63.",
    "requirements": "",
    "source": "WC p. 61–63",
    "masterId": "classFeatures-291"
  },
  {
    "classKey": "forestRunner",
    "className": "Forest Runner",
    "name": "Woodland Stride",
    "levels": "1",
    "abilityType": "Prestige class ability",
    "description": "Extraordinary; gained at level 1. Move through natural undergrowth, including thorns, briars and overgrown areas, at normal speed without damage or other impairment from that undergrowth. Enchanted or magically manipulated growth intended to impede movement still affects you.\nSource: Across the Thunder River (1E, 2004), p. 147.",
    "requirements": "",
    "source": "ATR p. 147–148",
    "masterId": "classFeatures-292"
  },
  {
    "classKey": "forestRunner",
    "className": "Forest Runner",
    "name": "Fleet-Footed",
    "levels": "2, 7",
    "abilityType": "Prestige class ability",
    "description": "Gain Fleet-Footed at levels 2 and 7. These grants count toward the feat’s maximum of three selections, including the selection required for entry. If you already have all three, a further grant gives no additional benefit and no replacement is specified.\nUse Core 2E p. 126: each selection adds a stacking enhancement bonus of +10 feet to speed in light or no armour without a heavy load, or +5 feet in medium or heavy armour.\nSource: Across the Thunder River (1E, 2004), p. 147; Core 2E p. 126.",
    "requirements": "",
    "source": "ATR p. 147–148",
    "masterId": "classFeatures-293"
  },
  {
    "classKey": "forestRunner",
    "className": "Forest Runner",
    "name": "Eyes of the Cat",
    "levels": "3",
    "abilityType": "Prestige class ability",
    "description": "Extraordinary. At level 3, gain Eyes of the Cat without meeting its prerequisites, including the usual first-level-only restriction. Under Core 2E p. 125 this grants low-light vision: see twice as far as ordinary humans in poor illumination, retaining colour and detail. It does not grant vision in complete darkness.\nSource: Across the Thunder River (1E, 2004), p. 147; Core 2E p. 125.",
    "requirements": "",
    "source": "ATR p. 147–148",
    "masterId": "classFeatures-294"
  },
  {
    "classKey": "forestRunner",
    "className": "Forest Runner",
    "name": "Swift Tracker (full speed)",
    "levels": "4",
    "abilityType": "Prestige class ability",
    "description": "Extraordinary; gained at level 4. Track at normal speed without the usual –5 tracking penalty, or at up to twice normal speed with –10 instead of –20. Other tracking DCs and conditions still apply (Core 2E pp. 139–140). Swift Tracker does not explicitly grant the Track feat or waive its requirement for following tracks above DC 10. Level 10 improves this to tracking at up to run speed without a speed penalty.\nSource: Across the Thunder River (1E, 2004), pp. 147–148; Core 2E pp. 139–140.",
    "requirements": "",
    "source": "ATR p. 147–148",
    "masterId": "classFeatures-295"
  },
  {
    "classKey": "forestRunner",
    "className": "Forest Runner",
    "name": "Mobility",
    "levels": "5",
    "abilityType": "Prestige class ability",
    "description": "Extraordinary; gained at level 5. Gain +4 dodge bonus against attacks of opportunity caused by moving out of or within a threatened area. Does not function while mounted. If you already have Mobility, gain Improved Mobility instead, with its movement requirement and mounted restriction.\n2E terminology: apply this to Dodge Defence (Core p. 59); ATR calls it a dodge bonus to Defence Value. It does not improve Parry Defence.\nSource: Across the Thunder River (1E, 2004), p. 148; Core 2E p. 59.",
    "requirements": "",
    "source": "ATR p. 147–148",
    "masterId": "classFeatures-296"
  },
  {
    "classKey": "forestRunner",
    "className": "Forest Runner",
    "name": "Camouflage",
    "levels": "6",
    "abilityType": "Prestige class ability",
    "description": "Extraordinary; gained at level 6. Use Hide in any natural terrain even without cover or concealment. This removes the cover/concealment requirement, but does not by itself permit hiding while observed; Hide in Plain Sight at level 9 supplies that exception. Hide checks and other modifiers still apply.\nSource: Across the Thunder River (1E, 2004), p. 148; Core 2E pp. 106–107.",
    "requirements": "",
    "source": "ATR p. 147–148",
    "masterId": "classFeatures-297"
  },
  {
    "classKey": "forestRunner",
    "className": "Forest Runner",
    "name": "Melt Away",
    "levels": "7",
    "abilityType": "Prestige class ability",
    "description": "Extraordinary; gained at level 7. You may take 10 on Hide and Move Silently checks even when circumstances would normally prevent it. This replaces the die roll with 10; it does not guarantee success or remove the checks’ modifiers or requirements.\nSource: Across the Thunder River (1E, 2004), p. 148.",
    "requirements": "",
    "source": "ATR p. 147–148",
    "masterId": "classFeatures-298"
  },
  {
    "classKey": "forestRunner",
    "className": "Forest Runner",
    "name": "Improved Mobility",
    "levels": "8",
    "abilityType": "Prestige class ability",
    "description": "Extraordinary; gained at level 8, or earlier as Mobility’s replacement. If you move at least 10 feet during a combat round, none of your actions provoke attacks of opportunity that round. Does not function while mounted. The source does not explain resolving a provoking action before the required movement occurs.\nIf you already have Improved Mobility, gain Greater Mobility instead. Use Core 2E p. 44: move up to normal speed during a full attack, interleaving movement and attacks; unavailable while mounted or wearing heavy armour. No further substitute is specified if Greater Mobility is already possessed.\nSource: Across the Thunder River (1E, 2004), p. 148; Core 2E pp. 44, 59.",
    "requirements": "",
    "source": "ATR p. 147–148",
    "masterId": "classFeatures-299"
  },
  {
    "classKey": "forestRunner",
    "className": "Forest Runner",
    "name": "Hide in Plain Sight",
    "levels": "9",
    "abilityType": "Prestige class ability",
    "description": "Extraordinary; gained at level 9. Use Hide in any natural terrain even while observed. Together with Camouflage, this allows attempts without cover or concealment. You still make Hide checks with applicable modifiers; this is not automatic invisibility.\nSource: Across the Thunder River (1E, 2004), p. 148; Core 2E pp. 106–107.",
    "requirements": "",
    "source": "ATR p. 147–148",
    "masterId": "classFeatures-300"
  },
  {
    "classKey": "forestRunner",
    "className": "Forest Runner",
    "name": "Swift Tracker (run)",
    "levels": "10",
    "abilityType": "Prestige class ability",
    "description": "Extraordinary; gained at level 10. Follow tracks at up to your run speed without a tracking-speed penalty. This supersedes the earlier Swift Tracker speed limits and penalties, not terrain, trail, visibility or other tracking conditions. Normal running restrictions remain. The class does not explicitly grant Track; see Swift Tracker (full speed).\nSource: Across the Thunder River (1E, 2004), p. 148; Core 2E pp. 139–140.",
    "requirements": "",
    "source": "ATR p. 147–148",
    "masterId": "classFeatures-301"
  },
  {
    "classKey": "gunderlandMercenary",
    "className": "Gunderland Mercenary",
    "name": "Blood Money 1/day",
    "levels": "1",
    "abilityType": "Prestige class ability",
    "description": "At class level 1, Blood Money is available 1/day. Add +2 morale to one attack roll, damage roll, skill check or saving throw per use. Qualifying pay is at least 100 sp × total character level for a completion lump sum, or 3 sp × total character level per day. You must already have received the sum, have received the due share that day, be due to receive it within 30 days, or a combination. No action cost or before/after-roll declaration timing is specified. The daily totals replace earlier tiers; they are not added together.\nSource: Aquilonia – Flower of the West (1E), pp. 141–142.",
    "requirements": "",
    "source": "AFW p. 141– 143",
    "masterId": "classFeatures-302"
  },
  {
    "classKey": "gunderlandMercenary",
    "className": "Gunderland Mercenary",
    "name": "At Home in Armour",
    "levels": "2",
    "abilityType": "Prestige class ability",
    "description": "At level 2, reduce the armour check penalty of a suit you have owned for more than one month by one point in severity (for example, –5 becomes –4). The source says “reduces ... by –1”; this is interpreted as an improvement, consistent with the feature’s description. You may also sleep in that qualifying suit without becoming fatigued from wearing it. This does not waive fatigue from other causes, armour speed restrictions or shield penalties.\nSource: Aquilonia – Flower of the West (1E), p. 142.",
    "requirements": "",
    "source": "AFW p. 141– 143",
    "masterId": "classFeatures-303"
  },
  {
    "classKey": "gunderlandMercenary",
    "className": "Gunderland Mercenary",
    "name": "Patchwork Armour",
    "levels": "3, 6, 9",
    "abilityType": "Prestige class ability",
    "description": "For armour owned for more than one month, add +1 DR at level 3, +2 DR at level 6 and +3 DR at level 9. These are the current bonus tiers, not cumulative +1/+2/+3 grants.\nThe source caps “the maximum DR a suit of armour can gain with this ability” at your Gunderland Mercenary class level. It does not clearly distinguish total improved DR from additional DR. Its example gives a level-6 mercenary’s quilted jerkin DR 5, which does not settle that distinction. Retain the printed cap and resolve its application with the GM; do not reduce a suit’s existing DR.\nSource: Aquilonia – Flower of the West (1E), pp. 142–143.",
    "requirements": "",
    "source": "AFW p. 141– 143",
    "masterId": "classFeatures-304"
  },
  {
    "classKey": "gunderlandMercenary",
    "className": "Gunderland Mercenary",
    "name": "Cheap Shot",
    "levels": "4, 8",
    "abilityType": "Prestige class ability",
    "description": "Add +1d6 to the damage of a successful attack from level 4, increasing to +2d6 at level 8. Use once per day until level 10, then twice per day. The bonus damage also counts when determining armour damage. No flanking, flat-footed or sneak-attack requirement is printed.\nCore 2E p. 179: a weapon hit dealing at least 20 damage before armour reduces the struck armour’s DR by 1d4. Cheap Shot counts toward that threshold; it does not directly remove its bonus dice from armour DR. Core p. 180 says finesse attacks never damage armour; AFW does not expressly resolve an exception for Cheap Shot, so flag that interaction for the GM.\nSource: Aquilonia – Flower of the West (1E), pp. 142–143; Core 2E pp. 179–180.",
    "requirements": "",
    "source": "AFW p. 141– 143",
    "masterId": "classFeatures-305"
  },
  {
    "classKey": "gunderlandMercenary",
    "className": "Gunderland Mercenary",
    "name": "Blood Money 2/day",
    "levels": "5",
    "abilityType": "Prestige class ability",
    "description": "At class level 5, Blood Money is available 2/day. Add +2 morale to one attack roll, damage roll, skill check or saving throw per use. Qualifying pay is at least 100 sp × total character level for a completion lump sum, or 3 sp × total character level per day. You must already have received the sum, have received the due share that day, be due to receive it within 30 days, or a combination. No action cost or before/after-roll declaration timing is specified. The daily totals replace earlier tiers; they are not added together.\nSource: Aquilonia – Flower of the West (1E), pp. 141–142.",
    "requirements": "",
    "source": "AFW p. 141– 143",
    "masterId": "classFeatures-306"
  },
  {
    "classKey": "gunderlandMercenary",
    "className": "Gunderland Mercenary",
    "name": "Cat Nap",
    "levels": "7",
    "abilityType": "Prestige class ability",
    "description": "At level 7, gain the effects of Sleep Mastery without its prerequisites. Use Core 2E p. 137: six hours’ sleep gives full rest; once per week, skip a whole night without penalty if you sleep at least twelve hours the next night. Make Listen checks for unusual sounds as if awake and, on success, wake fully as a free action. Gain +2 on saves against spells, supernatural effects, drugs and poisons that cause sleep or prevent waking.\nIf you already possess Sleep Mastery, gain Alertness instead (+2 Listen and Spot under Core p. 122). No further substitute is specified if both are already possessed.\nSource: Aquilonia – Flower of the West (1E), p. 143; Core 2E pp. 122, 137.",
    "requirements": "",
    "source": "AFW p. 141– 143",
    "masterId": "classFeatures-307"
  },
  {
    "classKey": "gunderlandMercenary",
    "className": "Gunderland Mercenary",
    "name": "Blood Money 3/day",
    "levels": "10",
    "abilityType": "Prestige class ability",
    "description": "At class level 10, Blood Money is available 3/day. Add +2 morale to one attack roll, damage roll, skill check or saving throw per use. Qualifying pay is at least 100 sp × total character level for a completion lump sum, or 3 sp × total character level per day. You must already have received the sum, have received the due share that day, be due to receive it within 30 days, or a combination. No action cost or before/after-roll declaration timing is specified. The daily totals replace earlier tiers; they are not added together.\nSource: Aquilonia – Flower of the West (1E), pp. 141–142.",
    "requirements": "",
    "source": "AFW p. 141– 143",
    "masterId": "classFeatures-308"
  },
  {
    "classKey": "gunderlandMercenary",
    "className": "Gunderland Mercenary",
    "name": "Cheap Shot 2/day",
    "levels": "10",
    "abilityType": "Prestige class ability",
    "description": "At level 10, Cheap Shot is usable twice per day, still at +2d6 per successful attack; this replaces its one-use daily limit. Add +1d6 to the damage of a successful attack from level 4, increasing to +2d6 at level 8. Use once per day until level 10, then twice per day. The bonus damage also counts when determining armour damage. No flanking, flat-footed or sneak-attack requirement is printed.\nCore 2E p. 179: a weapon hit dealing at least 20 damage before armour reduces the struck armour’s DR by 1d4. Cheap Shot counts toward that threshold; it does not directly remove its bonus dice from armour DR. Core p. 180 says finesse attacks never damage armour; AFW does not expressly resolve an exception for Cheap Shot, so flag that interaction for the GM.\nSource: Aquilonia – Flower of the West (1E), pp. 142–143; Core 2E pp. 179–180.",
    "requirements": "",
    "source": "AFW p. 141– 143",
    "masterId": "classFeatures-309"
  },
  {
    "classKey": "gunderlandPikeman",
    "className": "Gunderland Pikeman",
    "name": "Gunderland Pike",
    "levels": "1",
    "abilityType": "Prestige class ability",
    "description": "At level 1, gain Exotic Weapon Proficiency (Gunderland Pike). Under Core 2E p. 125 this removes the –4 nonproficiency penalty for that specific exotic weapon. It does not supply a pike or grant all exotic-weapon proficiencies. Standard-pike proficiency remains a separate entry requirement. No replacement is specified if this feat is already possessed.\nSource: Aquilonia – Flower of the West (1E), p. 143; Core 2E p. 125.",
    "requirements": "",
    "source": "AFW p. 143– 144",
    "masterId": "classFeatures-310"
  },
  {
    "classKey": "gunderlandPikeman",
    "className": "Gunderland Pikeman",
    "name": "Pike Mastery",
    "levels": "1, 5, 10",
    "abilityType": "Prestige class ability",
    "description": "When wielding a pike, gain +1 to attack and damage at level 1, improving again at levels 5 and 10. The repeated +1 grants are read cumulatively as +1/+2/+3; the source’s table names each grant without printing totals. These bonuses stack with other applicable bonuses, including Weapon Focus and Weapon Specialisation. The feature says “a pike”, not only the exotic Gunderland pike.\nSource: Aquilonia – Flower of the West (1E), pp. 143–144.",
    "requirements": "",
    "source": "AFW p. 143– 144",
    "masterId": "classFeatures-311"
  },
  {
    "classKey": "gunderlandPikeman",
    "className": "Gunderland Pikeman",
    "name": "Close Combat Weapon",
    "levels": "2",
    "abilityType": "Prestige class ability",
    "description": "At level 2, on your own turn, drop your pike and draw a secondary weapon for adjacent foes as a free action. Picking the pike up again or sheathing the secondary weapon is normally a move action. If the ground allows, plant the secondary weapon and retrieve the pike together as one move action; the planted weapon may be used with this feature again.\nThe phrase “draw a secondary weapon to attack adjacent foes as a free action” is ambiguous about whether the attack itself is free. This entry treats the weapon switch as free and leaves any extra free attack ungranted pending GM resolution. No attacks-of-opportunity waiver is stated for retrieval or sheathing.\nSource: Aquilonia – Flower of the West (1E), p. 143.",
    "requirements": "",
    "source": "AFW p. 143– 144",
    "masterId": "classFeatures-312"
  },
  {
    "classKey": "gunderlandPikeman",
    "className": "Gunderland Pikeman",
    "name": "Pike Bash",
    "levels": "3",
    "abilityType": "Prestige class ability",
    "description": "At level 3, use the pike haft to attack a foe 10 feet away, but not an adjacent foe. Deal half the wielded pike’s base damage as bludgeoning rather than piercing. During a full attack you may use Pike Bash for as many attacks as you have; it grants no extra attacks.\nCore 2E p. 150 normally permits pike attacks only at 20 feet. This feature adds the specified 10-foot option, not a general 5–20-foot reach. The source does not specify a replacement damage die, Armour Piercing value or critical profile for the bash, or detail how to halve base damage; these remain GM questions.\nSource: Aquilonia – Flower of the West (1E), pp. 143–144; Core 2E p. 150.",
    "requirements": "",
    "source": "AFW p. 143– 144",
    "masterId": "classFeatures-313"
  },
  {
    "classKey": "gunderlandPikeman",
    "className": "Gunderland Pikeman",
    "name": "Bonus Feat",
    "levels": "3, 6, 9",
    "abilityType": "Prestige class ability",
    "description": "At levels 3, 6 and 9, choose one feat from the soldier bonus-feat list. Under the 2E baseline use the Core 2E Feats table (pp. 120–121), as already marked on the Feats sheet. You must meet all prerequisites, including ability scores, BAB and any required actual Soldier levels. Pikeman levels are not expressly treated as Soldier levels for qualification. This grant does not waive prerequisites or grant every feat marked General.\nSource: Aquilonia – Flower of the West (1E), p. 144; Core 2E pp. 120–121.",
    "requirements": "",
    "source": "AFW p. 143– 144",
    "masterId": "classFeatures-314"
  },
  {
    "classKey": "gunderlandPikeman",
    "className": "Gunderland Pikeman",
    "name": "Charge Barricade",
    "levels": "4",
    "abilityType": "Prestige class ability",
    "description": "At level 4, set your pike against an opponent charging you as a free action, even outside your turn. Resolve your attack before the charger’s attack. A hit deals double damage, or triple damage on a critical hit, as expressly printed.\nCharge Barricade is an attack of opportunity and follows those rules: it uses your available opportunity attacks, requires an eligible target within reach and uses your highest normal BAB. Normally only one is available per round; Combat Reflexes adds the Dexterity-bonus allowance and permits them while flat-footed (Core 2E pp. 123, 176–177). It does not grant unlimited free attacks or a strike across the initial charging distance. The source does not settle a second opportunity attack from the same charge’s movement or interaction with a separately readied attack.\nSource: Aquilonia – Flower of the West (1E), p. 144; Core 2E pp. 123, 176–177.",
    "requirements": "",
    "source": "AFW p. 143– 144",
    "masterId": "classFeatures-315"
  },
  {
    "classKey": "gunderlandPikeman",
    "className": "Gunderland Pikeman",
    "name": "Greater Gunderland Pike-and-Shield Fighting",
    "levels": "7",
    "abilityType": "Prestige class ability",
    "description": "At level 7, increase your shield bonuses by +1 while using a pike with the shield. Applied to Core 2E p. 127’s Gunderland Pike-and-Shield Fighting, a large shield therefore gives +4 to Parry Defence and +5 to Dodge Defence against ranged attacks (derived from the feat’s +3/+4). This does not extend the ranged-only Dodge shield bonus to melee attacks.\nSource: Aquilonia – Flower of the West (1E), p. 144; Core 2E p. 127.",
    "requirements": "",
    "source": "AFW p. 143– 144",
    "masterId": "classFeatures-316"
  },
  {
    "classKey": "gunderlandPikeman",
    "className": "Gunderland Pikeman",
    "name": "Supreme Bravery",
    "levels": "8",
    "abilityType": "Prestige class ability",
    "description": "At level 8, gain a +3 bravery bonus on Will saves against fear. Keep the source’s named bonus type; do not relabel it morale or apply it to every Will save. If you succumb to fear, reduce its severity by two categories.\nUsing Core 2E p. 225’s shaken → frightened → panicked ordering, the natural conversion is panicked → shaken, and frightened or shaken → no fear condition. This mapping is an interpretation of the two-category reduction; the source gives no explicit floor or procedure for unusual fear effects outside that sequence.\nSource: Aquilonia – Flower of the West (1E), p. 144; Core 2E p. 225.",
    "requirements": "",
    "source": "AFW p. 143– 144",
    "masterId": "classFeatures-317"
  },
  {
    "classKey": "houseAgent",
    "className": "House Agent",
    "name": "Bonus Feat",
    "levels": "1, 4, 7, 10",
    "abilityType": "Prestige class ability",
    "description": "At levels 1, 4, 7 and 10 choose ONE bonus feat from this list: Alertness, Blind-Fight, Carouser, Dabbler, Deceitful, Diligent, Eyes of the Cat, Fleet-Footed, Grateful Patron, Informants, Investigator, Knowledgeable, Negotiator, Nimble Fingers, Performer, Persuasive, Poison Use, Rapier Wit, Shrewd Appraiser, Silver Tongue, Skill Focus, Street-Smart and Venomous Tongue. No prerequisite waiver is printed, so use the normal requirements from the audited Feats sheet. The list’s Fleet-Footed is distinct from the entry prerequisite Light-Footed. The supplement’s starred feats are in Book II’s feat section beginning on p. 20; use the individual citations on the Feats sheet.\nSource: Messantia – City of Riches (1E), Book II, p. 7.",
    "requirements": "",
    "source": "MCR p. II: 7– 9",
    "masterId": "classFeatures-318"
  },
  {
    "classKey": "houseAgent",
    "className": "House Agent",
    "name": "House Agent Ability",
    "levels": "1, 3, 6, 9",
    "abilityType": "Prestige class ability",
    "description": "Choose ONE ability at levels 1, 3, 6 and 9: Blackmail, Contact, Friends in High Places, Streetwise, Secrets of the City or Word on the Street. The source says some options may be selected more than once but does not identify which options or specify repeated-selection benefits. Do not assume doubled bonuses, extra favours or duplicate contacts from that sentence without a GM ruling. Bonus feats, Shadowing and Alias are separate grants.\nSource: Messantia – City of Riches (1E), Book II, pp. 7–9.",
    "requirements": "",
    "source": "MCR p. II: 7– 9",
    "masterId": "classFeatures-319"
  },
  {
    "classKey": "houseAgent",
    "className": "House Agent",
    "name": "Blackmail",
    "levels": "1, 3, 6, 9",
    "abilityType": "Prestige class ability",
    "description": "Have compromising information on one important individual who actually has a secret to protect. The target may provide information, goods or services worth up to 300 sp per month to preserve silence; payment is not automatic. Demanding more prompts a DC 15 Will save for the target to determine whether they turn against the agent and seek to silence him by other means. The source does not explicitly say whether success or failure triggers retaliation. The GM resolves that outcome; no guaranteed income or forced compliance is added.\nSource: Messantia – City of Riches (1E), Book II, p. 8.",
    "requirements": "",
    "source": "MCR p. II: 7– 9",
    "masterId": "classFeatures-320"
  },
  {
    "classKey": "houseAgent",
    "className": "House Agent",
    "name": "Contact",
    "levels": "1, 3, 6, 9",
    "abilityType": "Prestige class ability",
    "description": "Define one close contact by a particular topic or region, such as a city district, merchant house or organisation. Consulting the contact grants +4 to Gather Information on relevant matters, along with secrets and recent gossip. Obscure or valuable information may cost 10–50 sp, depending on importance. The contact keeps the relationship secret except under torture. The bonus has no printed type and is not a blanket bonus for unrelated topics. Repeat selection is not defined.\nSource: Messantia – City of Riches (1E), Book II, p. 8.",
    "requirements": "",
    "source": "MCR p. II: 7– 9",
    "masterId": "classFeatures-321"
  },
  {
    "classKey": "houseAgent",
    "className": "House Agent",
    "name": "Friends in High Places",
    "levels": "1, 3, 6, 9",
    "abilityType": "Prestige class ability",
    "description": "Once per game session, request a favour from a prominent noble in Messantian society. Examples include food and lodging, sanctuary from the law, a loan of up to 50 sp × House Agent class level, an invitation, a meeting or passage on a ship. The exact favour is subject to GM discretion. A loan is not income; no repayment terms or extra uses for repeated selection are printed. No homebrew noble is automatically assigned.\nSource: Messantia – City of Riches (1E), Book II, p. 8.",
    "requirements": "",
    "source": "MCR p. II: 7– 9",
    "masterId": "classFeatures-322"
  },
  {
    "classKey": "houseAgent",
    "className": "House Agent",
    "name": "Streetwise",
    "levels": "1, 3, 6, 9",
    "abilityType": "Prestige class ability",
    "description": "Streetwise: you cannot become lost in Messantia and may always take 20 on Knowledge (local) checks to recall information about the city and its environs. If you possess Track, you may trail targets through the city’s streets and alleys. The source calls the feat “Tracking”; Core 2E p. 139 calls it Track and uses Survival checks. This ability does not grant that feat or automatic tracking success. City scope remains Messantia until adapted by the GM.\nSource: Messantia – City of Riches (1E), Book II, p. 8; Core 2E p. 139.",
    "requirements": "",
    "source": "MCR p. II: 7– 9",
    "masterId": "classFeatures-323"
  },
  {
    "classKey": "houseAgent",
    "className": "House Agent",
    "name": "Secrets of the City",
    "levels": "1, 3, 6, 9",
    "abilityType": "Prestige class ability",
    "description": "To recall or uncover strange, esoteric information about Messantia, make a check using Charisma modifier + House Agent class level. Under the normal d20 check convention, roll d20 + those modifiers; the source describes the modifiers but does not explicitly print the die.\nDC 12: mundane secrets, such as a rival villa’s floor plan. DC 16: obscure secrets, such as a hidden sewer route between districts. DC 20 or higher: rare, coveted secrets, such as a concealed palace entrance. The GM controls what information is available. The feature gives no time, retry or frequency rule and is not an automatic supply of secrets.\nSource: Messantia – City of Riches (1E), Book II, pp. 8–9.",
    "requirements": "",
    "source": "MCR p. II: 7– 9",
    "masterId": "classFeatures-324"
  },
  {
    "classKey": "houseAgent",
    "className": "House Agent",
    "name": "Word on the Street",
    "levels": "1, 3, 6, 9",
    "abilityType": "Prestige class ability",
    "description": "Gain a permanent +4 Gather Information modifier when seeking rumours and gossip in the streets. In addition, there is a 5% chance per House Agent class level that news of an event in Messantia’s alleys, taverns or rough streets is brought to you unsolicited. The messenger may ask 1d10 sp. This may happen even when you are not actively searching, at the GM’s discretion. The source gives no roll interval; do not assume a daily roll for every event.\nSource: Messantia – City of Riches (1E), Book II, p. 9.",
    "requirements": "",
    "source": "MCR p. II: 7– 9",
    "masterId": "classFeatures-325",
    "aliases": [
      "Word on the Stret"
    ]
  },
  {
    "classKey": "houseAgent",
    "className": "House Agent",
    "name": "Shadowing",
    "levels": "2, 5, 8",
    "abilityType": "Prestige class ability",
    "description": "When following a subject through a crowded street, busy party or other cluttered urban setting, gain +2 at level 2, +4 at level 5 and +6 at level 8 to Climb, Hide, Jump, Move Silently, Ride, Swim and tracking checks. These tiers replace one another.\nThe source says “Track checks”; under Core 2E p. 139, use Survival checks made to track. This does not grant the Track feat, replace its requirements or add a bonus to every Survival use. No bonus is printed for Spot, Search or Gather Information.\nSource: Messantia – City of Riches (1E), Book II, p. 9; Core 2E p. 139.",
    "requirements": "",
    "source": "MCR p. II: 7– 9",
    "masterId": "classFeatures-326"
  },
  {
    "classKey": "houseAgent",
    "className": "House Agent",
    "name": "Alias",
    "levels": "4, 7, 10",
    "abilityType": "Prestige class ability",
    "description": "Gain a distinct cultivated alias at levels 4, 7 and 10, with a background and profession. Spend one hour assuming its dress, mannerisms and speech. An observer recognises your true identity with Sense Motive against DC 25 + House Agent class level + your Disguise ranks. Use ranks, not the total Disguise modifier.\nAn alias functions like a disguise that almost always succeeds, but does not make you immune to suspicious conduct, arrest or investigation. No special props are mandatory, though appearance and actions should fit the identity. The GM may require supporting feats or skills. A foreign alias requires fluency in its country’s language; a trade requires at least 3 ranks in the relevant Craft or Profession. No published deity, nationality or language is assigned to a homebrew character.\nThe source gives no replacement schedule for a compromised alias or special limit on recognition attempts.\nSource: Messantia – City of Riches (1E), Book II, pp. 8–9.",
    "requirements": "",
    "source": "MCR p. II: 7– 9",
    "masterId": "classFeatures-327"
  },
  {
    "classKey": "huntMaster",
    "className": "Hunt Master",
    "name": "Wild Empathy",
    "levels": "1",
    "abilityType": "Prestige class ability",
    "description": "Extraordinary; gained at level 1. Improve an animal’s attitude using 1d20 + Hunt Master class level + Charisma bonus, with Diplomacy’s attitude rules (Core 2E p. 100), rather than a Diplomacy skill check. Domestic animals typically begin indifferent and wild animals unfriendly. You and the animal must be able to study each other, normally within 30 feet under normal visibility. This generally takes one minute, though circumstances may change the time.\nYou may also influence a magical beast with Intelligence 1 or 2 at –4. This changes attitude; it does not automatically tame the creature or compel obedience. No stacking with other classes’ Wild Empathy levels is specified.\nSource: Across the Thunder River (1E, 2004), p. 149; Core 2E p. 100.",
    "requirements": "",
    "source": "ATR p. 148–150",
    "masterId": "classFeatures-328"
  },
  {
    "classKey": "huntMaster",
    "className": "Hunt Master",
    "name": "Poison Use",
    "levels": "1",
    "abilityType": "Prestige class ability",
    "description": "At level 1, gain Poison Use without meeting its prerequisites. Use Core 2E p. 134: no usual 5% accidental self-poisoning risk when using poison, and no accidental poisoning when attacking with a poisoned weapon; +1 resistance bonus on Fortitude saves against poison; extract poison from a suitable source without a skill check. This does not locate sources or grant immunity to poison.\nSource: Across the Thunder River (1E, 2004), p. 149; Core 2E p. 134.",
    "requirements": "",
    "source": "ATR p. 148–150",
    "masterId": "classFeatures-329"
  },
  {
    "classKey": "huntMaster",
    "className": "Hunt Master",
    "name": "Woodland Stride",
    "levels": "2",
    "abilityType": "Prestige class ability",
    "description": "Extraordinary; gained at level 2. Move through natural undergrowth, including thorns, briars and overgrown areas, at normal speed without damage or other impairment from that undergrowth. Enchanted or magically manipulated growth intended to impede movement still affects you.\nSource: Across the Thunder River (1E, 2004), p. 149.",
    "requirements": "",
    "source": "ATR p. 148–150",
    "masterId": "classFeatures-330"
  },
  {
    "classKey": "huntMaster",
    "className": "Hunt Master",
    "name": "Swift Tracker (full speed)",
    "levels": "3",
    "abilityType": "Prestige class ability",
    "description": "Extraordinary. Track at normal speed without the usual –5 tracking penalty, or at up to twice normal speed with –10 instead of –20. Other tracking DCs and conditions still apply (Core 2E pp. 139–140).\nSource conflict: ATR p. 149’s progression table grants this at level 3, but the ability text says level 2. The workbook retains the table’s level 3 and flags the discrepancy for GM resolution. Level 10’s run-speed upgrade is consistent in both text and table.\nSource: Across the Thunder River (1E, 2004), p. 149; Core 2E pp. 139–140.",
    "requirements": "",
    "source": "ATR p. 148–150",
    "masterId": "classFeatures-331"
  },
  {
    "classKey": "huntMaster",
    "className": "Hunt Master",
    "name": "Camouflage",
    "levels": "5",
    "abilityType": "Prestige class ability",
    "description": "Extraordinary; gained at level 5. While wearing a Hunting Face, use Hide in any natural terrain without cover or concealment. This alone does not waive the restriction on hiding while observed. Hunting Face uses Craft (body paint), normally DC 15 (ATR p. 117). Preparing and applying body paint takes one hour, or half an hour at –10. Its normal effectiveness is at most 12 hours and less with vigorous exercise; the shorter duration is not quantified. This class ability permits Hide attempts against observers generally; the paint’s separate Hide bonus is restricted to animals.\nSource: Across the Thunder River (1E, 2004), pp. 117, 149–150; Core 2E pp. 106–107.",
    "requirements": "",
    "source": "ATR p. 148–150",
    "masterId": "classFeatures-332"
  },
  {
    "classKey": "huntMaster",
    "className": "Hunt Master",
    "name": "Improved Precise Shot",
    "levels": "6",
    "abilityType": "Prestige class ability",
    "description": "At level 6, gain Improved Precise Shot without meeting its prerequisites. Use Core 2E p. 129: ranged attacks ignore Defence bonuses from less than total cover and miss chances from less than total concealment. Total cover and total concealment still apply normally. When shooting or throwing at a grappling opponent, target the chosen participant rather than randomly choosing one; you must still hit with the attack.\nSource: Across the Thunder River (1E, 2004), p. 150; Core 2E p. 129.",
    "requirements": "",
    "source": "ATR p. 148–150",
    "masterId": "classFeatures-333"
  },
  {
    "classKey": "huntMaster",
    "className": "Hunt Master",
    "name": "Passing of the Panther",
    "levels": "7",
    "abilityType": "Prestige class ability",
    "description": "Extraordinary; gained at level 7 from the progression table. Move at up to full speed without the movement penalties on Hide and Move Silently. This does not waive cover/observation requirements or unrelated check modifiers, and grants no express exemption for running, charging or attacking.\nSource: Across the Thunder River (1E, 2004), pp. 149–150; Core 2E pp. 106–107.",
    "requirements": "",
    "source": "ATR p. 148–150",
    "masterId": "classFeatures-334"
  },
  {
    "classKey": "huntMaster",
    "className": "Hunt Master",
    "name": "Out of Thin Air",
    "levels": "8",
    "abilityType": "Prestige class ability",
    "description": "At level 8, gain Out of Thin Air without meeting its prerequisites. ATR p. 127 reduces the Hide penalty after sniping from –20 to –10. Under Core 2E pp. 106–107, first be successfully hidden at least 10 feet from the target, make one ranged attack, then immediately hide again as a move action. The feat changes the penalty, not these conditions or the action cost.\nSource: Across the Thunder River (1E, 2004), pp. 127, 150; Core 2E pp. 106–107.",
    "requirements": "",
    "source": "ATR p. 148–150",
    "masterId": "classFeatures-335"
  },
  {
    "classKey": "huntMaster",
    "className": "Hunt Master",
    "name": "Hide in Plain Sight",
    "levels": "9",
    "abilityType": "Prestige class ability",
    "description": "Extraordinary; gained at level 9. While wearing at least a masterwork Hunting Face (Craft (body paint) DC 20), use Hide in any natural terrain even while observed. With Camouflage this also permits attempts without cover or concealment. Make the usual Hide check; this is not automatic invisibility.\nDC 20 is expressly specified by this class feature, above the normal DC 15 Hunting Face. Apply the body-paint preparation and duration rules on ATR p. 117 (summarised under Camouflage); a hunting mask is not a substitute named by this ability.\nSource: Across the Thunder River (1E, 2004), pp. 117, 150; Core 2E pp. 106–107.",
    "requirements": "",
    "source": "ATR p. 148–150",
    "masterId": "classFeatures-336"
  },
  {
    "classKey": "huntMaster",
    "className": "Hunt Master",
    "name": "Swift Tracker (run)",
    "levels": "10",
    "abilityType": "Prestige class ability",
    "description": "Extraordinary; gained at level 10 in both text and table. Follow tracks at up to run speed without a tracking-speed penalty. Other tracking DCs, trail and visibility conditions, and normal running restrictions remain. This replaces the earlier Swift Tracker speed limits; the initial grant’s level-2/level-3 discrepancy does not affect this upgrade.\nSource: Across the Thunder River (1E, 2004), p. 149; Core 2E pp. 139–140.",
    "requirements": "",
    "source": "ATR p. 148–150",
    "masterId": "classFeatures-337"
  },
  {
    "classKey": "lordOfTheBlackRing",
    "className": "Lord of the Black Ring",
    "name": "\"+1 Power Point",
    "levels": "1, 4, 7, 10",
    "abilityType": "Prestige class ability",
    "description": "Increase Base Power Points by +1 at Lord of the Black Ring levels 1, 4, 7 and 10, for +4 total over ten levels. These are the class’s own Base PP increases. Scholar Levels does not also grant the Scholar class’s Base PP progression.\nSource: Secrets of Skelos (2E), pp. 162–163.",
    "requirements": "",
    "source": "SoS p. 161– 163",
    "masterId": "classFeatures-338"
  },
  {
    "classKey": "lordOfTheBlackRing",
    "className": "Lord of the Black Ring",
    "name": "Advanced Spell",
    "levels": "1, 2, 4, 5, 7, 8, 10",
    "abilityType": "Prestige class ability",
    "description": "Choose one advanced spell from a sorcery style you already know at each class level, except levels 3, 6 and 9, which use the separate two-spell-or-new-style choice below. The player may choose the spell.\nThe source permits an advanced spell in a newly gained style when both are gained on the same level. However, the class’s normal new-style choice at 3, 6 and 9 replaces BOTH advanced spells; it does not also grant an advanced spell. No exchange for skill points or a feat is specified in this prestige-class entry.\nSource: Secrets of Skelos (2E), pp. 162–163.",
    "requirements": "",
    "source": "SoS p. 161– 163",
    "masterId": "classFeatures-339"
  },
  {
    "classKey": "lordOfTheBlackRing",
    "className": "Lord of the Black Ring",
    "name": "Scholar Levels",
    "levels": "1",
    "abilityType": "Prestige class ability",
    "description": "Add levels in this prestige class to Scholar levels only for high-Intelligence bonus spells and effective level when casting spells. SoS p. 161 also allows a Temptress with the sorcery secret art to count her Temptress levels as Scholar levels.\nApply Core 2E p. 64 to the combined eligible level: one bonus advanced spell at level 3 and one more at each of 7, 11, 15 and 19, up to the Intelligence-bonus limit. This does not award the full Intelligence bonus anew at each prestige level.\nThis feature does not advance other Scholar features, including Knowledge Is Power, bonus feats, the Scholar’s Base PP increases or its maximum-PP multiplier. Use the prestige class’s own progression and explicit grants.\nSource: Secrets of Skelos (2E), pp. 161–162; Core 2E pp. 63–64.",
    "requirements": "",
    "source": "SoS p. 161– 163",
    "masterId": "classFeatures-340"
  },
  {
    "classKey": "lordOfTheBlackRing",
    "className": "Lord of the Black Ring",
    "name": "Demonologist",
    "levels": "1",
    "abilityType": "Prestige class ability",
    "description": "When casting summon demon or form demon, count twice your Lord of the Black Ring class level, instead of once, toward the maximum Hit Dice of the demon you may summon or bind. For that limit use Scholar level + 2 × Lord class level; do not add the ordinary Lord contribution again.\nExample: Scholar 9 / Lord 2 has effective casting level 11 under Scholar Levels, but counts as level 13 for this demon-HD limit. Demonologist does not double Magic Attack Bonus, Power Points or the level used for other spell effects.\nSource: Secrets of Skelos (2E), p. 162.",
    "requirements": "",
    "source": "SoS p. 161– 163",
    "masterId": "classFeatures-341"
  },
  {
    "classKey": "lordOfTheBlackRing",
    "className": "Lord of the Black Ring",
    "name": "Advanced Spell x2 or New Sorcery Style",
    "levels": "3, 6, 9",
    "abilityType": "Prestige class ability",
    "description": "At class levels 3, 6 and 9, choose TWO advanced spells instead of the usual one, or replace both with ONE new sorcery style and its basic spell. The two-spell choice improves styles already known. The new-style choice grants its basic spell, with no additional advanced spell from this class at that level.\nThe source’s general simultaneous style/advanced-spell permission still applies if a separate entitlement supplies an advanced spell; it does not make the two alternatives cumulative.\nSource: Secrets of Skelos (2E), pp. 162–163.",
    "requirements": "",
    "source": "SoS p. 161– 163",
    "masterId": "classFeatures-342"
  },
  {
    "classKey": "masterOfDeath",
    "className": "Master of Death",
    "name": "Undeath",
    "levels": "1",
    "abilityType": "Prestige class ability",
    "description": "At class level 1, become undead and gain the Sorcerous Mummy template. Standard template: undead (augmented humanoid); unchanged size, speed and Defence; do not recalculate existing BAB, saves or hit points. Current and future Hit Dice become d12 despite the class’s printed d6. Replace original DR with DR 2. Ability changes: Str +2, Dex –4, Cha –4; Int/Wis unchanged; no Constitution score. Corruption +2.\nNo aging, eating, drinking or sleeping; use Charisma for Constitution-based skills. Immune to poison, sleep, paralysis, disease, ability damage/drain, fatigue, critical hits, nonlethal damage and cold. Take DOUBLE damage from fire-based attacks. Gain darkvision 60 ft. and trigger Terror of the Unknown checks. No normal healing: use Heal short-term care or unholy revitalisation, with later class recovery features as granted.\nNatural-weapon damage uses the better of old damage or the size table: Tiny 1d4, Small 1d6, Medium 1d8, Large 2d6, Huge 2d8. Retain base special attacks. Dominate functions as domination through eye contact, with no PP cost; the template uses a magic attack roll to set special-attack save DCs unless stated otherwise. Gain +4 racial bonus to Hide, Listen, Move Silently, Search and Spot. The standard template grants no feats; the CLASS separately grants Improved Unarmed Strike.\nMummy of Ahriman is a distinct variant on p. 97, not an automatic extra benefit of this class. Its different DR, abilities, feats and healing require that variant’s creation route. Its interaction with the class’s later DR totals is not specified.\nSource: Secrets of Skelos (2E), pp. 96–97, 167–168.",
    "requirements": "",
    "source": "SoS p. 167– 168",
    "masterId": "classFeatures-343"
  },
  {
    "classKey": "masterOfDeath",
    "className": "Master of Death",
    "name": "Scholar Levels",
    "levels": "1",
    "abilityType": "Prestige class ability",
    "description": "Add Master of Death levels to Scholar levels for high-Intelligence bonus spells and effective level when casting spells. SoS p. 161 allows Temptresses with the sorcery secret art to count Temptress levels as Scholar levels.\nFor bonus spells use Core 2E p. 64: one at combined eligible level 3, then one at each of 7, 11, 15 and 19, capped by the Intelligence bonus. Do not award the full Intelligence bonus again at every prestige level. This feature does not advance other Scholar features such as Knowledge Is Power, bonus feats, Base PP increments or maximum-PP multipliers. Use this class’s own grants.\nThe table calls the level-1 feature Class Levels; the corresponding prose names it Scholar Levels.\nSource: Secrets of Skelos (2E), pp. 161, 167–168; Core 2E pp. 63–64.",
    "requirements": "",
    "source": "SoS p. 167– 168",
    "masterId": "classFeatures-344"
  },
  {
    "classKey": "masterOfDeath",
    "className": "Master of Death",
    "name": "\"+1 Power Point",
    "levels": "1, 3, 6, 9",
    "abilityType": "Prestige class ability",
    "description": "Increase Base Power Points by +1 at Master of Death levels 1, 3, 6 and 9, for +4 total over ten levels. Scholar Levels does not additionally grant the Scholar class’s Base PP progression.\nSource: Secrets of Skelos (2E), pp. 167–168.",
    "requirements": "",
    "source": "SoS p. 167– 168",
    "masterId": "classFeatures-345"
  },
  {
    "classKey": "masterOfDeath",
    "className": "Master of Death",
    "name": "Advanced Spell",
    "levels": "1–10 prose;\n2, 5, 8 conditional in table",
    "abilityType": "Prestige class ability",
    "description": "The prose grants one advanced spell at EVERY Master of Death level, chosen by the player from a known style. When gaining a new style at the same level, the spell may be chosen from that new style.\nSource conflict: the table instead makes Advanced Spell an alternative to New Sorcery Style at levels 2, 5 and 8. Levels 1, 3, 4, 6, 7, 9 and 10 are undisputed. A GM ruling must decide whether levels 2, 5 and 8 grant both (prose) or a choice (table); no resolution is assumed.\nSource: Secrets of Skelos (2E), pp. 167–168.",
    "requirements": "",
    "source": "SoS p. 167– 168",
    "masterId": "classFeatures-346"
  },
  {
    "classKey": "masterOfDeath",
    "className": "Master of Death",
    "name": "New Sorcery Style or Advanced Spell",
    "levels": "2, 5, 8",
    "abilityType": "Prestige class ability",
    "description": "New styles are available at Master of Death levels 2, 5 and 8, with the basic spell belonging to each chosen style.\nSource conflict: the table says New Sorcery Style OR Advanced Spell, while the prose gives these new-style grants alongside its advanced spell at every class level. Under the prose reading, that advanced spell may be from the new style. Retain both readings for a GM ruling.\nSource: Secrets of Skelos (2E), pp. 167–168.",
    "requirements": "",
    "source": "SoS p. 167– 168",
    "masterId": "classFeatures-347"
  },
  {
    "classKey": "masterOfDeath",
    "className": "Master of Death",
    "name": "Improved Undeath",
    "levels": "4",
    "abilityType": "Prestige class ability",
    "description": "At level 4 gain a further +2 Strength and +2 Charisma. DR becomes 4; this is the new total, not +4 added to existing DR. You may add your Charisma modifier to the DC of Terror of the Unknown checks you trigger.\nA successful unarmed attack against a LIVING victim restores hit points equal to damage inflicted. The text does not specify whether gains can exceed normal maximum hit points, become temporary hit points or persist for a particular duration; do not invent an unlimited reserve.\nThe ability increases are additional to the template. With the standard template, cumulative changes from the living base creature at this tier are Str +4, Dex –4 and Cha –2. The Ahriman variant’s existing DR 8 has no stated reconciliation with this DR 4 grant.\nSource: Secrets of Skelos (2E), pp. 97, 168.",
    "requirements": "",
    "source": "SoS p. 167– 168",
    "masterId": "classFeatures-348"
  },
  {
    "classKey": "masterOfDeath",
    "className": "Master of Death",
    "name": "Greater Undeath",
    "levels": "7",
    "abilityType": "Prestige class ability",
    "description": "At level 7 gain a further +2 Strength and +2 Charisma; DR becomes 6. Your body reconstructs itself at one hit point per MONTH. If reduced to 0 or fewer hit points and dismembered, reconstruction still occurs at this rate; you awaken at 0 hit points. Burning the body to ash or otherwise completely obliterating it can still destroy you at this tier.\nThese benefits build on Improved Undeath. With the standard template, cumulative ability changes are Str +6, Dex –4 and Cha +0. This slow reconstruction is distinct from the Ahriman variant’s Fast Healing 2.\nSource: Secrets of Skelos (2E), pp. 97, 168.",
    "requirements": "",
    "source": "SoS p. 167– 168",
    "masterId": "classFeatures-349"
  },
  {
    "classKey": "masterOfDeath",
    "className": "Master of Death",
    "name": "Perfected Undeath",
    "levels": "10",
    "abilityType": "Prestige class ability",
    "description": "At level 10 gain a further +2 Strength and +2 Charisma; DR becomes 8. Hit point recovery improves to one per WEEK. Even dismemberment, burning or grinding to dust no longer permanently destroys you: the body slowly reforms over centuries. The source gives no exact timetable for complete reformation.\nPermanent destruction requires mighty sorcery that removes the soul from the body, or the demon patron demanding the soul’s return. With the standard template, cumulative ability changes are Str +8, Dex –4 and Cha +2; retain earlier tier benefits except where this feature improves them.\nSource: Secrets of Skelos (2E), pp. 97, 168.",
    "requirements": "",
    "source": "SoS p. 167– 168",
    "masterId": "classFeatures-350"
  },
  {
    "classKey": "masterOfTheBlackCircle",
    "className": "Master of the Black Circle",
    "name": "\"+1 Power Point",
    "levels": "1, 2, 3, 4, 5",
    "abilityType": "Prestige class ability",
    "description": "Increase Base Power Points by +1 at EVERY Master of the Black Circle level, 1 through 5, for +5 total. Scholar Levels does not add the Scholar’s separate Base PP progression.\nSource: Secrets of Skelos (2E), p. 164.",
    "requirements": "",
    "source": "SoS p. 163– 164",
    "masterId": "classFeatures-351"
  },
  {
    "classKey": "masterOfTheBlackCircle",
    "className": "Master of the Black Circle",
    "name": "Advanced Spell",
    "levels": "1, 2, 3, 4, 5",
    "abilityType": "Prestige class ability",
    "description": "Choose ONE advanced spell at every Master of the Black Circle level, 1 through 5. Choose from a sorcery style already known, or from the new style gained at class level 2 or 4. The player may choose the spell.\nNew Sorcery Style at levels 2 and 4 is an additional grant, not a replacement for this advanced spell. The Lord of the Black Ring’s level-3/6/9 two-spell-or-style choice does not apply to this class. No exchange for skill points or a feat is specified here.\nSource: Secrets of Skelos (2E), p. 164.",
    "requirements": "",
    "source": "SoS p. 163– 164",
    "masterId": "classFeatures-352"
  },
  {
    "classKey": "masterOfTheBlackCircle",
    "className": "Master of the Black Circle",
    "name": "Summon Lords of the Black Circle",
    "levels": "1",
    "abilityType": "Prestige class ability",
    "description": "From class level 1, use your pomegranate altar of the Black Circle and current greater demonic pact with a demon lord to perform the summoning ritual. Only the Master may summon these four lords, and all four must be summoned simultaneously. They are bound to Earth as by form demon and lose their Manifest ability. You retain complete control while remaining in favour with your patron demon lord.\nThe lords depend on the altar’s crystal. Page 72 says breaking it reduces all four to –1 hit points wherever they are, with no healing or restoration possible; p. 99 describes them as destroyed on this plane. Page 99 only suggests that a surviving or new Master might summon them again. The precise aftermath and any repeat-summoning procedure need a ruling; no ritual duration or PP cost is stated here.\nThe class’s printed p. 162 creature cross-reference is incorrect: the lords appear on pp. 98–99.\nSource: Secrets of Skelos (2E), pp. 72, 98–99, 164.",
    "requirements": "",
    "source": "SoS p. 163– 164",
    "masterId": "classFeatures-353"
  },
  {
    "classKey": "masterOfTheBlackCircle",
    "className": "Master of the Black Circle",
    "name": "Scholar Levels",
    "levels": "1",
    "abilityType": "Prestige class ability",
    "description": "Add levels in this prestige class to Scholar levels only for high-Intelligence bonus spells and effective level when casting spells. SoS p. 161 also allows a Temptress with the sorcery secret art to count her Temptress levels as Scholar levels.\nApply Core 2E p. 64 to the combined eligible level: one bonus advanced spell at level 3 and one more at each of 7, 11, 15 and 19, up to the Intelligence-bonus limit. This does not award the full Intelligence bonus anew at each prestige level.\nThis feature does not advance other Scholar features, including Knowledge Is Power, bonus feats, the Scholar’s Base PP increases or its maximum-PP multiplier. Use the prestige class’s own progression and explicit grants.\nSource: Secrets of Skelos (2E), pp. 161, 164; Core 2E pp. 63–64.",
    "requirements": "",
    "source": "SoS p. 163– 164",
    "masterId": "classFeatures-354"
  },
  {
    "classKey": "masterOfTheBlackCircle",
    "className": "Master of the Black Circle",
    "name": "New Sorcery Style",
    "levels": "2, 4",
    "abilityType": "Prestige class ability",
    "description": "At Master of the Black Circle levels 2 and 4, choose a new sorcery style and gain its basic spell. These grants are additional to the one advanced spell gained at each class level; that advanced spell may be chosen from the newly gained style.\nSource: Secrets of Skelos (2E), p. 164.",
    "requirements": "",
    "source": "SoS p. 163– 164",
    "masterId": "classFeatures-355"
  },
  {
    "classKey": "masterOfTheBlackCircle",
    "className": "Master of the Black Circle",
    "name": "Master Mesmerist",
    "levels": "3",
    "abilityType": "Prestige class ability",
    "description": "From Master of the Black Circle level 3, add your CURRENT Master class level to magic attack rolls when casting Hypnotism spells: +3 at class level 3, +4 at 4 and +5 at 5. This is a Hypnotism-specific addition to the roll; it does not replace the table’s Magic Attack Bonus or apply to every spell.\nSource: Secrets of Skelos (2E), p. 164.",
    "requirements": "",
    "source": "SoS p. 163– 164",
    "masterId": "classFeatures-356"
  },
  {
    "classKey": "masterOfTheBlackCircle",
    "className": "Master of the Black Circle",
    "name": "Spellcraft",
    "levels": "5",
    "abilityType": "Prestige class ability",
    "description": "At Master of the Black Circle level 5, halve the experience-point cost of creating ANY magic item. The silver-piece cost is unchanged. This class ability does not waive crafting feats, required spells, caster level or other item-creation requirements, and it grants no reduction to crafting time or Power Point expenditure. It is a class feature named Spellcraft, not a new skill.\nSource: Secrets of Skelos (2E), p. 164.",
    "requirements": "",
    "source": "SoS p. 163– 164",
    "masterId": "classFeatures-357"
  },
  {
    "classKey": "merchantPrince",
    "className": "Merchant Prince",
    "name": "Property; Assistance I",
    "levels": "1",
    "abilityType": "Prestige class ability",
    "description": "Property: at level 1 receive a modest house in Messantia, initially worth no more than 3,000 sp if sold. Improvements use your own funds and change its value as the GM determines; this is not a recurring cash grant.\nAssistance I: ask a chosen contact for Information (+5 on one Gather Information check to obtain information from that contact) or Sanctuary (free food and lodging for one week per three Merchant Prince class levels, then pay for further services). The source gives no minimum or rounding rule for Sanctuary at class levels 1–2.\nThe Contact entry below contains upkeep and one-time-use limits applying to all Assistance tiers.\nSource: Messantia – City of Riches (1E), Book II, p. 4.",
    "requirements": "",
    "source": "MCR p. II: 2– 6",
    "masterId": "classFeatures-358",
    "aliases": [
      "Property"
    ]
  },
  {
    "classKey": "merchantPrince",
    "className": "Merchant Prince",
    "name": "Contacts",
    "levels": "1, 3, 5, 7, 9",
    "abilityType": "Prestige class ability",
    "description": "Choose one contact at class levels 1, 3, 5, 7 and 9. Options: Barony, Criminal, Foreign, Guardians, Guild, Naval, Patrol, Priesthood, Royalty or Rival House. A contact is an individual or group providing information, aid or resources according to its nature, especially through Assistance. The listed henchmen are typical classes and levels, not an immediate retinue.\nContact upkeep: each month pay gifts, goods or coins worth 5 × your level in sp to EACH contact. The text does not explicitly identify class or total character level here. Delinquency suspends benefits until payment. Absence on business permits up to four months of arrears if paid in full on returning; the text does not expressly waive the suspension during that absence.\nAssistance normally calls on a contact no more than once or twice per game session, subject to GM discretion. Each form of assistance is a one-time benefit from each contact; the example expressly forbids a second loan from the same contact. This is not a per-session refresh of previously used benefits. Assistance tiers are gained at levels 1, 5 and 10, as expressly listed despite the prose’s loose “every five levels” wording.\nSource: Messantia – City of Riches (1E), Book II, pp. 3–4.",
    "requirements": "",
    "source": "MCR p. II: 2– 6",
    "masterId": "classFeatures-359"
  },
  {
    "classKey": "merchantPrince",
    "className": "Merchant Prince",
    "name": "Barony",
    "levels": "1, 3, 5, 7, 9",
    "abilityType": "Prestige class ability",
    "description": "Ally with a baron of Argos who provides safe passage through the barony, shelter and refuge. Any henchmen supplied are likely level-1 Commoners or Soldiers. Henchman numbers and duration come from Assistance III, not from selecting this contact. Published title and territory are provenance; no homebrew baron is assigned.\nSource: Messantia – City of Riches (1E), Book II, p. 3.",
    "requirements": "",
    "source": "MCR p. II: 2– 6",
    "masterId": "classFeatures-360"
  },
  {
    "classKey": "merchantPrince",
    "className": "Merchant Prince",
    "name": "Criminal",
    "levels": "1, 3, 5, 7, 9",
    "abilityType": "Prestige class ability",
    "description": "Ally with a powerful criminal or underworld figure based in Messantia, possibly influential farther afield. Henchmen supplied are likely level-1 Thieves. Use the general Contact upkeep and Assistance rules; no automatic follower grant is printed.\nSource: Messantia – City of Riches (1E), Book II, p. 3.",
    "requirements": "",
    "source": "MCR p. II: 2– 6",
    "masterId": "classFeatures-361"
  },
  {
    "classKey": "merchantPrince",
    "className": "Merchant Prince",
    "name": "Foreign",
    "levels": "1, 3, 5, 7, 9",
    "abilityType": "Prestige class ability",
    "description": "Establish a business relationship with a foreign noble or merchant. The GM determines the ally’s homeland and nature. No specific henchman class or automatic additional language is granted by this option. Use Contact upkeep and Assistance rules; no homebrew nationality is assigned.\nSource: Messantia – City of Riches (1E), Book II, p. 3.",
    "requirements": "",
    "source": "MCR p. II: 2– 6",
    "masterId": "classFeatures-362"
  },
  {
    "classKey": "merchantPrince",
    "className": "Merchant Prince",
    "name": "Guardians",
    "levels": "1, 3, 5, 7, 9",
    "abilityType": "Prestige class ability",
    "description": "Ally with a Guardian captain whose resources include a keep, border entry point and garrison. Henchmen supplied are likely level-1 Soldiers or Borderers. These describe the contact’s resources, not ownership or command automatically transferred to you. Use Contact upkeep and Assistance rules.\nSource: Messantia – City of Riches (1E), Book II, pp. 3–4.",
    "requirements": "",
    "source": "MCR p. II: 2– 6",
    "masterId": "classFeatures-363",
    "aliases": [
      "Guardian"
    ]
  },
  {
    "classKey": "merchantPrince",
    "className": "Merchant Prince",
    "name": "Guild",
    "levels": "1, 3, 5, 7, 9",
    "abilityType": "Prestige class ability",
    "description": "Choose a guild as an ally to gain support beyond ordinary membership. Guild members can provide aid and henchmen are likely level-1 Commoners. Required membership alone does not grant this Contact choice or waive its upkeep. Use the general Assistance rules.\nSource: Messantia – City of Riches (1E), Book II, p. 4.",
    "requirements": "",
    "source": "MCR p. II: 2– 6",
    "masterId": "classFeatures-364"
  },
  {
    "classKey": "merchantPrince",
    "className": "Merchant Prince",
    "name": "Naval",
    "levels": "1, 3, 5, 7, 9",
    "abilityType": "Prestige class ability",
    "description": "Ally with a military or independent ship captain who can provide maritime safety and possibly a ship on loan. A pirate captain may be more useful against rivals than as a dependable business partner. Henchmen supplied are likely level-1 Commoners or Pirates. A ship loan is a possibility, not an automatic vessel grant; use Contact and Assistance rules.\nSource: Messantia – City of Riches (1E), Book II, p. 4.",
    "requirements": "",
    "source": "MCR p. II: 2– 6",
    "masterId": "classFeatures-365"
  },
  {
    "classKey": "merchantPrince",
    "className": "Merchant Prince",
    "name": "Patrol",
    "levels": "1, 3, 5, 7, 9",
    "abilityType": "Prestige class ability",
    "description": "Ally with the Patrol in a particular Messantian district, providing legal assistance and some lenience toward your servants and interests. Henchmen supplied are likely level-1 Soldiers. This is not immunity from law; use the general Contact and Assistance rules.\nSource: Messantia – City of Riches (1E), Book II, p. 4.",
    "requirements": "",
    "source": "MCR p. II: 2– 6",
    "masterId": "classFeatures-366"
  },
  {
    "classKey": "merchantPrince",
    "className": "Merchant Prince",
    "name": "Priesthood",
    "levels": "1, 3, 5, 7, 9",
    "abilityType": "Prestige class ability",
    "description": "An allied priesthood provides public influence: gain +1 on actions in social debates that do not rely on underhanded tactics such as blackmail, bribery or assault. Henchmen supplied are likely level-1 Scholars or Commoners. This is a debate-specific bonus, not a general +1 to all social checks.\nThe published contact is tied to a named setting priesthood; retain its mechanics here with any homebrew religious organisation left for the GM to assign. Use Contact upkeep and Assistance rules.\nSource: Messantia – City of Riches (1E), Book II, p. 4.",
    "requirements": "",
    "source": "MCR p. II: 2– 6",
    "masterId": "classFeatures-367"
  },
  {
    "classKey": "merchantPrince",
    "className": "Merchant Prince",
    "name": "Royalty",
    "levels": "1, 3, 5, 7, 9",
    "abilityType": "Prestige class ability",
    "description": "Choose a specific ally at the royal court. The king may be that ally only with GM approval and a campaign justification. The option specifies no automatic rank, royal office or typical henchman class. Use Contact upkeep and Assistance rules.\nSource: Messantia – City of Riches (1E), Book II, p. 4.",
    "requirements": "",
    "source": "MCR p. II: 2– 6",
    "masterId": "classFeatures-368"
  },
  {
    "classKey": "merchantPrince",
    "className": "Merchant Prince",
    "name": "Rival House",
    "levels": "1, 3, 5, 7, 9",
    "abilityType": "Prestige class ability",
    "description": "Ally with a rival Merchant House. It must not be an enemy of your own House unless the GM approves a strong story justification. Henchmen supplied are likely level-1 Commoners. This is Rival House, distinct from the Royalty contact. Use Contact upkeep and Assistance rules.\nSource: Messantia – City of Riches (1E), Book II, p. 4.",
    "requirements": "",
    "source": "MCR p. II: 2– 6",
    "masterId": "classFeatures-369",
    "aliases": [
      "Royal House"
    ]
  },
  {
    "classKey": "merchantPrince",
    "className": "Merchant Prince",
    "name": "Bonus Social Feat",
    "levels": "2, 4, 6, 8, 10",
    "abilityType": "Prestige class ability",
    "description": "At levels 2, 4, 6, 8 and 10 choose one bonus feat: Alertness, Carouser, Deceitful, Diligent, Grateful Patron, Informants, Investigator, Knowledgeable, Leadership, Negotiator, Performer, Persuasive, Rapier Wit, Shrewd Appraiser, Silver Tongue, Skill Focus, Slave Owner, Social Grace, Strong Social Standing or Venomous Tongue. No prerequisite waiver is printed. Use the normal requirements and individual source references on the audited Feats sheet.\nSource: Messantia – City of Riches (1E), Book II, p. 5.",
    "requirements": "",
    "source": "MCR p. II: 2– 6",
    "masterId": "classFeatures-370"
  },
  {
    "classKey": "merchantPrince",
    "className": "Merchant Prince",
    "name": "Hard Bargain",
    "levels": "2, 5, 8; 10 table only",
    "abilityType": "Prestige class ability",
    "description": "Gain a permanent +1 increment at levels 2, 5 and 8 to Appraise, Bluff, Diplomacy and Sense Motive checks: current totals +1/+2/+3. The bonus also applies to Wits, Grace and Social Standing in Book II’s debate rules beginning on p. 14. The skill benefit is not restricted to checks expressly labelled bargaining.\nSource conflict: the p. 3 progression table also grants Hard Bargain +4 at level 10, but the p. 5 description lists only levels 2, 5 and 8. Keep the level-10 table grant visible and seek a GM ruling; do not present it as confirmed by both sources.\nSource: Messantia – City of Riches (1E), Book II, pp. 3, 5, 14.",
    "requirements": "",
    "source": "MCR p. II: 2– 6",
    "masterId": "classFeatures-371"
  },
  {
    "classKey": "merchantPrince",
    "className": "Merchant Prince",
    "name": "Communicator",
    "levels": "3, 5, 7, 9",
    "abilityType": "Prestige class ability",
    "description": "At levels 3, 5, 7 and 9 choose one bonus language, for four choices over this class. The source allows any language. Choose from the languages available in the homebrew campaign; no published regional language is assigned automatically.\nSource: Messantia – City of Riches (1E), Book II, p. 5.",
    "requirements": "",
    "source": "MCR p. II: 2– 6",
    "masterId": "classFeatures-372"
  },
  {
    "classKey": "merchantPrince",
    "className": "Merchant Prince",
    "name": "Investment",
    "levels": "3, 6, 9",
    "abilityType": "Prestige class ability",
    "description": "At levels 3, 6 and 9 gain an opportunity to invest your own money in a patron-House venture; the GM decides the venture and investment amount. At each level advancement you may add funds and resolve returns. Earnings may be withdrawn or left invested, but the original investment cannot be withdrawn through this feature. If an investment fails and its money is lost, it is gone; the source does not separately define total failure. Other investments may arise in play.\nRisk check: roll d20 against the venture’s Risk Level. Higher gives 1d4 × 5% profit; lower gives 1d4 × 5% loss. Natural 20 doubles profits; natural 1 doubles losses. A successful DC 20 Profession (merchant) check adds +4 to one investment’s Risk check.\nRisk Levels: Local Business 11; Overland Trade 10, with a 20% chance the caravan is away and the check is skipped until the next opportunity; Overseas Trade 1d10+5, rerolled each check; Agriculture 8 in spring/summer or 14 in autumn/winter; Military 11. Foreign modifies any category: –2 to the Risk check and increases both profits and losses by 5%.\nSource gaps: equality with Risk Level is unstated. “Each level of advancement” does not explicitly distinguish class from total character level. The percentage base, whether foreign +5% means percentage points, and its order relative to natural-roll doubling are not defined. The prose alternates “may” and “must” for return checks. These need GM rulings.\nSource: Messantia – City of Riches (1E), Book II, pp. 5–6.",
    "requirements": "",
    "source": "MCR p. II: 2– 6",
    "masterId": "classFeatures-373"
  },
  {
    "classKey": "merchantPrince",
    "className": "Merchant Prince",
    "name": "Assistance II",
    "levels": "5",
    "abilityType": "Prestige class ability",
    "description": "At level 5, Assistance II opens Aid or Resources from a chosen contact. Aid gives +10 on a single Bluff, Diplomacy, Sense Motive, Craft, Knowledge or Disguise check through help or resources. Resources supplies mundane equipment worth 10 × TOTAL character level in sp at no cost.\nUse the general Contact entry for upkeep, availability and one-time benefits. These limits do not turn the resource amount into a recurring allowance.\nSource: Messantia – City of Riches (1E), Book II, p. 4.",
    "requirements": "",
    "source": "MCR p. II: 2– 6",
    "masterId": "classFeatures-374"
  },
  {
    "classKey": "merchantPrince",
    "className": "Merchant Prince",
    "name": "Entrepreneur",
    "levels": "7",
    "abilityType": "Prestige class ability",
    "description": "At level 7, propose a venture to one of your designated contacts for backing worth no more than 1,000 sp × TOTAL character level. Make a base DC 20 Diplomacy check. Failure to deliver a promised return creates a debt: all contact benefits are suspended and no new contacts can be gained until repayment. The text does not clearly state whether “all” means that ally’s benefits or every contact’s benefits. Evading the debt may prompt legal pursuit or bounty hunters.\nPrinted modifier table (signs preserved): –1 for each 10% profit promised to the contact; –10 if the contact gets all profits and reasonably expects them; +1 per 10% of cost above your share funded by the contact, or –1 per 10% below; +5 if the contact funds everything; +5 serious/criminal risk; +2 moderate risk; –4 potential return at least 200% of the contact’s investment; –2 resources instead of cash; +2 manpower; –2 if you absorb subsequent overhead.\nSource conflict: prose calls these roll modifiers, while the example reverses several table signs and then changes the DC. Whether to modify roll or DC, how overlapping profit/funding rows combine, and the percentage-share calculation need a GM ruling. The example also uses a level-5 Merchant Prince before Entrepreneur’s level-7 grant and invokes an Assistance III loan before its level-10 grant, with a loan amount based on total rather than class level. Do not use that example to override the stated grant levels or loan formula.\nSource: Messantia – City of Riches (1E), Book II, p. 6.",
    "requirements": "",
    "source": "MCR p. II: 2– 6",
    "masterId": "classFeatures-375"
  },
  {
    "classKey": "merchantPrince",
    "className": "Merchant Prince",
    "name": "Assistance III",
    "levels": "10",
    "abilityType": "Prestige class ability",
    "description": "At level 10, Assistance III opens Loan or Manpower from a contact. Loan: 100 gold lunas × Merchant Prince CLASS level. Repay it before asking that contact for further assistance. If unpaid for more than six months, lose the contact, who may seek recovery. Repayment may restore the relationship at GM discretion; it does not expressly renew the one-time loan.\nManpower: henchmen equal to Merchant Prince class level, for one week per five Merchant Prince levels. At level 10 this is ten henchmen for two weeks. Their classes suit the contact; the contact options give likely level-1 examples. This does not grant permanent followers.\nUse the general Contact entry for upkeep, availability and one-time benefits.\nSource: Messantia – City of Riches (1E), Book II, pp. 4–5.",
    "requirements": "",
    "source": "MCR p. II: 2– 6",
    "masterId": "classFeatures-376"
  },
  {
    "classKey": "paramountChiefChiefOfChiefs",
    "className": "Paramount Chief (Chief of Chiefs)",
    "name": "Blood Feud",
    "levels": "1",
    "abilityType": "Prestige class ability",
    "description": "Gained at level 1. Declare one Blood Feud against a faction, stating a reason and the conditions for ending it. All members of your tribe gain +1 morale to attacks, damage and checks against that faction until the conditions are met. Only one Blood Feud may be active at a time.\nIf those conditions are met and the feud succeeds, gain Reputation equal to 3 + your Paramount Chief level (the source says “chieftain level”). If you end it prematurely, tribal members instead suffer –1 morale to attacks, damage and checks against that faction for one month, and you lose 1 Reputation per month the feud lasted. Partial months are not defined.\nThe source specifies no declaration action, range or communication procedure and does not define the scope of “checks” or expressly add saving throws. These remain GM questions. War of Nations extends this feature to a horde with doubled benefits and penalties.\nSource: Across the Thunder River (1E, 2004), p. 151.",
    "requirements": "",
    "source": "ATR p. 150–151",
    "masterId": "classFeatures-377"
  },
  {
    "classKey": "paramountChiefChiefOfChiefs",
    "className": "Paramount Chief (Chief of Chiefs)",
    "name": "Natural Leader",
    "levels": "1",
    "abilityType": "Prestige class ability",
    "description": "Gained at level 1. Add Paramount Chief class level to your Leadership score in addition to character level. With Core 2E, the score is character level + Charisma modifier + Paramount Chief level + applicable Leadership modifiers. The extra class levels affect the score, not your actual character level.\nThe grant is not restricted to cohorts or followers, so apply it to both scores, then their separate modifiers. Reputation’s skill-check modifier still applies only to the cohort score. A cohort must remain at least two levels below your actual character level. Use the existing Leadership feat and Feat Tables for follower numbers and modifiers; no extra cohort or automatic supreme-ruler status is granted.\nSource: Across the Thunder River (1E, 2004), p. 151; Core 2E pp. 131–132.",
    "requirements": "",
    "source": "ATR p. 150–151",
    "masterId": "classFeatures-378"
  },
  {
    "classKey": "paramountChiefChiefOfChiefs",
    "className": "Paramount Chief (Chief of Chiefs)",
    "name": "Culling the Weak",
    "levels": "2",
    "abilityType": "Prestige class ability",
    "description": "At level 2, gain Culling the Weak without its Sense Motive 7-rank prerequisite. A successful Sense Motive check against DC 15 identifies the weakest member of a group. Gain +1 insight on skill checks, saving throws and attack rolls against that person; this feat does not add damage.\n“Weakest” is deliberately decided by the GM for the situation, such as low Hit Dice, social vulnerability or a poor Will save. No action cost or benefit duration is specified. Use the existing ATR feat entry; the class does not grant the separate Sense Weakness feat.\nSource: Across the Thunder River (1E, 2004), pp. 121, 151.",
    "requirements": "",
    "source": "ATR p. 150–151",
    "masterId": "classFeatures-379"
  },
  {
    "classKey": "paramountChiefChiefOfChiefs",
    "className": "Paramount Chief (Chief of Chiefs)",
    "name": "Negotiator",
    "levels": "3",
    "abilityType": "Prestige class ability",
    "description": "At level 3, gain Negotiator. Under Core 2E p. 133, gain +2 on all Diplomacy and Sense Motive checks. The feat has no prerequisites. The class specifies no replacement or additional benefit if you already possess it.\nSource: Across the Thunder River (1E, 2004), p. 151; Core 2E p. 133.",
    "requirements": "",
    "source": "ATR p. 150–151",
    "masterId": "classFeatures-380"
  },
  {
    "classKey": "paramountChiefChiefOfChiefs",
    "className": "Paramount Chief (Chief of Chiefs)",
    "name": "Horde",
    "levels": "4",
    "abilityType": "Prestige class ability",
    "description": "At level 4, gain Horde without meeting its prerequisites, including the normal Charisma 13 and barbarian/nomad level-12 requirements. Leadership is already required for class entry. Use Core 2E p. 128.\nEach month, publicise your cause to tribes through messengers, spending one week of your time and 100 gold lunas. Gain additional barbarian or nomad followers each month equal in number to those granted by Leadership alone. These recruits are less loyal than personal followers. Feed them, provide plunder and remain successful in battles and raids or they disperse.\nEach month there is a 20% chance of a rival, 1d3 levels below you, challenging your leadership, usually in a duel. Losing leaves you with your original followers while the horde’s majority follows the rival. After losing a horde to inactivity or challenge, wait at least three months before calling another. The source does not specify the level distribution of new recruits or waive these upkeep and challenge rules for this class.\nSource: Across the Thunder River (1E, 2004), p. 151; Core 2E p. 128.",
    "requirements": "",
    "source": "ATR p. 150–151",
    "masterId": "classFeatures-381"
  },
  {
    "classKey": "paramountChiefChiefOfChiefs",
    "className": "Paramount Chief (Chief of Chiefs)",
    "name": "War of Nations",
    "levels": "5",
    "abilityType": "Prestige class ability",
    "description": "Gained at level 5. Apply Blood Feud to any horde you have assembled, doubling its benefits and penalties. This gives +2 morale to attacks, damage and checks against the declared faction, and a –2 morale penalty on those rolls if the feud ends prematurely. Retain Blood Feud’s stated reason, end conditions and one-feud-at-a-time limit; the extension prints no exceptions to them.\nThe source broadly says benefits and penalties are doubled but does not separately spell out Reputation gain/loss or the one-month penalty duration. Whether those are also doubled needs GM resolution; no final values are assumed here. This feature does not itself assemble a horde or waive Horde’s recruitment, upkeep and leadership challenges.\nSource: Across the Thunder River (1E, 2004), p. 151.",
    "requirements": "",
    "source": "ATR p. 150–151",
    "masterId": "classFeatures-382"
  },
  {
    "classKey": "pitFighter",
    "className": "Pit Fighter",
    "name": "Combat Mastery I",
    "levels": "1",
    "abilityType": "Prestige class ability",
    "description": "First selection at level 1. Choose one Combat Mastery technique at each of Pit Fighter levels 1, 4, 7 and 10 (four selections total): Arterial Strike, Bonebreaker, Critical Mastery, Fast Healer, Prolonging Wound or Weapon Mastery. These are choices, not six automatic grants. Repeat a technique only where its description provides cumulative benefits; Arterial Strike, Bonebreaker and Fast Healer do so.\nSource: The Warrior’s Companion, pp. 65–67.",
    "requirements": "",
    "source": "WC p. 65–67",
    "masterId": "classFeatures-383"
  },
  {
    "classKey": "pitFighter",
    "className": "Pit Fighter",
    "name": "Arterial Strike",
    "levels": "1, 4, 7, 10",
    "abilityType": "Prestige class ability",
    "description": "Combat Mastery choice. At the beginning of the round, pass a Heal check: DC 15 against a human, DC 20 against an animal; demons and undead are immune. Convert one slashing or piercing attack this round into an arterial strike: –4 to hit, +1d6 damage. Each further selection reduces the penalty by 1 and adds another +1d6: second –3/+2d6, third –2/+3d6, fourth –1/+4d6. No ongoing bleeding damage is specified. The source gives no check DC for other creature types.\nSource: The Warrior’s Companion, p. 65.",
    "requirements": "",
    "source": "WC p. 65–67",
    "masterId": "classFeatures-384",
    "aliases": [
      "Arterial Stike"
    ]
  },
  {
    "classKey": "pitFighter",
    "className": "Pit Fighter",
    "name": "Bonebreaker",
    "levels": "1, 4, 7, 10",
    "abilityType": "Prestige class ability",
    "description": "Combat Mastery choice. At the beginning of the round, pass a Heal check: DC 18 against a human, DC 22 against an animal; demons are immune. Convert one bludgeoning attack this round into a bonebreaker: –4 to hit and 1 point of Strength or Dexterity damage (your choice). Each further selection reduces the attack penalty by 1 and adds 2 ability damage: second –3/3 points, third –2/5 points, fourth –1/7 points. The source gives no check DC for other creature types; it does not expressly extend Arterial Strike’s undead exclusion to this technique.\nSource: The Warrior’s Companion, p. 65.",
    "requirements": "",
    "source": "WC p. 65–67",
    "masterId": "classFeatures-385"
  },
  {
    "classKey": "pitFighter",
    "className": "Pit Fighter",
    "name": "Critical Mastery",
    "levels": "1, 4, 7, 10",
    "abilityType": "Prestige class ability",
    "description": "Combat Mastery choice. Add your Pit Fighter class level to rolls made to confirm a critical threat. This improves confirmation, not threat range or the initial attack roll. No cumulative repeat benefit is listed.\nSource: The Warrior’s Companion, p. 65.",
    "requirements": "",
    "source": "WC p. 65–67",
    "masterId": "classFeatures-386"
  },
  {
    "classKey": "pitFighter",
    "className": "Pit Fighter",
    "name": "Fast Healer",
    "levels": "1, 4, 7, 10",
    "abilityType": "Prestige class ability",
    "description": "Combat Mastery choice. Naturally heal 2 additional hit points per day of rest for each time this technique is chosen. The benefits accumulate: +2/+4/+6/+8 hit points with one/two/three/four selections.\nSource: The Warrior’s Companion, pp. 65–66.",
    "requirements": "",
    "source": "WC p. 65–67",
    "masterId": "classFeatures-387"
  },
  {
    "classKey": "pitFighter",
    "className": "Pit Fighter",
    "name": "Prolonging Wound",
    "levels": "1, 4, 7, 10",
    "abilityType": "Prestige class ability",
    "description": "Combat Mastery choice. Reduce the damage of your attacks by up to your base attack bonus, and add half the amount reduced to your Initiative for the following combat round. No cumulative repeat benefit is listed. The source does not explain how reductions from several attacks combine or state a minimum resulting damage. It does not expressly convert damage to nonlethal.\nSource: The Warrior’s Companion, p. 66.",
    "requirements": "",
    "source": "WC p. 65–67",
    "masterId": "classFeatures-388"
  },
  {
    "classKey": "pitFighter",
    "className": "Pit Fighter",
    "name": "Weapon Mastery",
    "levels": "1, 4, 7, 10",
    "abilityType": "Prestige class ability",
    "description": "Combat Mastery choice. You no longer suffer a penalty for not being proficient with a weapon. The text removes the penalty; it does not explicitly grant proficiency for other purposes, such as qualifying for feats. No cumulative repeat benefit is listed.\nSource: The Warrior’s Companion, p. 66.",
    "requirements": "",
    "source": "WC p. 65–67",
    "masterId": "classFeatures-389"
  },
  {
    "classKey": "pitFighter",
    "className": "Pit Fighter",
    "name": "Fighting Style",
    "levels": "1, 5, 9",
    "abilityType": "Prestige class ability",
    "description": "Choose one fighting style at Pit Fighter levels 1, 5 and 9 (three selections total). Choices: Beast Battler, Mankiller, Spiker, Subduing, or the Improved version of one of those styles. You must already have the normal version before selecting its Improved version; consequently, an Improved choice is first available at level 5 through this progression. Each selection grants only the chosen style.\nSource: The Warrior’s Companion, pp. 66–67.",
    "requirements": "",
    "source": "WC p. 65–67",
    "masterId": "classFeatures-390"
  },
  {
    "classKey": "pitFighter",
    "className": "Pit Fighter",
    "name": "Beast Battler",
    "levels": "1, 5, 9",
    "abilityType": "Prestige class ability",
    "description": "Fighting Style choice. Gain +1 to hit and +1 damage on melee attacks against creatures of the animal type.\nSource: The Warrior’s Companion, p. 66.",
    "requirements": "",
    "source": "WC p. 65–67",
    "masterId": "classFeatures-391"
  },
  {
    "classKey": "pitFighter",
    "className": "Pit Fighter",
    "name": "Improved Beast Battler",
    "levels": "5 or 9",
    "abilityType": "Prestige class ability",
    "description": "Fighting Style choice; requires Beast Battler. Increase Beast Battler’s melee attack and damage bonuses against animals to +3 each (replaces its +1 values).\nSource: The Warrior’s Companion, p. 66.",
    "requirements": "",
    "source": "WC p. 65–67",
    "masterId": "classFeatures-392"
  },
  {
    "classKey": "pitFighter",
    "className": "Pit Fighter",
    "name": "Mankiller",
    "levels": "1, 5, 9",
    "abilityType": "Prestige class ability",
    "description": "Fighting Style choice. Against human targets, increase your critical threat range by one point: 20 becomes 19–20, 19–20 becomes 18–20, and so on.\nSource: The Warrior’s Companion, p. 66.",
    "requirements": "",
    "source": "WC p. 65–67",
    "masterId": "classFeatures-393"
  },
  {
    "classKey": "pitFighter",
    "className": "Pit Fighter",
    "name": "Improved Mankiller",
    "levels": "5 or 9",
    "abilityType": "Prestige class ability",
    "description": "Fighting Style choice; requires Mankiller. Against human targets, increase the damage multiplier of critical hits by one step: ×2 becomes ×3, ×3 becomes ×4, and so on. Retain Mankiller’s threat-range benefit.\nSource: The Warrior’s Companion, p. 66.",
    "requirements": "",
    "source": "WC p. 65–67",
    "masterId": "classFeatures-394"
  },
  {
    "classKey": "pitFighter",
    "className": "Pit Fighter",
    "name": "Spiker",
    "levels": "1, 5, 9",
    "abilityType": "Prestige class ability",
    "description": "Fighting Style choice. Add +2 to damage inflicted by spikes, studs or blades on your armour or shield.\nSource: The Warrior’s Companion, p. 66.",
    "requirements": "",
    "source": "WC p. 65–67",
    "masterId": "classFeatures-395"
  },
  {
    "classKey": "pitFighter",
    "className": "Pit Fighter",
    "name": "Improved Spiker",
    "levels": "5 or 9",
    "abilityType": "Prestige class ability",
    "description": "Fighting Style choice; requires Spiker. When inflicting damage with spikes or blades on armour or shields, roll two damage dice and keep the higher result. Retain Spiker’s +2 damage. The benefit sentence names spikes and blades; studs appear only in the introductory description. The source does not specify how this works with a damage expression using several dice.\nSource: The Warrior’s Companion, p. 66.",
    "requirements": "",
    "source": "WC p. 65–67",
    "masterId": "classFeatures-396"
  },
  {
    "classKey": "pitFighter",
    "className": "Pit Fighter",
    "name": "Subduing",
    "levels": "1, 5, 9",
    "abilityType": "Prestige class ability",
    "description": "Fighting Style choice. Any physical attack you make may inflict nonlethal damage without an attack penalty for doing so. This does not apply to energy attacks such as fire, cold or acid.\nSource: The Warrior’s Companion, p. 66.",
    "requirements": "",
    "source": "WC p. 65–67",
    "masterId": "classFeatures-397"
  },
  {
    "classKey": "pitFighter",
    "className": "Pit Fighter",
    "name": "Improved Subduing",
    "levels": "5 or 9",
    "abilityType": "Prestige class ability",
    "description": "Fighting Style choice; requires Subduing. Add your Pit Fighter class level to nonlethal damage you inflict with a physical attack. Retain Subduing’s ability to choose nonlethal damage without an attack penalty.\nSource: The Warrior’s Companion, p. 66.",
    "requirements": "",
    "source": "WC p. 65–67",
    "masterId": "classFeatures-398"
  },
  {
    "classKey": "pitFighter",
    "className": "Pit Fighter",
    "name": "Maximise Protection",
    "levels": "2, 6",
    "abilityType": "Prestige class ability",
    "description": "While wearing light or medium armour, increase its Damage Reduction by +2 at Pit Fighter level 2, rising to +4 at level 6. The later bonus replaces the earlier value. This feature provides no bonus for heavy armour or for being unarmoured.\nSource: The Warrior’s Companion, pp. 66–67.",
    "requirements": "",
    "source": "WC p. 65–67",
    "masterId": "classFeatures-399"
  },
  {
    "classKey": "pitFighter",
    "className": "Pit Fighter",
    "name": "Bonus Feat",
    "levels": "3, 6, 9",
    "abilityType": "Prestige class ability",
    "description": "Choose one bonus feat at Pit Fighter levels 3, 6 and 9, meeting all normal prerequisites. Eligible feats: Alertness, Athletic, Brawl, Cleave, Combat Expertise, Combat Reflexes, Deadly, Diehard, Dodge, Improved Bull Rush, Improved Critical, Improved Disarm, Improved Initiative, Improved Overrun, Improved Sunder, Improved Trip, Keen-Eyed Fighter, Monster Slayer, Parry, Performer, Power Attack, Reflexive Parry, Run, Shield-splitter, Signature Flourish, Stunning Attack, Toughness, Two-Weapon Combat, Two-Weapon Defence, War Cry, Weapon Focus, Weapon Specialisation, Whirlwind Attack.\nSource: The Warrior’s Companion, p. 66.",
    "requirements": "",
    "source": "WC p. 65–67",
    "masterId": "classFeatures-400"
  },
  {
    "classKey": "pitFighter",
    "className": "Pit Fighter",
    "name": "Fame/Infamy",
    "levels": "3",
    "abilityType": "Prestige class ability",
    "description": "Make a Perform (showmanship) check to temporarily increase Reputation. Check result → increase: 1–10 → +2; 11–15 → +4; 16–20 → +6; 21–25 → +8; 26+ → +10. The source does not specify the action, duration, frequency of use or outcome of a result below 1.\nSource: The Warrior’s Companion, pp. 66–67.",
    "requirements": "",
    "source": "WC p. 65–67",
    "masterId": "classFeatures-401"
  },
  {
    "classKey": "pitFighter",
    "className": "Pit Fighter",
    "name": "Combat Mastery II",
    "levels": "4",
    "abilityType": "Prestige class ability",
    "description": "Second selection at level 4. Choose one Combat Mastery technique at each of Pit Fighter levels 1, 4, 7 and 10 (four selections total): Arterial Strike, Bonebreaker, Critical Mastery, Fast Healer, Prolonging Wound or Weapon Mastery. These are choices, not six automatic grants. Repeat a technique only where its description provides cumulative benefits; Arterial Strike, Bonebreaker and Fast Healer do so.\nSource: The Warrior’s Companion, pp. 65–67.",
    "requirements": "",
    "source": "WC p. 65–67",
    "masterId": "classFeatures-402"
  },
  {
    "classKey": "pitFighter",
    "className": "Pit Fighter",
    "name": "Showman Macabre",
    "levels": "4",
    "abilityType": "Prestige class ability",
    "description": "Gain a bonus to Perform (showmanship) checks equal to half the damage inflicted on a public target during the preceding round. The source example rolls 12 damage against an opponent with 8 hit points remaining and awards +4 on the following round: the example counts only those last 8 hit points. The text does not fully resolve that cap for negative hit points or explain combining multiple targets.\nSource: The Warrior’s Companion, p. 67.",
    "requirements": "",
    "source": "WC p. 65–67",
    "masterId": "classFeatures-403"
  },
  {
    "classKey": "pitFighter",
    "className": "Pit Fighter",
    "name": "Bloody Mess",
    "levels": "5",
    "abilityType": "Prestige class ability",
    "description": "Once per round, add your Dexterity bonus to the damage of one attack after Damage Reduction, but only if some of the attack’s standard damage gets through DR.\nSource: The Warrior’s Companion, p. 67.",
    "requirements": "",
    "source": "WC p. 65–67",
    "masterId": "classFeatures-404"
  },
  {
    "classKey": "pitFighter",
    "className": "Pit Fighter",
    "name": "Combat Mastery III",
    "levels": "7",
    "abilityType": "Prestige class ability",
    "description": "Third selection at level 7. Choose one Combat Mastery technique at each of Pit Fighter levels 1, 4, 7 and 10 (four selections total): Arterial Strike, Bonebreaker, Critical Mastery, Fast Healer, Prolonging Wound or Weapon Mastery. These are choices, not six automatic grants. Repeat a technique only where its description provides cumulative benefits; Arterial Strike, Bonebreaker and Fast Healer do so.\nSource: The Warrior’s Companion, pp. 65–67.",
    "requirements": "",
    "source": "WC p. 65–67",
    "masterId": "classFeatures-405"
  },
  {
    "classKey": "pitFighter",
    "className": "Pit Fighter",
    "name": "Back from the Brink",
    "levels": "8",
    "abilityType": "Prestige class ability",
    "description": "Whenever reduced to 0 through –9 hit points, you may choose to permanently lose 2 Constitution points. Recalculate your maximum hit points immediately. On your initiative in the next round, a full-round action returns you to half your new maximum hit points. The source calls the cost permanent Constitution damage; it is not described as ordinary recoverable damage. The text gives no express audience requirement and does not explain intervening damage or death before the recovery action.\nSource: The Warrior’s Companion, p. 67.",
    "requirements": "",
    "source": "WC p. 65–67",
    "masterId": "classFeatures-406"
  },
  {
    "classKey": "pitFighter",
    "className": "Pit Fighter",
    "name": "Combat Mastery IV",
    "levels": "10",
    "abilityType": "Prestige class ability",
    "description": "Fourth selection at level 10. Choose one Combat Mastery technique at each of Pit Fighter levels 1, 4, 7 and 10 (four selections total): Arterial Strike, Bonebreaker, Critical Mastery, Fast Healer, Prolonging Wound or Weapon Mastery. These are choices, not six automatic grants. Repeat a technique only where its description provides cumulative benefits; Arterial Strike, Bonebreaker and Fast Healer do so.\nSource: The Warrior’s Companion, pp. 65–67.",
    "requirements": "",
    "source": "WC p. 65–67",
    "masterId": "classFeatures-407"
  },
  {
    "classKey": "pitFighter",
    "className": "Pit Fighter",
    "name": "Merchant of Death",
    "levels": "10",
    "abilityType": "Prestige class ability",
    "description": "Before rolling, choose one attack roll to become a natural 20 automatically. Roll critical confirmation normally; the result may still be an ordinary hit. Use once per gaming session, with a second use available by spending 1 Fate Point. The text permits a second use, not unlimited additional Fate Point uses.\nSource: The Warrior’s Companion, p. 67; level 10 from the progression table.",
    "requirements": "",
    "source": "WC p. 65–67",
    "masterId": "classFeatures-408"
  },
  {
    "classKey": "poitainianKnight",
    "className": "Poitainian Knight",
    "name": "Born to the Saddle; Horsemanship +1",
    "levels": "1",
    "abilityType": "Prestige class ability",
    "description": "Born to the Saddle (extraordinary): succeed on a DC 15 Handle Animal or Ride check to learn a horse’s exact hit points and Hit Dice. It takes 1d6 rounds within 5 feet. It applies to horses, not camels or ponies.\nAt this level Horsemanship grants +1. Horsemanship adds +1 at level 1, +2 at 3, +3 at 6 and +4 at 9 to all attack rolls while mounted and to all Handle Animal and Ride checks. These are replacement bonus tiers. The skill bonuses do not require you to be mounted; the attack bonus does. No damage bonus is granted.\nThe intermediate improvement reveals the horse’s exact ability scores with the same successful check. The table on p. 146 places this at level 5, but the prose on p. 145 says level 7. This source conflict needs a GM ruling; the workbook records both.\nSource: Aquilonia – Flower of the West (1E), pp. 145–146.",
    "requirements": "",
    "source": "AFW p. 145– 146",
    "masterId": "classFeatures-409",
    "aliases": [
      "Born to the Saddle; Horsemanship"
    ]
  },
  {
    "classKey": "poitainianKnight",
    "className": "Poitainian Knight",
    "name": "Armour Tolerance +1",
    "levels": "2",
    "abilityType": "Prestige class ability",
    "description": "At level 2, the current Armour Tolerance bonus is +1. Armour Tolerance adds +1/+2/+3/+4/+5 at levels 2/4/6/8/10 to the maximum Dexterity bonus and armour check penalty of medium or heavy armour worn. Improve the negative check penalty toward zero, never beyond zero. The tiers replace one another. For example, +2 changes a –5 penalty to –3 and a +1 maximum Dexterity bonus to +3.\nUnder Core 2E p. 155, the maximum Dexterity limit applies to Dodge Defence, not every Dexterity check. This feature does not change light armour, shield penalties, movement, DR or sorcery failure. Apply the reduced armour penalty to relevant skills, including fast mounting/dismounting (Core p. 112).\nSource: Aquilonia – Flower of the West (1E), p. 146; Core 2E pp. 112, 155.",
    "requirements": "",
    "source": "AFW p. 145– 146",
    "masterId": "classFeatures-410",
    "aliases": [
      "Armour Tolerance"
    ]
  },
  {
    "classKey": "poitainianKnight",
    "className": "Poitainian Knight",
    "name": "Horsemanship",
    "levels": "3, 9",
    "abilityType": "Prestige class ability",
    "description": "At level 3, Horsemanship is +2; at level 9 it is +4. Level 1 is recorded with Born to the Saddle and level 6 with Armour Tolerance. Horsemanship adds +1 at level 1, +2 at 3, +3 at 6 and +4 at 9 to all attack rolls while mounted and to all Handle Animal and Ride checks. These are replacement bonus tiers. The skill bonuses do not require you to be mounted; the attack bonus does. No damage bonus is granted.\nSource: Aquilonia – Flower of the West (1E), pp. 145–146.",
    "requirements": "",
    "source": "AFW p. 145– 146",
    "masterId": "classFeatures-411"
  },
  {
    "classKey": "poitainianKnight",
    "className": "Poitainian Knight",
    "name": "Armour Tolerance +2; Lance Charge +1",
    "levels": "4",
    "abilityType": "Prestige class ability",
    "description": "At level 4, Armour Tolerance is +2. Armour Tolerance adds +1/+2/+3/+4/+5 at levels 2/4/6/8/10 to the maximum Dexterity bonus and armour check penalty of medium or heavy armour worn. Improve the negative check penalty toward zero, never beyond zero. The tiers replace one another. For example, +2 changes a –5 penalty to –3 and a +1 maximum Dexterity bonus to +3.\nUnder Core 2E p. 155, the maximum Dexterity limit applies to Dodge Defence, not every Dexterity check. This feature does not change light armour, shield penalties, movement, DR or sorcery failure. Apply the reduced armour penalty to relevant skills, including fast mounting/dismounting (Core p. 112).\nLance Charge adds +1 to damage and Armour Piercing at level 4, increasing to +2 at level 8, when making a mounted charge attack with a lance. The level-8 value replaces +1. It is not an attack-roll bonus and does not apply to ordinary mounted attacks or other weapons. Use Core 2E’s normal mounted-charge and lance rules in addition to this class benefit.\nSource: Aquilonia – Flower of the West (1E), p. 146; Core 2E pp. 112, 155.",
    "requirements": "",
    "source": "AFW p. 145– 146",
    "masterId": "classFeatures-412",
    "aliases": [
      "Armour Tolerance +2; Lance Charge"
    ]
  },
  {
    "classKey": "poitainianKnight",
    "className": "Poitainian Knight",
    "name": "Born to the Saddle",
    "levels": "5 (table); 7 (text)",
    "abilityType": "Prestige class ability",
    "description": "The intermediate improvement reveals the horse’s exact ability scores with the same successful check. The table on p. 146 places this at level 5, but the prose on p. 145 says level 7. This source conflict needs a GM ruling; the workbook records both.\nBorn to the Saddle (extraordinary): succeed on a DC 15 Handle Animal or Ride check to learn a horse’s exact hit points and Hit Dice. It takes 1d6 rounds within 5 feet. It applies to horses, not camels or ponies.\nSource: Aquilonia – Flower of the West (1E), pp. 145–146.",
    "requirements": "",
    "source": "AFW p. 145– 146",
    "masterId": "classFeatures-413"
  },
  {
    "classKey": "poitainianKnight",
    "className": "Poitainian Knight",
    "name": "Armour Tolerance +3; Horsemanship +3",
    "levels": "6",
    "abilityType": "Prestige class ability",
    "description": "At level 6, Armour Tolerance is +3. Armour Tolerance adds +1/+2/+3/+4/+5 at levels 2/4/6/8/10 to the maximum Dexterity bonus and armour check penalty of medium or heavy armour worn. Improve the negative check penalty toward zero, never beyond zero. The tiers replace one another. For example, +2 changes a –5 penalty to –3 and a +1 maximum Dexterity bonus to +3.\nUnder Core 2E p. 155, the maximum Dexterity limit applies to Dodge Defence, not every Dexterity check. This feature does not change light armour, shield penalties, movement, DR or sorcery failure. Apply the reduced armour penalty to relevant skills, including fast mounting/dismounting (Core p. 112).\nAt this level Horsemanship is +3. Horsemanship adds +1 at level 1, +2 at 3, +3 at 6 and +4 at 9 to all attack rolls while mounted and to all Handle Animal and Ride checks. These are replacement bonus tiers. The skill bonuses do not require you to be mounted; the attack bonus does. No damage bonus is granted.\nSource: Aquilonia – Flower of the West (1E), pp. 145–146; Core 2E pp. 112, 155.",
    "requirements": "",
    "source": "AFW p. 145– 146",
    "masterId": "classFeatures-414",
    "aliases": [
      "Armour Tolerance +3; Horsemanship"
    ]
  },
  {
    "classKey": "poitainianKnight",
    "className": "Poitainian Knight",
    "name": "Improved Heavy Cavalry",
    "levels": "7",
    "abilityType": "Prestige class ability",
    "description": "At level 7, increase the bonus from Heavy Cavalry formation to +2.\n2E conversion: Core 2E p. 65’s basic Heavy Cavalry grants a circumstance bonus to Armour Piercing with any melee weapon. It requires you and at least two allied Soldiers with Heavy Cavalry to be mounted, in medium or heavy armour, with both allies within 20 feet. Applying the AFW upgrade to that basic formation gives +2 AP instead of +1 while these conditions hold.\nEdition distinction: Core 2E separately offers an Improved Heavy Cavalry formation granting +2 AP and damage, with allies who also selected that improved formation. AFW’s same-named class ability only says to improve the basic formation’s bonus. It does not expressly grant the distinct 2E formation, its damage bonus, or qualification as an ally who selected it. Those substitutions require a GM conversion ruling.\nSource: Aquilonia – Flower of the West (1E), p. 146; Core 2E p. 65.",
    "requirements": "",
    "source": "AFW p. 145– 146",
    "masterId": "classFeatures-415"
  },
  {
    "classKey": "poitainianKnight",
    "className": "Poitainian Knight",
    "name": "Armour Tolerance +4; Lance Charge +2",
    "levels": "8",
    "abilityType": "Prestige class ability",
    "description": "At level 8, Armour Tolerance is +4. Armour Tolerance adds +1/+2/+3/+4/+5 at levels 2/4/6/8/10 to the maximum Dexterity bonus and armour check penalty of medium or heavy armour worn. Improve the negative check penalty toward zero, never beyond zero. The tiers replace one another. For example, +2 changes a –5 penalty to –3 and a +1 maximum Dexterity bonus to +3.\nUnder Core 2E p. 155, the maximum Dexterity limit applies to Dodge Defence, not every Dexterity check. This feature does not change light armour, shield penalties, movement, DR or sorcery failure. Apply the reduced armour penalty to relevant skills, including fast mounting/dismounting (Core p. 112).\nLance Charge is now +2 to damage and AP on mounted lance charges. Lance Charge adds +1 to damage and Armour Piercing at level 4, increasing to +2 at level 8, when making a mounted charge attack with a lance. The level-8 value replaces +1. It is not an attack-roll bonus and does not apply to ordinary mounted attacks or other weapons. Use Core 2E’s normal mounted-charge and lance rules in addition to this class benefit.\nSource: Aquilonia – Flower of the West (1E), p. 146; Core 2E pp. 112, 155.",
    "requirements": "",
    "source": "AFW p. 145– 146",
    "masterId": "classFeatures-416",
    "aliases": [
      "Armour Tolerance +4; Lance Charge"
    ]
  },
  {
    "classKey": "poitainianKnight",
    "className": "Poitainian Knight",
    "name": "Armour Tolerance +5; Born to the Saddle",
    "levels": "10",
    "abilityType": "Prestige class ability",
    "description": "At level 10, Armour Tolerance is +5. Armour Tolerance adds +1/+2/+3/+4/+5 at levels 2/4/6/8/10 to the maximum Dexterity bonus and armour check penalty of medium or heavy armour worn. Improve the negative check penalty toward zero, never beyond zero. The tiers replace one another. For example, +2 changes a –5 penalty to –3 and a +1 maximum Dexterity bonus to +3.\nUnder Core 2E p. 155, the maximum Dexterity limit applies to Dodge Defence, not every Dexterity check. This feature does not change light armour, shield penalties, movement, DR or sorcery failure. Apply the reduced armour penalty to relevant skills, including fast mounting/dismounting (Core p. 112).\nAt level 10, Born to the Saddle assesses a visible horse as a free action, revealing hit points, Hit Dice and ability scores, up to Wisdom modifier + 3 times per round. This replaces the earlier 1d6-round/5-foot assessment restriction. The text does not expressly waive the original DC 15 Handle Animal or Ride check; retain it unless the GM rules otherwise. No minimum number of uses is stated.\nSource: Aquilonia – Flower of the West (1E), pp. 145–146; Core 2E pp. 112, 155.",
    "requirements": "",
    "source": "AFW p. 145– 146",
    "masterId": "classFeatures-417"
  },
  {
    "classKey": "savage",
    "className": "Savage",
    "name": "Know No Fear",
    "levels": "1",
    "abilityType": "Prestige class ability",
    "description": "Automatically pass Will saving throws related to fear during a combat encounter. This is limited to fear-related Will saves in combat; the source does not grant blanket immunity to all fear effects.\nSource: The Warrior’s Companion, p. 69.",
    "requirements": "",
    "source": "WC p. 68–70",
    "masterId": "classFeatures-418"
  },
  {
    "classKey": "savage",
    "className": "Savage",
    "name": "Simple Weapon Focus",
    "levels": "1",
    "abilityType": "Prestige class ability",
    "description": "Gain +1 to hit with every simple weapon, melee or ranged. This stacks with other existing or later bonuses normally. Simple Weapon Master adds another +1 at Savage level 3.\nSource: The Warrior’s Companion, p. 69.",
    "requirements": "",
    "source": "WC p. 68–70",
    "masterId": "classFeatures-419"
  },
  {
    "classKey": "savage",
    "className": "Savage",
    "name": "As Good as Steel",
    "levels": "2",
    "abilityType": "Prestige class ability",
    "description": "Primitive weapons you wield are treated as High-Quality Weapons regardless of their materials. Core 2E pp. 152–154 define the categories: high-quality gives +1 Armour Piercing and +1 Hardness relative to a standard weapon; it replaces the primitive category’s reduced AP/Hardness and breakage rule while this feature applies. This is not the distinct Akbitanan category and grants no quality-based attack bonus. The feature applies to weapons you wield, not a permanent crafting upgrade.\nSource: The Warrior’s Companion, p. 69; Core 2E pp. 152–154.",
    "requirements": "",
    "source": "WC p. 68–70",
    "masterId": "classFeatures-420"
  },
  {
    "classKey": "savage",
    "className": "Savage",
    "name": "Savage Charge",
    "levels": "2",
    "abilityType": "Prestige class ability",
    "description": "Gain +2 on damage rolls in the round in which you charge. When charging a target with the Civilised code of honour, also ignore the normal –2 charge penalty to Defence. The Defence exception depends on the target’s code; the +2 damage benefit does not.\nSource: The Warrior’s Companion, p. 69.",
    "requirements": "",
    "source": "WC p. 68–70",
    "masterId": "classFeatures-421"
  },
  {
    "classKey": "savage",
    "className": "Savage",
    "name": "Dedication I",
    "levels": "3",
    "abilityType": "Prestige class ability",
    "description": "First Dedication selection. Choose one Dedication benefit at Savage level 3 and another at level 5. Each choice can be selected twice for cumulative effect.\nArmour Piercing: +1 AP on all attacks per selection (+2 if selected twice).\nFaster Reactions: +2 Initiative per selection (+4 if selected twice).\nGreater Acuity: first selection prevents being caught flat-footed; second also prevents flanking.\nTenacity: +2 luck bonus on all saving throws per selection (+4 if selected twice, as expressly cumulative here).\nUnflinching Resilience: +5 hit points per selection (+10 if selected twice).\nWeapon Specialisation: gain that feat for a chosen weapon, ignoring all its restrictions and requirements. The general repeat rule says cumulative, but does not explain whether selecting this for the same weapon twice stacks the feat’s damage; do not silently assume it does.\nSource: The Warrior’s Companion, p. 69.",
    "requirements": "",
    "source": "WC p. 68–70",
    "masterId": "classFeatures-422"
  },
  {
    "classKey": "savage",
    "className": "Savage",
    "name": "Simple Weapon Master",
    "levels": "3",
    "abilityType": "Prestige class ability",
    "description": "Gain an additional +1 to hit with every simple weapon, melee or ranged, stacking normally with existing or later bonuses. Together with Simple Weapon Focus, this provides +2 to hit. These class benefits do not themselves grant the similarly named feats.\nSource: The Warrior’s Companion, p. 69.",
    "requirements": "",
    "source": "WC p. 68–70",
    "masterId": "classFeatures-423"
  },
  {
    "classKey": "savage",
    "className": "Savage",
    "name": "Cold Anger",
    "levels": "4",
    "abilityType": "Prestige class ability",
    "description": "Activate Fighting-Madness (or the printed “Crimson Rage” ability) at will, with its Defence penalty reduced to –1 and its duration extended by 5 rounds. Other bonuses and penalties remain unchanged. For Fighting-Madness, retain the free-action activation and other restrictions in Core 2E p. 126, including its mutual exclusion with Crimson Mist.\nSource terminology: WC says “Crimson Rage”; Core 2E p. 43 calls the barbarian feature Crimson Mist. This is an apparent naming mismatch, not a separately verified ability. Cold Anger’s at-will activation and Felling Blow’s daily-use cost are not reconciled in the source.\nSource: The Warrior’s Companion, p. 69; Core 2E pp. 43, 126.",
    "requirements": "",
    "source": "WC p. 68–70",
    "masterId": "classFeatures-424"
  },
  {
    "classKey": "savage",
    "className": "Savage",
    "name": "Dedication II",
    "levels": "5",
    "abilityType": "Prestige class ability",
    "description": "Second Dedication selection. Choose one Dedication benefit at Savage level 3 and another at level 5. Each choice can be selected twice for cumulative effect.\nArmour Piercing: +1 AP on all attacks per selection (+2 if selected twice).\nFaster Reactions: +2 Initiative per selection (+4 if selected twice).\nGreater Acuity: first selection prevents being caught flat-footed; second also prevents flanking.\nTenacity: +2 luck bonus on all saving throws per selection (+4 if selected twice, as expressly cumulative here).\nUnflinching Resilience: +5 hit points per selection (+10 if selected twice).\nWeapon Specialisation: gain that feat for a chosen weapon, ignoring all its restrictions and requirements. The general repeat rule says cumulative, but does not explain whether selecting this for the same weapon twice stacks the feat’s damage; do not silently assume it does.\nSource: The Warrior’s Companion, p. 69.",
    "requirements": "",
    "source": "WC p. 68–70",
    "masterId": "classFeatures-425"
  },
  {
    "classKey": "savage",
    "className": "Savage",
    "name": "Felling Blow",
    "levels": "5",
    "abilityType": "Prestige class ability",
    "description": "Trade one daily use of Fighting-Madness (or the printed “Crimson Rage”) to augment a single attack: +5 to hit and +5 damage; it automatically qualifies for Massive Damage regardless of how much damage it inflicts. This does not make the attack automatically hit or kill. Apply the remaining Core 2E p. 189 Massive Damage rules, including Fortitude DC 10 + half damage dealt and the failed-save outcome (–1d10 hit points, or 3d6 rounds unconscious when any damage was nonlethal).\nSource terminology: WC says “Crimson Rage”; Core 2E p. 43 calls the barbarian feature Crimson Mist. This is an apparent naming mismatch, not a separately verified ability. Cold Anger’s at-will activation and Felling Blow’s daily-use cost are not reconciled in the source.\nSource: The Warrior’s Companion, p. 69; Core 2E pp. 43, 126, 189.",
    "requirements": "",
    "source": "WC p. 68–70",
    "masterId": "classFeatures-426"
  },
  {
    "classKey": "sorcererOfTheScarletCircle",
    "className": "Sorcerer of the Scarlet Circle",
    "name": "Unarmed Strike",
    "levels": "1, 4, 7, 10",
    "abilityType": "Prestige class ability",
    "description": "Make unarmed strikes with either fist, elbows, knees or feet, even with hands full. There is no off-hand attack when striking unarmed with this feature; apply the full Strength bonus to damage on all such strikes. Add your Wisdom BONUS to all unarmed attack rolls.\nUnarmed damage by Scarlet Circle class level: 1–3: 1d8; 4–6: 1d10; 7–9: 1d12; 10: 2d6. These are the class’s damage values, not additional dice to add to Brawl damage. The Wisdom bonus improves attacks, not damage or Defence, and the text says bonus rather than modifier.\nSource: Secrets of Skelos (2E), pp. 165–166.",
    "requirements": "",
    "source": "SoS p. 165– 167",
    "masterId": "classFeatures-427"
  },
  {
    "classKey": "sorcererOfTheScarletCircle",
    "className": "Sorcerer of the Scarlet Circle",
    "name": "Scholar Levels",
    "levels": "1",
    "abilityType": "Prestige class ability",
    "description": "Add Sorcerer of the Scarlet Circle levels to Scholar levels ONLY to determine effective Scholar level when casting spells. Unlike Master of Death and the Black Ring/Black Circle classes, this entry does not advance high-Intelligence bonus spells. It also does not advance other Scholar features, Base PP increases or maximum-PP multipliers.\nSoS p. 161 permits a Temptress with the sorcery secret art to count Temptress levels as Scholar levels. Use the Scarlet Circle table and its own explicit spell, style and PP grants.\nSource: Secrets of Skelos (2E), pp. 161, 165.",
    "requirements": "",
    "source": "SoS p. 165– 167",
    "masterId": "classFeatures-428"
  },
  {
    "classKey": "sorcererOfTheScarletCircle",
    "className": "Sorcerer of the Scarlet Circle",
    "name": "Combination Attack",
    "levels": "2",
    "abilityType": "Prestige class ability",
    "description": "From class level 2, while UNARMOURED and attacking only with unarmed strikes, use a full attack action to gain one extra attack at your highest Base Attack Bonus. Apply –2 to that attack and every other attack you make that round. The penalty lasts one round and also affects attacks of opportunity before your next action.\nThis does not grant a second extra attack at higher class levels or waive the full-attack requirement. Arrow Fist allows only one attack and no others until the next action, so it cannot also take this extra attack.\nSource: Secrets of Skelos (2E), pp. 166–167.",
    "requirements": "",
    "source": "SoS p. 165– 167",
    "masterId": "classFeatures-429"
  },
  {
    "classKey": "sorcererOfTheScarletCircle",
    "className": "Sorcerer of the Scarlet Circle",
    "name": "Advanced Spell",
    "levels": "2, 3, 4, 5, 6, 7, 8, 9, 10",
    "abilityType": "Prestige class ability",
    "description": "At Scarlet Circle levels 2 through 10, choose one advanced spell from a sorcery style you know. There is no level-1 advanced-spell grant. At levels 3 and 8, you may choose the advanced spell from the new style gained at that same level. The new style and its basic spell are additional grants, not replacements for the advanced spell.\nSource: Secrets of Skelos (2E), pp. 165–166.",
    "requirements": "",
    "source": "SoS p. 165– 167",
    "masterId": "classFeatures-430"
  },
  {
    "classKey": "sorcererOfTheScarletCircle",
    "className": "Sorcerer of the Scarlet Circle",
    "name": "New Sorcery Style",
    "levels": "3, 8",
    "abilityType": "Prestige class ability",
    "description": "At Scarlet Circle levels 3 and 8, choose one new sorcery style and gain its basic spell. You also gain the advanced spell listed for that level and may choose it from this new style.\nSource: Secrets of Skelos (2E), pp. 165–166.",
    "requirements": "",
    "source": "SoS p. 165– 167",
    "masterId": "classFeatures-431"
  },
  {
    "classKey": "sorcererOfTheScarletCircle",
    "className": "Sorcerer of the Scarlet Circle",
    "name": "\"+1 Power Point",
    "levels": "5, 10",
    "abilityType": "Prestige class ability",
    "description": "Increase Base Power Points by +1 at Scarlet Circle levels 5 and 10 ONLY, for +2 total over ten class levels. This is not an every-level increase. Scholar Levels does not add the Scholar’s Base PP progression.\nSource: Secrets of Skelos (2E), p. 166.",
    "requirements": "",
    "source": "SoS p. 165– 167",
    "masterId": "classFeatures-432"
  },
  {
    "classKey": "sorcererOfTheScarletCircle",
    "className": "Sorcerer of the Scarlet Circle",
    "name": "Impenetrable Fortress",
    "levels": "6",
    "abilityType": "Prestige class ability",
    "description": "At class level 6, improve Defensive Martial Arts to a TOTAL +8 dodge bonus to Defence Value when using Total Defence and +4 on Strength and Dexterity checks relating to trips, grapples and overruns. These replace the feat’s corresponding bonuses; do not add them on top.\nThis is not a general +8 Defence bonus while attacking. No increase to the feat’s fighting-defensively bonus is stated. The +4 applies to the named ability checks; the source does not automatically grant it to every grapple roll or to Grapple Defence.\nSource: Secrets of Skelos (2E), p. 166; Core 2E p. 124.",
    "requirements": "",
    "source": "SoS p. 165– 167",
    "masterId": "classFeatures-433"
  },
  {
    "classKey": "sorcererOfTheScarletCircle",
    "className": "Sorcerer of the Scarlet Circle",
    "name": "Arrow Fist",
    "levels": "9",
    "abilityType": "Prestige class ability",
    "description": "From class level 9, use this special FULL ATTACK action: gain +4 dodge Defence until your next action; move up to your usual movement rate before, after or split around ONE unarmed strike. That strike has a ×4 critical multiplier.\nMake no other attacks, including attacks of opportunity, until your next action. Thus neither normal iterative attacks nor Combination Attack adds an attack to Arrow Fist. This changes the critical multiplier, not the threat range, and does not grant automatic critical hits. The feature does not state that its movement avoids provoking attacks of opportunity.\nSource: Secrets of Skelos (2E), p. 167.",
    "requirements": "",
    "source": "SoS p. 165– 167",
    "masterId": "classFeatures-434"
  },
  {
    "classKey": "warlord",
    "className": "Warlord",
    "name": "Inspire",
    "levels": "1, 5, 10",
    "abilityType": "Prestige class ability",
    "description": "Allies within 60 feet gain +1 on attack rolls at Warlord level 1, +2 at level 5 and +3 at level 10, provided you make a successful attack roll in the same combat round. The number of allies is your Warlord class level plus Charisma bonus (the source joins these with “and”, read here as addition). The source does not specify how to handle allies who act before your successful attack; it gives no retroactive-roll procedure.\nSource: The Warrior’s Companion, p. 71.",
    "requirements": "",
    "source": "WC p. 71–73",
    "masterId": "classFeatures-435"
  },
  {
    "classKey": "warlord",
    "className": "Warlord",
    "name": "Instinctual Attack",
    "levels": "1",
    "abilityType": "Prestige class ability",
    "description": "A number of times per day equal to your Wisdom bonus, make a full-round attack on a turn in which you charge. The source specifies no minimum daily use. Apply the normal charge conditions and modifiers; this feature grants the full attack on that turn.\nSource: The Warrior’s Companion, pp. 71–72.",
    "requirements": "",
    "source": "WC p. 71–73",
    "masterId": "classFeatures-436"
  },
  {
    "classKey": "warlord",
    "className": "Warlord",
    "name": "Bonus Feat",
    "levels": "2, 4, 6, 8, 10",
    "abilityType": "Prestige class ability",
    "description": "Choose one bonus feat at Warlord levels 2, 4, 6, 8 and 10. Meet all normal prerequisites. Eligible feats: Blind-Fight, Combat Expertise, Combat Reflexes, Dodge, Fleet-Footed, Greater Weapon Focus, Greater Weapon Specialisation, Halberdier, Hold Ground, Improved Disarm, Improved Feint, Improved Initiative, Intricate Swordplay, Keen-Eyed Fighter, Lightning Reflexes, Mobility, Mounted Combat, Quick Draw, Reflexive Parry, Run, Spearman, Spirited Charge, Steely Gaze, Striking Cobra, Trample, Two-Weapon Defence, War Cry, Weapon Focus, Weapon Specialisation, Web of Death, Whirlwind Attack.\nSource: The Warrior’s Companion, p. 72.",
    "requirements": "",
    "source": "WC p. 71–73",
    "masterId": "classFeatures-437"
  },
  {
    "classKey": "warlord",
    "className": "Warlord",
    "name": "Formation Combat",
    "levels": "2, 5, 8",
    "abilityType": "Prestige class ability",
    "description": "Choose one additional Soldier Formation Combat formation at Warlord levels 2, 5 and 8. Choose from this book’s formations (WC pp. 29–30) or the Core 2E Soldier formations (pp. 65–67; WC cites pp. 65–66). For general purposes you count as a Soldier for these class features.\nUse the formation descriptions already recorded under Soldier in Base Class Abilities. Improved formations require their corresponding basic formation, and normal participant, distance, equipment and facing requirements apply except where Soldier’s Life changes your participation. This does not grant Soldier status for unrelated features or feat prerequisites.\nSource: The Warrior’s Companion, p. 72; Core 2E pp. 65–67.",
    "requirements": "",
    "source": "WC p. 71–73",
    "masterId": "classFeatures-438"
  },
  {
    "classKey": "warlord",
    "className": "Warlord",
    "name": "Soldier's Life",
    "levels": "3",
    "abilityType": "Prestige class ability",
    "description": "You can count as one of the soldiers needed for another character’s Formation Combat feature regardless of your weapons, armour or mounted status. This permits helping any character with Formation Combat; it does not grant you every formation’s personal benefit. The paragraph gives a broad participation exception but does not expressly explain whether it also waives the requirement to know the same formation. It does not explicitly remove formation distances, facing or requirements on the other participants.\nSource: The Warrior’s Companion, p. 72.",
    "requirements": "",
    "source": "WC p. 71–73",
    "masterId": "classFeatures-439"
  },
  {
    "classKey": "warlord",
    "className": "Warlord",
    "name": "Lead the Charge",
    "levels": "4",
    "abilityType": "Prestige class ability",
    "description": "After you take a Charge action, all allies within 30 feet who charge later in the same round gain an additional +1 to hit and +1 damage. The allies must charge after you in that round.\nSource: The Warrior’s Companion, p. 72.",
    "requirements": "",
    "source": "WC p. 71–73",
    "masterId": "classFeatures-440"
  },
  {
    "classKey": "warlord",
    "className": "Warlord",
    "name": "Never Surrender",
    "levels": "6",
    "abilityType": "Prestige class ability",
    "description": "During a combat encounter, choose whether to pass or fail any Will saving throw, except saves against magical spells or rituals. Against spells or rituals, gain +3 on the Will save instead of choosing its outcome. This is not blanket immunity to magic.\nSource: The Warrior’s Companion, p. 72.",
    "requirements": "",
    "source": "WC p. 71–73",
    "masterId": "classFeatures-441"
  },
  {
    "classKey": "warlord",
    "className": "Warlord",
    "name": "Enemy Evaluation",
    "levels": "7",
    "abilityType": "Prestige class ability",
    "description": "After watching one enemy perform combat actions for one round, gain +2 to hit that enemy for the rest of the combat. You may fight defensively during the observation round. The benefit is specific to the observed target; the source does not define an additional observation action.\nSource: The Warrior’s Companion, p. 72.",
    "requirements": "",
    "source": "WC p. 71–73",
    "masterId": "classFeatures-442"
  },
  {
    "classKey": "warlord",
    "className": "Warlord",
    "name": "Embodiment of Victory",
    "levels": "9",
    "abilityType": "Prestige class ability",
    "description": "In a round when you act before your allies, choose one of your combat-based feats and use it normally in conjunction with this feature. A number of allies equal to your Charisma bonus may also use that feat for the rest of the round, ignoring all its prerequisites. The source gives no range, communication requirement or precise definition of combat-based feats; do not import Inspire’s 60-foot range. The prerequisite waiver belongs to the borrowing allies, not to your own use.\nSource: The Warrior’s Companion, p. 72.",
    "requirements": "",
    "source": "WC p. 71–73",
    "masterId": "classFeatures-443"
  },
  {
    "classKey": "wrestler",
    "className": "Wrestler",
    "name": "Critical Grapple",
    "levels": "1",
    "abilityType": "Prestige class ability",
    "description": "When using Damage an Opponent, make the normal grapple check against the target’s Grapple Defence. If the die is a natural 19 or 20, multiply the damage inflicted by ×3. The printed procedure specifies no separate confirmation roll. It modifies this grapple damage use, not every attack made while grappling.\nCore 2E p. 200 makes Damage an Opponent a full-round action allowing multiple grapple attacks with sufficient BAB. Its damage ignores armour DR, but other DR still applies. WC does not explain whether its multiplier extends to Wrench Limb’s ability/Speed damage or Stranglehold’s Constitution damage.\nSource: The Warrior’s Companion, p. 74; Core 2E pp. 199–200.",
    "requirements": "",
    "source": "WC p. 74–75",
    "masterId": "classFeatures-444"
  },
  {
    "classKey": "wrestler",
    "className": "Wrestler",
    "name": "Improved Hold",
    "levels": "1",
    "abilityType": "Prestige class ability",
    "description": "For Damage an Opponent, you may choose lethal damage, and the usual 1d3 damage die becomes 1d4 for either lethal or nonlethal damage. The normal Strength modifier still applies.\nCore 2E p. 200 already permits lethal grapple damage at –4 to the grapple check. WC does not expressly say that Improved Hold removes this penalty, so the intended interaction remains unresolved. The printed 1d3-to-1d4 change does not explain larger existing unarmed-damage dice.\nSource: The Warrior’s Companion, p. 74; Core 2E p. 200.",
    "requirements": "",
    "source": "WC p. 74–75",
    "masterId": "classFeatures-445"
  },
  {
    "classKey": "wrestler",
    "className": "Wrestler",
    "name": "Reactionary Grapple",
    "levels": "2",
    "abilityType": "Prestige class ability",
    "description": "You may initiate a grapple as part of an attack of opportunity. Use the normal starting-grapple procedure and restrictions (Core 2E p. 199), including size and moving into the target’s space to maintain it. Improved Grapple, required to enter this class, prevents the target’s initial attack of opportunity for the grapple attempt; it does not waive threats from other opponents during movement. This feature does not grant extra attacks of opportunity.\nSource: The Warrior’s Companion, p. 74; Core 2E p. 199.",
    "requirements": "",
    "source": "WC p. 74–75",
    "masterId": "classFeatures-446"
  },
  {
    "classKey": "wrestler",
    "className": "Wrestler",
    "name": "Unflinching Form I",
    "levels": "2",
    "abilityType": "Prestige class ability",
    "description": "While currently grappling a target, you have Damage Reduction 3. This becomes DR 6 at Wrestler level 4. The source does not limit it to damage from the grappled opponent or specify how it stacks with other sources of DR.\nSource: The Warrior’s Companion, p. 74.",
    "requirements": "",
    "source": "WC p. 74–75",
    "masterId": "classFeatures-447"
  },
  {
    "classKey": "wrestler",
    "className": "Wrestler",
    "name": "Turn Weapon",
    "levels": "3",
    "abilityType": "Prestige class ability",
    "description": "Use the Use Opponent’s Weapon grapple action with any weapon the target is currently carrying, instead of only a light weapon. Attack penalties are –2 for a light weapon, –4 for a one-handed weapon and –6 for a two-handed weapon.\nOtherwise follow Core 2E p. 201: as a standard action, first succeed at a grapple check against the opponent’s Grapple Defence, then make the weapon attack roll with the applicable penalty. You do not gain possession of the weapon.\nSource: The Warrior’s Companion, p. 74; Core 2E p. 201.",
    "requirements": "",
    "source": "WC p. 74–75",
    "masterId": "classFeatures-448"
  },
  {
    "classKey": "wrestler",
    "className": "Wrestler",
    "name": "Wrench Limb",
    "levels": "3",
    "abilityType": "Prestige class ability",
    "description": "Replace the normal lethal or nonlethal damage of Damage an Opponent with one of these effects: 2 Strength damage; 2 Dexterity damage; or reduce the target’s Speed by 5 feet, to a minimum of 5 feet. Do not apply Strength and Dexterity damage together with the same attack. The source does not state a recovery rule or duration for the Speed reduction, or how Critical Grapple modifies these alternatives.\nSource: The Warrior’s Companion, pp. 74–75.",
    "requirements": "",
    "source": "WC p. 74–75",
    "masterId": "classFeatures-449"
  },
  {
    "classKey": "wrestler",
    "className": "Wrestler",
    "name": "Stranglehold",
    "levels": "4",
    "abilityType": "Prestige class ability",
    "description": "Against a living target of Large size or smaller, replace Damage an Opponent’s normal damage (including the alternatives from Wrench Limb) with 1 Constitution damage per successful action. The target becomes unconscious when reduced to Constitution 2 and dies at Constitution 0. The source does not specify how this interacts with Critical Grapple’s multiplier; it does not grant instant unconsciousness from a single successful hold.\nSource: The Warrior’s Companion, p. 75.",
    "requirements": "",
    "source": "WC p. 74–75",
    "masterId": "classFeatures-450"
  },
  {
    "classKey": "wrestler",
    "className": "Wrestler",
    "name": "Unflinching Form II",
    "levels": "4",
    "abilityType": "Prestige class ability",
    "description": "While currently grappling a target, Unflinching Form now provides DR 6, replacing its earlier DR 3. The source does not specify stacking with other DR sources.\nSource: The Warrior’s Companion, p. 74; level 4 from the table on p. 75.",
    "requirements": "",
    "source": "WC p. 74–75",
    "masterId": "classFeatures-451"
  },
  {
    "classKey": "wrestler",
    "className": "Wrestler",
    "name": "Deathgrip",
    "levels": "5",
    "abilityType": "Prestige class ability",
    "description": "Once per day, perform Damage an Opponent as if it were a coup de grace. The referenced Core 2E p. 198 procedure is a full-round action that automatically hits and critically hits; a surviving target must make a Fortitude save, DC 10 + damage dealt, or die. It provokes attacks of opportunity from threatening enemies and cannot affect a creature immune to critical hits.\nSource gap: WC does not explain how its grapple use substitutes for the normal helpless-target requirement, whether a grapple check is still needed, or how Critical Grapple’s multiplier applies. A pinned target is explicitly not helpless under Core 2E p. 201. These interactions require a GM ruling; the feature is not an automatic kill.\nSource: The Warrior’s Companion, p. 75; Core 2E pp. 198, 200–201.",
    "requirements": "",
    "source": "WC p. 74–75",
    "masterId": "classFeatures-452"
  },
  {
    "classKey": "borderer",
    "className": "Borderer",
    "name": "Bossonian Sniper Combat Style",
    "levels": "2, 5, 11",
    "abilityType": "Alternative combat style",
    "description": "2: treated as having Point Blank Shot.\n5: additional +1 ranged attack and damage within 30 feet.\n11: Sniper's Eye, ignoring prerequisites; explicitly stacks with the level-5 bonus and Point Blank Shot. Sniper's Eye still requires a flat-footed target or one denied Dexterity. Its duplicate Feats records 308/309 represent one feat.",
    "requirements": "Optional 1E alternative: choose at borderer level 2 INSTEAD OF a standard style; cannot later change. No racial prerequisite. Core style FEAT benefits require light/no armour unless expressly excepted. Prerequisite waivers only as stated.",
    "source": "Fierce p. 76",
    "masterId": "classFeatures-453"
  },
  {
    "classKey": "borderer",
    "className": "Borderer",
    "name": "Cimmerian Power Attack Combat Style",
    "levels": "2, 5, 11",
    "abilityType": "Alternative combat style",
    "description": "2: Power Attack.\n5: Cleave.\n11: Great Cleave.\nEach is treated as possessed even without its prerequisites. Apply the 2E feat effects; this style grants no additional cleave damage or extra attack beyond those feats.",
    "requirements": "Optional 1E alternative: choose at borderer level 2 INSTEAD OF a standard style; cannot later change. No racial prerequisite. Core style FEAT benefits require light/no armour unless expressly excepted. Prerequisite waivers only as stated.",
    "source": "Fierce p. 77",
    "masterId": "classFeatures-454"
  },
  {
    "classKey": "borderer",
    "className": "Borderer",
    "name": "Darfari Subdual Combat Style",
    "levels": "2, 5, 11",
    "abilityType": "Alternative combat style",
    "description": "2: remove the normal -4 attack penalty for striking to inflict nonlethal damage.\n5: +2 nonlethal damage against flat-footed foes or foes denied their Dexterity bonus for any reason.\n11: that damage bonus becomes +4, REPLACING +2; it is not +6.\nNo racial requirement, dietary requirement or new template is imposed by the style.",
    "requirements": "Optional 1E alternative: choose at borderer level 2 INSTEAD OF a standard style; cannot later change. No racial prerequisite. Core style FEAT benefits require light/no armour unless expressly excepted. Prerequisite waivers only as stated.",
    "source": "Fierce p. 77",
    "masterId": "classFeatures-455"
  },
  {
    "classKey": "borderer",
    "className": "Borderer",
    "name": "Ghulistani Twin Throwing Weapon Combat Style",
    "levels": "2, 5, 11",
    "abilityType": "Alternative combat style",
    "description": "2: Quick Draw.\n5: printed \"Improved Two-Weapon Fighting\". Under the 2E baseline cross-reference Improved Two-Weapon Combat (Core 130; Feats 178), not a new duplicate feat.\n11: Improved Precise Shot.\nAll three grants expressly ignore prerequisites. The level-5 waiver does not separately grant basic Two-Weapon Combat or waive weapon-use rules.",
    "requirements": "Optional 1E alternative: choose at borderer level 2 INSTEAD OF a standard style; cannot later change. No racial prerequisite. Core style FEAT benefits require light/no armour unless expressly excepted. Prerequisite waivers only as stated.",
    "source": "Fierce p. 77",
    "masterId": "classFeatures-456"
  },
  {
    "classKey": "borderer",
    "className": "Borderer",
    "name": "Gunderland Two-Handed Combat Style",
    "levels": "2, 5, 11",
    "abilityType": "Alternative combat style",
    "description": "2: Power Attack.\n5: Cleave.\n11: Improved Sunder.\nAll three grants expressly ignore prerequisites. This is distinct from the Cimmerian style, whose level-11 grant is Great Cleave.",
    "requirements": "Optional 1E alternative: choose at borderer level 2 INSTEAD OF a standard style; cannot later change. No racial prerequisite. Core style FEAT benefits require light/no armour unless expressly excepted. Prerequisite waivers only as stated.",
    "source": "Fierce p. 77",
    "masterId": "classFeatures-457"
  },
  {
    "classKey": "borderer",
    "className": "Borderer",
    "name": "Hyperborean Stone Warrior Style",
    "levels": "2, 5, 11",
    "abilityType": "Alternative combat style",
    "description": "2: Endurance.\n5: Diehard.\n11: Great Fortitude. All grants ignore prerequisites.\nSPECIAL: these feats remain accessible in medium/heavy armour.\nCore 46-47 duplicate-feat replacements still exist at class levels 3 and 6. The text does not explain what to substitute for style-granted Diehard at level 5 if it was already received at level 3; do not invent a free-choice bonus feat.",
    "requirements": "Optional 1E alternative: choose at borderer level 2 INSTEAD OF a standard style; cannot later change. No racial prerequisite. Core style FEAT benefits require light/no armour unless expressly excepted. Prerequisite waivers only as stated. Explicit exception: style feats work in heavier armour too.",
    "source": "Fierce p. 77",
    "masterId": "classFeatures-458"
  },
  {
    "classKey": "borderer",
    "className": "Borderer",
    "name": "Hyrkanian Light Cavalry Style",
    "levels": "2, 5, 11",
    "abilityType": "Alternative combat style",
    "description": "2: Mounted Combat, ignoring prerequisites.\n5: share your Favoured Terrain bonuses with your mount.\n11: Trample, ignoring prerequisites.\nThe level-5 text shares bonuses, not every Favoured Terrain ability or the whole Guide feature. It specifies no range, duration after dismounting or new favoured terrain. Apply only bonuses actually available in the relevant terrain.",
    "requirements": "Optional 1E alternative: choose at borderer level 2 INSTEAD OF a standard style; cannot later change. No racial prerequisite. Core style FEAT benefits require light/no armour unless expressly excepted. Prerequisite waivers only as stated.",
    "source": "Fierce p. 78",
    "masterId": "classFeatures-459"
  },
  {
    "classKey": "borderer",
    "className": "Borderer",
    "name": "Iranistani Crossbow Style",
    "levels": "2, 5, 11",
    "abilityType": "Alternative combat style",
    "description": "2: treated as having Rapid Reload.\n5: Precise Shot, ignoring prerequisites.\n11: Sniper's Eye, ignoring prerequisites.\nDEPENDENCY GAP: Rapid Reload is named here but is not defined in the checked Core 2E text or current Feats tab. Do not invent reload times or replace it with the different 2E Crossbowman style (row 31).",
    "requirements": "Optional 1E alternative: choose at borderer level 2 INSTEAD OF a standard style; cannot later change. No racial prerequisite. Core style FEAT benefits require light/no armour unless expressly excepted. Prerequisite waivers only as stated. Regional/multiclass flavour is not an eligibility condition; source explicitly permits any borderer.",
    "source": "Fierce p. 78",
    "masterId": "classFeatures-460"
  },
  {
    "classKey": "borderer",
    "className": "Borderer",
    "name": "Khitan Jungle Hunter Style",
    "levels": "2, 5, 11",
    "abilityType": "Alternative combat style",
    "description": "2: treated as having Alertness.\n5: +1 attack and damage against ANIMALS IN THE JUNGLE; also +1 to any TWO of Bluff, Listen, Sense Motive, Spot or Survival while in jungle. No schedule for changing the two selected skills is printed.\n11: Eagle Eye, ignoring prerequisites; use the existing feat's point-blank extension, not a new Spot bonus.",
    "requirements": "Optional 1E alternative: choose at borderer level 2 INSTEAD OF a standard style; cannot later change. No racial prerequisite. Core style FEAT benefits require light/no armour unless expressly excepted. Prerequisite waivers only as stated.",
    "source": "Fierce p. 78",
    "masterId": "classFeatures-461"
  },
  {
    "classKey": "borderer",
    "className": "Borderer",
    "name": "Khitan Unarmed Combat Style",
    "levels": "2, 5, 11",
    "abilityType": "Alternative combat style",
    "description": "2: treated as having Improved Unarmed Strike.\n5: Improved Grapple, ignoring prerequisites.\n11: Stunning Attack, ignoring prerequisites.\nKeep each feat's ordinary use limitations and actions; this style supplies no automatic extra unarmed attacks.",
    "requirements": "Optional 1E alternative: choose at borderer level 2 INSTEAD OF a standard style; cannot later change. No racial prerequisite. Core style FEAT benefits require light/no armour unless expressly excepted. Prerequisite waivers only as stated.",
    "source": "Fierce p. 78",
    "masterId": "classFeatures-462"
  },
  {
    "classKey": "borderer",
    "className": "Borderer",
    "name": "Kothic Skirmisher Combat Style",
    "levels": "2, 5, 11",
    "abilityType": "Alternative combat style",
    "description": "2: treated as having Mounted Combat.\n5: Mounted Archery, ignoring prerequisites.\n11: Ride-By Attack, ignoring prerequisites.\nThis mounted sequence is distinct from the unmounted Skirmisher Combat Style at row 286.",
    "requirements": "Optional 1E alternative: choose at borderer level 2 INSTEAD OF a standard style; cannot later change. No racial prerequisite. Core style FEAT benefits require light/no armour unless expressly excepted. Prerequisite waivers only as stated.",
    "source": "Fierce p. 78",
    "masterId": "classFeatures-463"
  },
  {
    "classKey": "borderer",
    "className": "Borderer",
    "name": "Nemedian Arbalester Combat Style",
    "levels": "2, 5, 11",
    "abilityType": "Alternative combat style",
    "description": "2: Precise Shot.\n5: Improved Critical when shooting a CROSSBOW OR ARBALEST.\n11: Improved Precise Shot. All grants expressly ignore prerequisites.\nUse Core feat effects. Unlike Nordheimer Ice Storm, this style does not explicitly override the Core Improved Critical special prohibition at seven barbarian levels; that prohibition is separate from its prerequisite list.",
    "requirements": "Optional 1E alternative: choose at borderer level 2 INSTEAD OF a standard style; cannot later change. No racial prerequisite. Core style FEAT benefits require light/no armour unless expressly excepted. Prerequisite waivers only as stated.",
    "source": "Fierce p. 78-79",
    "masterId": "classFeatures-464"
  },
  {
    "classKey": "borderer",
    "className": "Borderer",
    "name": "Nordheimer Ice Storm Combat Style",
    "levels": "2, 5, 11",
    "abilityType": "Alternative combat style",
    "description": "2: +1 Armour Piercing with a SWORD OR BATTLE AXE.\n5: Improved Sunder, ignoring prerequisites.\n11: Improved Critical with any SWORD OR AXE EXCEPT HATCHETS/THROWING AXES, ignoring prerequisites.\nSPECIAL: the whole style works in medium/heavy armour. Its critical benefit expressly remains with MORE THAN seven barbarian levels. Core 128 starts the prohibition at SEVEN; exactly seven is an unresolved wording gap.",
    "requirements": "Optional 1E alternative: choose at borderer level 2 INSTEAD OF a standard style; cannot later change. No racial prerequisite. Core style FEAT benefits require light/no armour unless expressly excepted. Prerequisite waivers only as stated. Explicit heavier-armour exception. Level-2 and level-11 weapon scopes differ.",
    "source": "Fierce p. 79",
    "masterId": "classFeatures-465"
  },
  {
    "classKey": "borderer",
    "className": "Borderer",
    "name": "Pictish Animal Hunter Style",
    "levels": "2, 5, 11",
    "abilityType": "Alternative combat style",
    "description": "2: treated as having Alertness.\n5: +1 attack and damage against ANIMALS, stacking with the printed Pict racial circumstance bonus if actually possessed. Also +1 to any TWO of Hide, Listen, Move Silently, Spot or Survival WHILE IN WOODS. No skill-reselection schedule is printed.\n11: Eagle Eye, ignoring prerequisites.\nThe animal attack bonus is not expressly woods-only. This grants no Pict racial traits to a homebrew character.",
    "requirements": "Optional 1E alternative: choose at borderer level 2 INSTEAD OF a standard style; cannot later change. No racial prerequisite. Core style FEAT benefits require light/no armour unless expressly excepted. Prerequisite waivers only as stated.",
    "source": "Fierce p. 79",
    "masterId": "classFeatures-466"
  },
  {
    "classKey": "borderer",
    "className": "Borderer",
    "name": "Pictish Stalking Cat Style",
    "levels": "2, 5, 11",
    "abilityType": "Alternative combat style",
    "description": "2: Sense Weakness.\n5: Sniper's Eye.\n11: Out of Thin Air. All grants ignore prerequisites.\nSense Weakness still needs its full-round study; Sniper's Eye still needs a qualifying point-blank target; Out of Thin Air reduces the sniping Hide penalty to -10 without removing the other sniping conditions. Existing feat entries retain their source gaps.",
    "requirements": "Optional 1E alternative: choose at borderer level 2 INSTEAD OF a standard style; cannot later change. No racial prerequisite. Core style FEAT benefits require light/no armour unless expressly excepted. Prerequisite waivers only as stated.",
    "source": "Fierce p. 79",
    "masterId": "classFeatures-467"
  },
  {
    "classKey": "borderer",
    "className": "Borderer",
    "name": "Skirmisher Combat Style",
    "levels": "2, 5, 11",
    "abilityType": "Alternative combat style",
    "description": "2: Dodge.\n5: Mobility.\n11: Spring Attack. All grants expressly ignore prerequisites.\nDEPENDENCY GAP: Spring Attack is named here but is not defined in the checked Core 2E text or current Feats tab. Do not substitute Shot on the Run or invent an action/attack sequence. The style itself grants no sneak-attack dice.",
    "requirements": "Optional 1E alternative: choose at borderer level 2 INSTEAD OF a standard style; cannot later change. No racial prerequisite. Core style FEAT benefits require light/no armour unless expressly excepted. Prerequisite waivers only as stated.",
    "source": "Fierce p. 79-80",
    "masterId": "classFeatures-468"
  },
  {
    "classKey": "borderer",
    "className": "Borderer",
    "name": "Black Kingdom Shield and Spear Combat Style",
    "levels": "2, 5, 11",
    "abilityType": "Alternative combat style",
    "description": "2: retain your shield's bonus to PARRY DEFENCE even when using it to disarm or attack opponents or their gear.\n5: Improved Disarm, ignoring prerequisites.\n11: Two-Weapon Defence, ignoring prerequisites.\nRetaining shield Parry does not grant automatic Dodge, extra attacks or additional shield bonuses. Use Core Two-Weapon Defence's attack-sacrifice procedure.",
    "requirements": "Optional 1E alternative: choose at borderer level 2 INSTEAD OF a standard style; cannot later change. No racial prerequisite. Core style FEAT benefits require light/no armour unless expressly excepted. Prerequisite waivers only as stated.",
    "source": "Fierce p. 80",
    "masterId": "classFeatures-469"
  },
  {
    "classKey": "borderer",
    "className": "Borderer",
    "name": "Southern Islander Javelin Combat Style",
    "levels": "2, 5, 11",
    "abilityType": "Alternative combat style",
    "description": "2: treated as having Point Blank Shot.\n5: treated as having Far Shot.\n11: Eagle Eye, ignoring prerequisites.\nEagle Eye extends point-blank abilities to 60 feet; it does not independently increase weapon range increments. The text does not expressly waive prerequisites at levels 2 or 5.",
    "requirements": "Optional 1E alternative: choose at borderer level 2 INSTEAD OF a standard style; cannot later change. No racial prerequisite. Core style FEAT benefits require light/no armour unless expressly excepted. Prerequisite waivers only as stated.",
    "source": "Fierce p. 80",
    "masterId": "classFeatures-470"
  },
  {
    "classKey": "borderer",
    "className": "Borderer",
    "name": "Swift Strider Style",
    "levels": "2, 5, 11",
    "abilityType": "Alternative combat style",
    "description": "2: Run, ignoring prerequisites.\n5: base speed increases by five feet per round.\n11: base speed increases another five feet, for TEN FEET TOTAL additional movement per round.\nNo new running multiplier, terrain exemption or immunity to travel fatigue is printed.",
    "requirements": "Optional 1E alternative: choose at borderer level 2 INSTEAD OF a standard style; cannot later change. No racial prerequisite. Core style FEAT benefits require light/no armour unless expressly excepted. Prerequisite waivers only as stated.",
    "source": "Fierce p. 80",
    "masterId": "classFeatures-471"
  },
  {
    "classKey": "borderer",
    "className": "Borderer",
    "name": "Turanian Slave Taker Style",
    "levels": "2, 5, 11",
    "abilityType": "Alternative combat style",
    "description": "2: remove the usual -4 attack penalty when striking for nonlethal damage.\n5: +2 nonlethal damage against flat-footed foes or foes denied their Dexterity bonus for any reason.\n11: +4 to HEAL checks; stacks with Skill Focus (Heal) and Self-Sufficient.\nUnlike Darfari Subdual, the level-11 benefit does not raise the damage bonus to +4. No race or homebrew social institution is required.",
    "requirements": "Optional 1E alternative: choose at borderer level 2 INSTEAD OF a standard style; cannot later change. No racial prerequisite. Core style FEAT benefits require light/no armour unless expressly excepted. Prerequisite waivers only as stated.",
    "source": "Fierce p. 81",
    "masterId": "classFeatures-472"
  },
  {
    "classKey": "borderer",
    "className": "Borderer",
    "name": "Vendhyan Hillman Fighter Combat Style",
    "levels": "2, 5, 11",
    "abilityType": "Alternative combat style",
    "description": "2, Killing Rage: when attacking HIMELIAN HILLMEN, increase the weapon's critical MULTIPLIER by one (x3 to x4).\n5, Deadly Familiarity: against that group, extend threat range by +1 after other changes, including Improved Critical (19-20 becomes 18-20).\n11, Implacable Foe: +2 SAVING THROWS against mind-affecting spells, skill checks, spell-like effects or supernatural abilities used to stop your war. This grants no save where none normally exists.",
    "requirements": "Optional 1E alternative: choose at borderer level 2 INSTEAD OF a standard style; cannot later change. No racial prerequisite. Core style FEAT benefits require light/no armour unless expressly excepted. Prerequisite waivers only as stated. Homebrew dependency: the target group needs an explicit campaign equivalent; do not replace it automatically with any foe or all hill dwellers.",
    "source": "Fierce p. 81",
    "masterId": "classFeatures-473"
  },
  {
    "classKey": "borderer",
    "className": "Borderer",
    "name": "Vendhyan Voyager Style",
    "levels": "2, 5, 11",
    "abilityType": "Alternative combat style",
    "description": "2, Tireless Voyager: walk 12 hours before forced-march checks. Thereafter Constitution DC 10 +1 per hour beyond the first. The text leaves \"first\" unclear: first total walking hour or first forced-march hour. Flag that DC anchor for a GM ruling; retain Core 216 consequences for failed forced marching.\n5: +4 INSIGHT to Knowledge (geography) and Knowledge (nature).\n11, Guiding Star: cannot get lost with a particular destination in mind; always knows north. This gives no travel-speed or obstacle bypass.",
    "requirements": "Optional 1E alternative: choose at borderer level 2 INSTEAD OF a standard style; cannot later change. No racial prerequisite. Core style FEAT benefits require light/no armour unless expressly excepted. Prerequisite waivers only as stated.",
    "source": "Fierce p. 81",
    "masterId": "classFeatures-474"
  },
  {
    "classKey": "borderer",
    "className": "Borderer",
    "name": "Westermarck Sniper Combat Style",
    "levels": "2, 5, 11",
    "abilityType": "Alternative combat style",
    "description": "2: treated as having Point Blank Shot.\n5: Sniper's Eye, ignoring prerequisites.\n11: Eagle Eye, ignoring prerequisites.\nThis differs from Bossonian Sniper: it grants no separate level-5 +1 attack/damage bonus. Eagle Eye extends point-blank range to 60 feet while Sniper's Eye still requires a flat-footed target or one denied Dexterity.",
    "requirements": "Optional 1E alternative: choose at borderer level 2 INSTEAD OF a standard style; cannot later change. No racial prerequisite. Core style FEAT benefits require light/no armour unless expressly excepted. Prerequisite waivers only as stated.",
    "source": "Fierce p. 81",
    "masterId": "classFeatures-475"
  },
  {
    "classKey": "borderer",
    "className": "Borderer",
    "name": "Zaheemi Light Cavalry Style",
    "levels": "2, 5, 11",
    "abilityType": "Alternative combat style",
    "description": "2: Mounted Archery.\n5: Skill Focus (Ride).\n11: Far Shot.\nAll three grants ignore prerequisites. The style does not separately grant Mounted Combat, a mount, regional weapon proficiency or improved mount statistics.",
    "requirements": "Optional 1E alternative: choose at borderer level 2 INSTEAD OF a standard style; cannot later change. No racial prerequisite. Core style FEAT benefits require light/no armour unless expressly excepted. Prerequisite waivers only as stated.",
    "source": "Fierce p. 81",
    "masterId": "classFeatures-476"
  },
  {
    "classKey": "borderer",
    "className": "Borderer",
    "name": "Zembabwan Blowpipe Ambush Style",
    "levels": "2, 5, 11",
    "abilityType": "Alternative combat style",
    "description": "2: Poison Use.\n5: Sniper's Eye.\n11: Precise Shot. All grants ignore prerequisites.\nThe blowpipe statistics and minimum-damage sidebar are separate equipment/combat material; this style grants no blowpipe proficiency, automatic poison supply or poison-harvesting procedure. Do not copy the sidebar's 1E minimum-damage treatment over the 2E baseline.",
    "requirements": "Optional 1E alternative: choose at borderer level 2 INSTEAD OF a standard style; cannot later change. No racial prerequisite. Core style FEAT benefits require light/no armour unless expressly excepted. Prerequisite waivers only as stated.",
    "source": "Fierce p. 81-82",
    "masterId": "classFeatures-477"
  }
];

export const CONAN_SORCERY_STYLES = [
  "Cosmic Sorcery",
  "Counterspells",
  "Curses",
  "Divination",
  "Fire Magic",
  "Frost Magic",
  "Hedge Magic",
  "Hypnotism",
  "Immortality",
  "Nature Magic",
  "Necromancy",
  "Oriental Magic",
  "Prestidigitation",
  "Sea Witchery",
  "Serpent Magic",
  "Summoning",
  "Weather Witching"
];

export const CONAN_DRUM_FEATS = [
  "Carried with the Wind",
  "Drums of Fear",
  "Drums of Valusia",
  "Drums of War",
  "Drums of Zogar Sag",
  "Drums of the Altar",
  "Drums of the Dusk",
  "Drums of the Fire",
  "Drums of the Hunt",
  "Drums of the Serpent",
  "Gather the Tribe"
];
