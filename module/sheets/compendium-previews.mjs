// Show a short piece of the entry's rules in Foundry's existing draggable directory row.
function previewText(html) {
  if (!html) return "";
  const template = document.createElement("template");
  template.innerHTML = html;
  const content = template.content;
  content.querySelectorAll(".secret, [hidden], script, style").forEach(node => node.remove());
  const paragraphs = [...content.querySelectorAll("p")];
  const preferred = paragraphs.find(p => /^(description|rules \/ description|game rules|game effect|effect \/ rules|primary effect)$/i
    .test(p.firstElementChild?.matches("strong") ? p.firstElementChild.textContent.trim() : ""));
  let text;
  if (preferred) {
    preferred.firstElementChild.remove();
    text = preferred.textContent;
  } else {
    text = paragraphs.length
      ? paragraphs.map(p => p.textContent.trim()).filter(p => !p.startsWith("Equipment index ·")).join(" ")
      : content.textContent;
  }
  text = text.replace(/\s+/g, " ").trim();
  if (text.length <= 170) return text;
  return (text.slice(0, 167).replace(/\s+\S*$/, "") || text.slice(0, 167)) + "…";
}

export async function showCompendiumPreviews(app, element) {
  const pack = app.collection;
  if (pack?.documentName !== "Item" || !pack.collection.startsWith("conan.")) return;
  if (!pack.testUserPermission(game.user, "OBSERVER")) return;
  const rows = element.querySelectorAll("[data-entry-id], [data-document-id]");
  if (!rows.length) return;
  const index = await pack.getIndex({fields: ["system.description", "system.benefit", "system.category"]});
  for (const row of rows) {
    const entry = index.get(row.dataset.entryId || row.dataset.documentId);
    if (!entry) continue;
    const name = row.querySelector(".entry-name, .document-name") ?? row.querySelector("[data-action='activateEntry']");
    if (!name) continue;
    const link = name.querySelector("[data-action='activateEntry'], a") ?? name;
    const summaryId = `${app.id}-summary-${entry._id}`;
    const describedBy = new Set((link.getAttribute("aria-describedby") ?? "").split(/\s+/).filter(Boolean));
    const system = entry.system ?? {};
    const summary = (entry.type === "feat" && previewText(system.benefit)) || previewText(system.description) || system.category;
    const previous = name.querySelector(".conan-entry-summary");
    if (!summary) {
      previous?.remove();
      describedBy.delete(summaryId);
      if (describedBy.size) link.setAttribute("aria-describedby", [...describedBy].join(" "));
      else link.removeAttribute("aria-describedby");
      name.classList.remove("conan-entry-with-summary");
      row.classList.remove("conan-compendium-row");
      continue;
    }
    const snippet = previous ?? document.createElement("small");
    snippet.className = "conan-entry-summary";
    snippet.id = summaryId;
    snippet.setAttribute("aria-hidden", "true");
    snippet.textContent = summary;
    describedBy.add(summaryId);
    link.setAttribute("aria-describedby", [...describedBy].join(" "));
    name.classList.add("conan-entry-with-summary");
    row.classList.add("conan-compendium-row");
    if (!previous) link.append(snippet);
  }
}
