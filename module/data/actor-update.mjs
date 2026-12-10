// Sheet forms can submit an ArrayField as a complete replacement or as indexed
// changes. Preview the latter against the current source before evaluating grants.
const relevantFields = new Set(["classes", "feats", "abilitySettings", "details"]);
const arrayFields = new Set(["classes", "feats", "choices", "adjustments"]);
const isIndex = key => /^(0|[1-9]\d*)$/.test(key);

function patchField(before, update, field) {
  if (update === null || typeof update !== "object" || Array.isArray(update)) return update;
  const array = Array.isArray(before) || arrayFields.has(field);
  const result = array ? [...(Array.isArray(before) ? before : [])] : { ...before };
  const removed = [];
  for (const [key, value] of Object.entries(update)) {
    if (key.startsWith("-=")) {
      const target = key.slice(2);
      if (array && isIndex(target)) removed.push(Number(target));
      else if (!array) delete result[target];
    } else if ((!array || isIndex(key)) && !["__proto__", "constructor", "prototype"].includes(key)) {
      result[key] = patchField(result[key], value, key);
    }
  }
  // Indexes in one form submission all refer to the original rows.
  for (const index of removed.sort((a, b) => b - a)) result.splice(index, 1);
  return result;
}

export function prospectiveAbilitySystem(before, patch) {
  const result = { ...before };
  for (const field of relevantFields) {
    if (Object.hasOwn(patch, field)) result[field] = patchField(before[field], patch[field], field);
  }
  return result;
}
