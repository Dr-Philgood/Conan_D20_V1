// Class feature description parser and generated master-workbook lookup.
import { CONAN_CLASS_FEATURES, CONAN_CLASS_OPTIONS } from "./generated-master-data.mjs";

const CLASS_LABELS = CONAN_CLASS_OPTIONS;

const NOISE_HEADINGS = new Set([
  "Adventures",
  "Characteristics",
  "Religion",
  "Game Rule Information",
  "Abilities",
  "Hit Die",
  "Class Skills",
  "Skill Points at 1st Level",
  "Skill Points at Each Additional Level",
  "Class Features",
  "Level",
  "Special",
  "Normal",
  "Benefit",
  "Prerequisite",
  "Prerequisites",
  "Condition",
  "Surface"
]);

let cachedDescriptions = null;

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function cleanSourceText(text) {
  return String(text ?? "")
    .replaceAll("\uFEFF", "")
    .replaceAll("Ã¢â‚¬â„¢", "'")
    .replaceAll("Ã¢â‚¬Ëœ", "'")
    .replaceAll("Ã¢â‚¬Å“", "\"")
    .replaceAll("Ã¢â‚¬\u009d", "\"")
    .replaceAll("Ã¢â‚¬â€œ", "-")
    .replaceAll("Ã¢â‚¬â€", "-")
    .replaceAll("Ãƒâ€”", "x")
    .replaceAll("Ã‚Â½", "1/2")
    .replaceAll("Â½", "1/2")
    .replaceAll("â€™", "'")
    .replaceAll("’", "'")
    .replaceAll("‘", "'")
    .replaceAll("“", "\"")
    .replaceAll("”", "\"")
    .replaceAll("â€“", "-")
    .replaceAll("â€”", "-")
    .replaceAll("Confi dence", "Confidence")
    .replaceAll("Unfl inching", "Unflinching")
    .replaceAll("Refl exive", "Reflexive")
    .replaceAll("Refl exes", "Reflexes")
    .replace(/\r/g, "");
}

export function classAbilityHTML(text) {
  const escaped = String(text ?? "")
    .trim()
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

  return escaped
    ? escaped
      .split(/\n\s*\n/)
      .filter(Boolean)
      .map((paragraph) => `<p>${paragraph.replace(/\n/g, "<br>")}</p>`)
      .join("\n")
    : "";
}

function normalizeDescription(text) {
  return cleanSourceText(text)
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line && !/^\d+$/.test(line) && line !== "Classes")
    .join("\n")
    .replace(/\n(?=[a-z,;)])/g, " ")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function normalizeClassFeatureName(name) {
  return cleanSourceText(name)
    .replace(/^["']+/, "")
    .replace(/\bPP\b/gi, "Power Points")
    .replace(/^\d+\s+(?=Power Points?\b)/i, "")
    .replace(/\([^)]*\)/g, "")
    .replace(/^second /i, "2nd ")
    .replace(/^greater crimson mist$/i, "Crimson Mist")
    .replace(/^martial disciple$/i, "Martial Discipline")
    .replace(/\b[IVX]+$/i, "")
    .replace(/\b\d+(?:st|nd|rd|th)\b/gi, "")
    .replace(/\b\d+\/day\b/gi, "")
    .replace(/\+\d+(?:d\d+)?(?:\/\+\d+d\d+)?/gi, "")
    .replace(/\d+\/-/g, "")
    .replace(/\bno penalty\b/gi, "")
    .replace(/\bdouble threat range\b/gi, "")
    .replace(/\btriple threat range\b/gi, "")
    .replace(/\bfull speed\b/gi, "")
    .replace(/\bfast movement\b/gi, "")
    .replace(/\bmounts\b/gi, "")
    .replace(/\badditional attack\b/gi, "")
    .replace(/\bstun, blood & slaughter\b/gi, "")
    .replace(/\bfear\b/gi, "")
    .replace(/\btriple\b|\bquadruple\b|\bquintuple\b/gi, "")
    .replace(/\bbonus feats\b/gi, "Bonus Feat")
    .replace(/\bscholar backgrounds\b/gi, "Scholar Background")
    .replace(/^classes\s+/i, "")
    .replace(/^spell\s+/i, "")
    .replace(/^many paths, all warriors\s+/i, "")
    .replace(/^the\s+/i, "")
    .replace(/\s+/g, " ")
    .replace(/[-,]+$/g, "")
    .trim()
    .toLowerCase();
}

function findClassSection(text, label) {
  if (label === "Martial Disciple") {
    const start = text.search(/Class Features\s+All of the following are class features of the martial\s+disciple/i);
    return start === -1 ? "" : text.slice(start);
  }

  if (label === "Temptress") {
    const start = text.search(/Class Features\s+All of the following are class features of the temptress/i);
    const end = text.search(/\nThief\n/);
    return start === -1 ? "" : text.slice(start, end === -1 ? undefined : end);
  }

  const heading = new RegExp(`^(?:The\\s+)?${escapeRegex(label)}$`, "m");
  const match = text.match(heading);
  if (!match) return "";

  const start = match.index;
  const rest = text.slice(start + match[0].length);
  const next = Object.values(CLASS_LABELS)
    .filter((other) => other !== label && other !== "Martial Disciple")
    .map((other) => {
      const nextMatch = rest.match(new RegExp(`\\n(?:The\\s+)?${escapeRegex(other)}\\n`));
      return nextMatch ? start + match[0].length + nextMatch.index + 1 : -1;
    })
    .filter((index) => index > start)
    .sort((a, b) => a - b)[0];

  return text.slice(start, next ?? undefined);
}

function parseFeatureDescriptions(section) {
  const featureIndex = section.indexOf("Class Features");
  const body = featureIndex === -1 ? section : section.slice(featureIndex);
  const headingPattern = /(?:^|\n)([+A-Z][A-Za-z0-9+'?,&\/\- ]{1,90}(?:\n[A-Z][A-Za-z0-9+'?,&\/\- ]{1,50})?):\s*/g;
  const starts = [];

  for (const match of body.matchAll(headingPattern)) {
    const name = match[1].replace(/\s+/g, " ").trim();
    if (NOISE_HEADINGS.has(name)) continue;
    if (/^(Skill Points|Base Attack|Fort Save|Ref Save|Will Save|Magic Attack|Dodge Bonus|Parry Bonus)$/i.test(name)) continue;
    starts.push({
      name,
      index: match.index + (match[0].startsWith("\n") ? 1 : 0),
      bodyStart: match.index + match[0].length
    });
  }

  const entries = {};
  for (let index = 0; index < starts.length; index += 1) {
    const current = starts[index];
    const next = starts[index + 1];
    const description = normalizeDescription(body.slice(current.bodyStart, next?.index));
    if (description && description.length > 20) entries[normalizeClassFeatureName(current.name)] = classAbilityHTML(description);
  }

  return entries;
}

