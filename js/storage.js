// storage.js — leitura/escrita persistente com fallback em memória
// Se o localStorage estiver indisponível (ex: preview em sandbox, modo privado
// muito restrito, ou aberto via file:// em alguns navegadores), as preferências
// deixam de ser persistidas entre sessões, mas o site continua funcionando
// normalmente durante a sessão atual.

const memoryStore = {};
let localStorageAvailable = true;

try {
  const testKey = "__bp_storage_test__";
  localStorage.setItem(testKey, "1");
  localStorage.removeItem(testKey);
} catch (e) {
  localStorageAvailable = false;
}

export function getItem(key, fallback = null) {
  if (localStorageAvailable) {
    try {
      const value = localStorage.getItem(key);
      return value === null ? fallback : value;
    } catch (e) {
      // segue para o fallback em memória
    }
  }
  return key in memoryStore ? memoryStore[key] : fallback;
}

export function setItem(key, value) {
  memoryStore[key] = value;
  if (localStorageAvailable) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      // ignora — já guardado em memória
    }
  }
}

export function isPersistent() {
  return localStorageAvailable;
}
