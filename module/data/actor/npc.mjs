// NPC actor data model.
// NPCs currently share the same schema as player characters so rules and sheet
// calculations can run through one actor document implementation.
import { createActorSchema } from "../common.mjs";
import { migrateOriginLanguageNames } from "../origin-names.mjs";

export class ConanNpcData extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    return createActorSchema();
  }

  static migrateData(source) {
    return super.migrateData(migrateOriginLanguageNames(source));
  }
}
