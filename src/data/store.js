import { initialSeedData } from "./seed";

function createFreshStore() {
  return structuredClone(initialSeedData);
}

export function getStore() {
  if (!globalThis.__vendoraStore) {
    globalThis.__vendoraStore = createFreshStore();
  }
  return globalThis.__vendoraStore;
}

export function resetStore() {
  globalThis.__vendoraStore = createFreshStore();
  return globalThis.__vendoraStore;
}

