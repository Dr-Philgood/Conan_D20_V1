// Existing worlds may already have saved locations for the system's packs.
export async function groupEquipmentPacks() {
  if (!game.user.isActiveGM || game.settings.get("conan", "equipmentPacksGrouped")) return;

  const definition = Array.from(game.system.packFolders).find(entry => entry.name === "Equipment");
  const packs = Array.from(definition.packs, name => game.packs.get(`conan.${name}`, {strict: true}));
  const folders = game.packs.folders;
  // Reuse a top-level Equipment folder or the default under Foundry's system folder.
  const folder = folders.find(folder => folder.name === definition.name && !folder.folder)
    ?? folders.find(folder => folder.name === definition.name && folder.folder?.name === game.system.title)
    ?? await foundry.documents.Folder.create({name: definition.name, type: "Compendium", sorting: definition.sorting});

  // Each move updates shared world configuration. Await it before moving the next pack.
  for (const pack of packs) {
    if (pack.folder?.id !== folder.id) await pack.setFolder(folder);
  }
  await game.settings.set("conan", "equipmentPacksGrouped", true);
}
