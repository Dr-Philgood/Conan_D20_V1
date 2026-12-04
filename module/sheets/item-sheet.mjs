// Item sheet controller.
// Chooses the right item template and supplies config/system data to Handlebars.
import { CONAN } from "../config.mjs";

export class ConanItemSheet extends ItemSheet {
  static get defaultOptions() {
    // Basic window sizing and CSS classes for all Conan item sheets.
    return foundry.utils.mergeObject(super.defaultOptions, {
      classes: ["conan", "sheet", "item"],
      width: 520,
      height: 520,
      resizable: true,
      submitOnChange: true,
      submitOnClose: true,
      closeOnSubmit: false
    });
  }

  get template() {
    return `systems/conan/templates/item/${this.item.type}-sheet.hbs`;
  }

  async getData(options = {}) {
    const context = await super.getData(options);
    const item = this.item.toObject();
    const enrich = (value) => foundry.applications.ux.TextEditor.implementation.enrichHTML(value ?? "", {
      secrets: this.item.isOwner,
      relativeTo: this.item
    });
    const additionalRules = [];
    for (const [field, label] of Object.entries({
      benefit: "Benefit", normal: "Normal", special: "Special", requirements: "Requirements", notes: "Notes"
    })) {
      if (!(field in item.system) || (!item.system[field] && !context.editable)) continue;
      additionalRules.push({ label, path: `system.${field}`, content: await enrich(item.system[field]) });
    }
    return {
      ...context,
      config: CONAN,
      item,
      system: item.system,
      showDescription: context.editable || Boolean(item.system.description),
      description: await enrich(item.system.description),
      additionalRules
    };
  }
}
