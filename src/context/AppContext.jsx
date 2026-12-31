
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState
} from 'react';

import {
  createDemoId,
  loadDemoState,
  saveDemoState,
  loadActiveSession,
  saveActiveSession,
  clearActiveSession
} from '../services/demoStorage';

import {
  createPasswordCredential,
  verifyPasswordCredential
} from '../services/demoAuthService';

const AppContext = createContext(null);

function normalizeEmail(email = '') {
  return email.trim().toLowerCase();
}

function normalizePhone(phone = '') {
  return phone.replace(/\D/g, '');
}

function getPublicAccount(account) {
  if (!account) return null;

  const publicAccount = { ...account };

  delete publicAccount.passwordCredential;

  return publicAccount;
}

export function AppProvider({ children }) {
  const [appState, setAppState] = useState(loadDemoState);
  const [activeAccountId, setActiveAccountId] = useState(
    loadActiveSession
  );

  // Persist registered accounts and gym profiles.
  useEffect(() => {
    saveDemoState(appState);
  }, [appState]);

  const storedCurrentAccount = appState.accounts.find(
    (account) => account.id === activeAccountId
  ) || null;

  // Remove an invalid session if its account no longer exists.
  useEffect(() => {
    if (activeAccountId && !storedCurrentAccount) {
      clearActiveSession();
      setActiveAccountId(null);
    }
  }, [activeAccountId, storedCurrentAccount]);

  const currentAccount = getPublicAccount(storedCurrentAccount);

  const isAuthenticated = Boolean(currentAccount);

  const isSetupComplete = Boolean(
    currentAccount?.gymProfile?.completedAt
  );

  // Register a new frontend demo account and sign it in.
  const registerAccount = useCallback(async (details) => {
    const fullName = details?.fullName?.trim() || '';
    const email = normalizeEmail(details?.email);
    const phone = normalizePhone(details?.phone);
    const password = details?.password || '';

    if (!fullName || !email || !phone || !password) {
      return {
        ok: false,
        message: 'Please provide all required account details.'
      };
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      return {
        ok: false,
        message: 'Please provide a valid email address.'
      };
    }

    if (phone.length < 7 || phone.length > 15) {
      return {
        ok: false,
        message: 'Please provide a valid phone number.'
      };
    }

    const duplicateAccount = appState.accounts.find(
      (account) =>
        normalizeEmail(account.email) === email ||
        normalizePhone(account.phone) === phone
    );

    if (duplicateAccount) {
      return {
        ok: false,
        message: 'An account with this email or phone already exists.'
      };
    }

    let passwordCredential;

    try {
      passwordCredential = await createPasswordCredential(password);
    } catch (error) {
      return {
        ok: false,
        message: error.message || 'Could not create the demo account.'
      };
    }

    const newAccount = {
      id: createDemoId(),
      fullName,
      email,
      phone,
      passwordCredential,
      gymProfile: null,
      createdAt: new Date().toISOString()
    };

    setAppState((previous) => ({
      ...previous,
      accounts: [...previous.accounts, newAccount]
    }));

    // New signup starts an active demo session.
    saveActiveSession(newAccount.id, true);
    setActiveAccountId(newAccount.id);

    return {
      ok: true,
      account: getPublicAccount(newAccount)
    };
  }, [appState.accounts]);

  // Verify email/phone and password before creating a session.
  const login = useCallback(async ({
    identifier,
    password,
    rememberMe = true
  }) => {
    const enteredIdentifier = identifier?.trim() || '';

    if (!enteredIdentifier || !password) {
      return {
        ok: false,
        message: 'Enter your email or phone and password.'
      };
    }

    const normalizedEmail = normalizeEmail(enteredIdentifier);
    const normalizedPhone = normalizePhone(enteredIdentifier);

    const account = appState.accounts.find((item) =>
      item.email === normalizedEmail ||
      normalizePhone(item.phone) === normalizedPhone
    );

    if (!account) {
      return {
        ok: false,
        message: 'Invalid email/phone or password.'
      };
    }

    const passwordIsValid = await verifyPasswordCredential(
      password,
      account.passwordCredential
    );

    if (!passwordIsValid) {
      return {
        ok: false,
        message: 'Invalid email/phone or password.'
      };
    }

    saveActiveSession(account.id, rememberMe);
    setActiveAccountId(account.id);

    return { ok: true };
  }, [appState.accounts]);

  // Save gym setup against the currently active owner.
  const completeSetup = useCallback((gymProfile) => {
    if (!storedCurrentAccount) {
      return {
        ok: false,
        message: 'Please sign in before completing gym setup.'
      };
    }

    if (!gymProfile || typeof gymProfile !== 'object') {
      return {
        ok: false,
        message: 'Please provide valid gym information.'
      };
    }

    const completedProfile = {
      ...gymProfile,
      completedAt: new Date().toISOString()
    };

    setAppState((previous) => ({
      ...previous,
      accounts: previous.accounts.map((account) =>
        account.id === activeAccountId
          ? {
              ...account,
              gymProfile: completedProfile
            }
          : account
      )
    }));

    return { ok: true };
  }, [activeAccountId, storedCurrentAccount]);

  // End session without deleting account or gym configuration.
  const logout = useCallback(() => {
    clearActiveSession();
    setActiveAccountId(null);
  }, []);

  const value = useMemo(() => ({
    currentAccount,
    isAuthenticated,
    isSetupComplete,
    registerAccount,
    login,
    completeSetup,
    logout
  }), [
    currentAccount,
    isAuthenticated,
    isSetupComplete,
    registerAccount,
    login,
    completeSetup,
    logout
  ]);

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error(
      'useApp must be used inside an AppProvider.'
    );
  }

  return context;
}
