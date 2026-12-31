
const DATA_STORAGE_KEY = 'gym-management-demo-v1';
const SESSION_STORAGE_KEY = 'gym-management-demo-session-v1';

function getBrowserStorage(storageName) {
  try {
    return typeof window !== 'undefined'
      ? window[storageName]
      : null;
  } catch {
    return null;
  }
}

function createEmptyState() {
  return {
    version: 1,
    accounts: []
  };
}

export function loadDemoState() {
  try {
    const storage = getBrowserStorage('localStorage');
    const savedData = storage?.getItem(DATA_STORAGE_KEY);

    if (!savedData) {
      return createEmptyState();
    }

    const parsedData = JSON.parse(savedData);

    if (!parsedData || !Array.isArray(parsedData.accounts)) {
      return createEmptyState();
    }

    return {
      version: 1,
      accounts: parsedData.accounts
    };
  } catch (error) {
    console.error('Unable to load demo application data:', error);
    return createEmptyState();
  }
}

export function saveDemoState(state) {
  try {
    const storage = getBrowserStorage('localStorage');

    if (!storage) return false;

    storage.setItem(
      DATA_STORAGE_KEY,
      JSON.stringify({
        version: 1,
        accounts: Array.isArray(state.accounts)
          ? state.accounts
          : []
      })
    );

    return true;
  } catch (error) {
    console.error('Unable to save demo application data:', error);
    return false;
  }
}

export function loadActiveSession() {
  try {
    const persistentStorage = getBrowserStorage('localStorage');
    const temporaryStorage = getBrowserStorage('sessionStorage');

    return (
      persistentStorage?.getItem(SESSION_STORAGE_KEY) ||
      temporaryStorage?.getItem(SESSION_STORAGE_KEY) ||
      null
    );
  } catch (error) {
    console.error('Unable to load demo session:', error);
    return null;
  }
}

export function saveActiveSession(accountId, rememberMe = true) {
  try {
    const persistentStorage = getBrowserStorage('localStorage');
    const temporaryStorage = getBrowserStorage('sessionStorage');

    if (!persistentStorage || !temporaryStorage) {
      return false;
    }

    // Remove any previous session before creating a new one.
    persistentStorage.removeItem(SESSION_STORAGE_KEY);
    temporaryStorage.removeItem(SESSION_STORAGE_KEY);

    const selectedStorage = rememberMe
      ? persistentStorage
      : temporaryStorage;

    selectedStorage.setItem(SESSION_STORAGE_KEY, accountId);

    return true;
  } catch (error) {
    console.error('Unable to save demo session:', error);
    return false;
  }
}

export function clearActiveSession() {
  try {
    const persistentStorage = getBrowserStorage('localStorage');
    const temporaryStorage = getBrowserStorage('sessionStorage');

    persistentStorage?.removeItem(SESSION_STORAGE_KEY);
    temporaryStorage?.removeItem(SESSION_STORAGE_KEY);

    return true;
  } catch (error) {
    console.error('Unable to clear demo session:', error);
    return false;
  }
}

export function createDemoId() {
  if (globalThis.crypto?.randomUUID) {
    return globalThis.crypto.randomUUID();
  }

  return `demo-${Date.now()}-${Math.random()
    .toString(36)
    .slice(2)}`;
}
