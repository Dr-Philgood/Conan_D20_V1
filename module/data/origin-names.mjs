import { CONAN_CLASS_FEATURES, CONAN_LANGUAGES, CONAN_ORIGINS } from "./generated-master-data.mjs";

function catalogueNames(records) {
  const names = new Map();
  for (const record of records) {
    for (const alias of record.aliases ?? []) names.set(alias, record);
  }
  // A current name takes precedence if a historical label is ever reused.
  for (const record of records) names.set(record.name, record);
  return names;
}

const origins = catalogueNames(CONAN_ORIGINS);
const languages = catalogueNames(CONAN_LANGUAGES);
const nobleFeaturesByCountry = new Map(CONAN_CLASS_FEATURES
  .filter(feature => feature.classKey === "noble" && feature.legacyCountry)
  .map(feature => [feature.legacyCountry, feature.name]));

export function currentClassFeatureName(name, type) {
  if (type !== "Noble feature" && type !== "Class feature") return name;
  const match = /^Special Regional Feature\s*[-–—]\s*(.+)$/u.exec(name);
  return nobleFeaturesByCountry.get(match?.[1]) ?? name;
}

export function findRegionalOrigin(name) {
  return origins.get(name);
}

export function currentLanguageName(name) {
  return languages.get(name)?.name ?? name;
}

// Foundry calls this with both full system data and partial updates.
export function migrateOriginLanguageNames(source) {
  const details = source?.details;
  if (details?.race) {
    const known = findRegionalOrigin(details.race);
    if (known) details.race = known.name;
  }
  if (details?.primaryLanguage) details.primaryLanguage = currentLanguageName(details.primaryLanguage);
  const rows = source?.social?.languages;
  if (rows && typeof rows === "object") {
    for (const row of Object.values(rows)) {
      if (row?.name) row.name = currentLanguageName(row.name);
    }
  }
  return source;
}

export function migrateRegionalNames(source) {
  migrateOriginLanguageNames(source);
  for (const row of Object.values(source?.feats ?? {})) {
    if (row?.name) row.name = currentClassFeatureName(row.name, row.type);
  }
  return source;
}