export function parseClassFeatureDescriptions(sourceText) {
  const text = cleanSourceText(sourceText);
  return Object.fromEntries(
    Object.entries(CLASS_LABELS).map(([classKey, label]) => [
      classKey,
      parseFeatureDescriptions(findClassSection(text, label))
    ])
  );
}

// The workbook sometimes abbreviates a multi-stage ability in its class table.
const progressionAliases = {
  borderer: {
    "third favoured terrain": "favoured terrain", "fourth favoured terrain": "favoured terrain",
    "zingarian sneak attack style": "zingaran sneak attack combat style", "zingarian whip style": "zingaran whip style"
  },
  martialDisciple: { "improved martial discipline": "martial discipline", "greater martial discipline": "martial discipline" },
  scholar: { background: "scholar background" },
  temptress: { "improved secret art": "secret art", "advanced secret art": "secret art" },
  thief: { "eyes of the cat": "light-footed" },
  merchantPrince: { contact: "contacts" }
};

function printedName(name) {
  return String(name ?? "").trim().replace(/^["']+/, "").replace(/[–—−]/g, "-")
    .replace(/[’‘]/g, "'").replace(/\s+/g, " ").toLowerCase();
}

function addName(index, name, feature) {
  if (!name) return;
  const matches = index.get(name) ?? [];
  if (!matches.includes(feature)) matches.push(feature);
  index.set(name, matches);
}

const classIndexes = new Map();
for (const feature of CONAN_CLASS_FEATURES) {
  const classKey = feature.classKey === "paramountChiefChiefOfChiefs" ? "paramountChief" : feature.classKey;
  const index = classIndexes.get(classKey) ?? { exact: new Map(), general: new Map() };
  classIndexes.set(classKey, index);
  const labels = [feature.name, ...(feature.aliases ?? []), ...feature.name.split(/\s*[;/]\s*/)];
  // The selection menus shorten labels such as "Formation Combat - Heavy Cavalry".
  const choice = feature.name.match(/^(?:Formation Combat|Combat Style|Social Ability(?: Alternative)?|Special Regional Feature|Special Ability|Secret Art Path|Background|Monastic Meditation|Self-Defence)\s*(?:-|:)\s*(.+)$/i);
  if (choice) labels.push(choice[1]);
  if (classKey === "borderer" && feature.name.endsWith(" Combat Style")) {
    labels.push(feature.name.replace(/ Combat Style$/, ""), feature.name.replace(/ Combat Style$/, " Style"));
  }
  if (classKey === "martialDisciple") {
    const discipline = feature.name.match(/^(.+?) Discipline - (.+)$/);
    if (discipline) labels.push(discipline[1], discipline[2]);
  }
  for (const label of labels) {
    addName(index.exact, printedName(label), feature);
    addName(index.general, normalizeClassFeatureName(label), feature);
  }
}

/** Resolve the class's own record, keeping distinct ranks and same-named abilities apart. */
export function findClassAbility(classKey, progressionName, level) {
  const index = classIndexes.get(classKey === "paramountChiefChiefOfChiefs" ? "paramountChief" : classKey);
  if (!index) return undefined;
  const normalized = normalizeClassFeatureName(progressionName);
  const matches = index.exact.get(printedName(progressionName))
    ?? index.general.get(progressionAliases[classKey]?.[normalized] ?? normalized);
  if (matches?.length > 1 && level !== undefined) {
    const atLevel = matches.find(f => (f.levels.match(/\d+/g) ?? []).includes(String(level)));
    if (atLevel) return atLevel;
  }
  return matches?.[0];
}

export async function loadClassFeatureDescriptions() {
  if (cachedDescriptions) return cachedDescriptions;

  cachedDescriptions = {};
  for (const feature of CONAN_CLASS_FEATURES) {
    const classKey = feature.classKey;
    const aliases = [feature.name, ...String(feature.name).split(/\s*(?:\/|;)\s*/)]
      .map((name) => normalizeClassFeatureName(name))
      .filter(Boolean);
    if (!classKey || !aliases.length || !feature.description) continue;
    cachedDescriptions[classKey] ??= {};
    for (const alias of aliases) cachedDescriptions[classKey][alias] ??= classAbilityHTML(feature.description);
  }

  return cachedDescriptions;
}

export function getClassFeatureDescription(descriptions, classKey, featureName, level) {
  const record = findClassAbility(classKey, featureName, level);
  if (record) return classAbilityHTML(record.description);
  const key = normalizeClassFeatureName(featureName);
  return descriptions?.[classKey]?.[key] ?? "";
}
