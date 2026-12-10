// System bootstrap: register documents, sheets, helpers, and shared templates.
import { CONAN } from "./module/config.mjs";
import { ConanCharacterData } from "./module/data/actor/character.mjs";
import { ConanNpcData } from "./module/data/actor/npc.mjs";
import { ConanWeaponData } from "./module/data/item/weapon.mjs";
import { ConanArmorData } from "./module/data/item/armor.mjs";
import { ConanGearData } from "./module/data/item/gear.mjs";
import { ConanSorceryData } from "./module/data/item/sorcery.mjs";
import { ConanFeatData } from "./module/data/item/feat.mjs";
import { ConanOptionData } from "./module/data/item/option.mjs";
import { ConanActor } from "./module/documents/actor.mjs";
import { ConanItem } from "./module/documents/item.mjs";
import { ConanActorSheet } from "./module/sheets/actor-sheet.mjs";
import { ConanItemSheet } from "./module/sheets/item-sheet.mjs";
import { showCompendiumPreviews } from "./module/sheets/compendium-previews.mjs";
import { groupEquipmentPacks } from "./module/compendium-folders.mjs";

Hooks.once("ready", () => {
  groupEquipmentPacks().catch(error => console.error("Conan | Could not group the equipment compendiums", error));
});

Hooks.on("renderCompendium", (app, element) => {
  showCompendiumPreviews(app, element).catch(error => console.error("Conan | Compendium preview", error));
});

Hooks.once("init", async () => {
  console.log("Conan | Initializing system");
  game.settings.register("conan", "equipmentPacksGrouped", {
    scope: "world", config: false, type: Boolean, default: false
  });

  // Expose static system configuration for sheets, documents, and macros.
  CONFIG.CONAN = CONAN;

  // Replace core Actor and Item documents with Conan-specific subclasses.
  CONFIG.Actor.documentClass = ConanActor;
  CONFIG.Item.documentClass = ConanItem;

  // Register TypeDataModel schemas for each actor type.
  CONFIG.Actor.dataModels = {
    character: ConanCharacterData,
    npc: ConanNpcData
  };

  // Register TypeDataModel schemas for each item type.
  CONFIG.Item.dataModels = {
    weapon: ConanWeaponData,
    armor: ConanArmorData,
    gear: ConanGearData,
    sorcery: ConanSorceryData,
    feat: ConanFeatData,
    option: ConanOptionData
  };

  // Tell Foundry which actor values can be bound to token resource bars.
  CONFIG.Actor.trackableAttributes = {
    character: {
      bar: ["combat.hp"],
      value: ["details.level"]
    },
    npc: {
      bar: ["combat.hp"],
      value: ["details.level"]
    }
  };

  // Preload shared templates before any actor sheet is rendered.
  await loadTemplates([
    "systems/conan/templates/item/partials/header.hbs",
    "systems/conan/templates/item/partials/rules-field.hbs",
    "systems/conan/templates/actor/partials/character-overview.hbs",
    "systems/conan/templates/actor/partials/character-skills.hbs",
    "systems/conan/templates/actor/partials/class-rows.hbs",
    "systems/conan/templates/actor/partials/conditions-tab.hbs",
    "systems/conan/templates/actor/partials/overview-tab.hbs",
    "systems/conan/templates/actor/partials/point-buy-panel.hbs",
    "systems/conan/templates/actor/partials/sorcery-tab.hbs",
    "systems/conan/templates/actor/partials/feats-tab.hbs",
    "systems/conan/templates/actor/partials/ability-row.hbs",
    "systems/conan/templates/actor/partials/manual-combat-feats.hbs",
    "systems/conan/templates/actor/partials/social-tab.hbs",
    "systems/conan/templates/actor/partials/movement-panel.hbs",
    "systems/conan/templates/actor/partials/master-character-options.hbs",
    "systems/conan/templates/actor/partials/extended-custom-skills.hbs"
  ]);
  Handlebars.registerHelper("eq", (a, b) => a === b);
  Handlebars.registerHelper("concat", (...args) => args.slice(0, -1).join(""));
  // Render a simple numeric input from templates without repeating markup.
  Handlebars.registerHelper("numberInput", (value, options) => {
    const { name = "", step = "1", min = "", max = "" } = options.hash;
    return new Handlebars.SafeString(
      `<input type="number" name="${name}" value="${value ?? 0}" step="${step}" min="${min}" max="${max}">`
    );
  });

  // Replace the core sheets with the Conan actor and item sheets.
  Actors.unregisterSheet("core", ActorSheet);
  Items.unregisterSheet("core", ItemSheet);

  Actors.registerSheet("conan", ConanActorSheet, {
    makeDefault: true,
    types: ["character", "npc"],
    label: "CONAN.SystemName"
  });

  Items.registerSheet("conan", ConanItemSheet, {
    makeDefault: true,
    types: ["weapon", "armor", "gear", "sorcery", "feat", "option"],
    label: "CONAN.SystemName"
  });

});
