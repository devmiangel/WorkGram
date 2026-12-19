/**
 * Pide al navegador que no borre los datos por su cuenta. Se llama en el primer uso;
 * si ya está concedido no vuelve a preguntar. Devuelve si el almacenamiento es persistente.
 */
export async function requestPersistentStorage(
  storage: Pick<StorageManager, 'persist' | 'persisted'> | undefined = globalThis.navigator
    ?.storage,
): Promise<boolean> {
  if (!storage?.persist) return false;
  if (await storage.persisted()) return true;
  return storage.persist();
}
