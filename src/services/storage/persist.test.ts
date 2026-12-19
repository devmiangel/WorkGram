import { describe, expect, it, vi } from 'vitest';
import { requestPersistentStorage } from './persist';

const storage = (persisted: boolean, grants = true) => ({
  persisted: vi.fn().mockResolvedValue(persisted),
  persist: vi.fn().mockResolvedValue(grants),
});

describe('requestPersistentStorage', () => {
  it('lo pide si todavía no es persistente', async () => {
    const fake = storage(false);

    expect(await requestPersistentStorage(fake)).toBe(true);
    expect(fake.persist).toHaveBeenCalledOnce();
  });

  it('no vuelve a pedirlo si ya lo es', async () => {
    const fake = storage(true);

    expect(await requestPersistentStorage(fake)).toBe(true);
    expect(fake.persist).not.toHaveBeenCalled();
  });

  it('informa si el navegador lo niega', async () => {
    expect(await requestPersistentStorage(storage(false, false))).toBe(false);
  });

  it('no falla si el navegador no lo soporta', async () => {
    expect(await requestPersistentStorage({} as StorageManager)).toBe(false);
  });
});
