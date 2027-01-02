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


/* =====================================
   NORMALIZATION HELPERS
===================================== */

function normalizeEmail(email = '') {
  return String(email).trim().toLowerCase();
}

function normalizePhone(phone = '') {
  return String(phone).replace(/\D/g, '');
}

function getPublicAccount(account) {
  if (!account) return null;

  const publicAccount = { ...account };

  delete publicAccount.passwordCredential;

  return publicAccount;
}


/* =====================================
   DATE HELPERS
===================================== */

function getLocalDateString(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

function isValidDateString(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(value || ''))) {
    return false;
  }

  const [year, month, day] = value.split('-').map(Number);

  const date = new Date(year, month - 1, day);

  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}

function addDaysToDate(dateString, days) {
  const [year, month, day] = dateString.split('-').map(Number);

  const date = new Date(year, month - 1, day, 12);

  date.setDate(date.getDate() + days);

  return getLocalDateString(date);
}

function calculateMembershipEndDate(startDate, durationDays) {
  return addDaysToDate(startDate, durationDays - 1);
}


/* =====================================
   MEMBER VALIDATION
===================================== */

function validateMemberDetails({
  fullName,
  phone,
  email,
  durationDays,
  feeAmount,
  startDate,
  membershipStatus
}) {
  if (!fullName || fullName.trim().length < 2) {
    return 'Enter a valid member name.';
  }

  const phoneDigits = normalizePhone(phone);

  if (phoneDigits.length < 7 || phoneDigits.length > 15) {
    return 'Enter a valid member phone number.';
  }

  if (email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      return 'Enter a valid email address.';
    }
  }

  if (!isValidDateString(startDate)) {
    return 'Enter a valid membership start date.';
  }

  if (
    !Number.isInteger(durationDays) ||
    durationDays < 1
  ) {
    return 'Membership duration must be at least one day.';
  }

  if (
    !Number.isFinite(feeAmount) ||
    feeAmount < 0
  ) {
    return 'Enter a valid membership fee.';
  }

  if (!['active', 'paused'].includes(membershipStatus)) {
    return 'Invalid membership status.';
  }

  return null;
}


/* =====================================
   APPLICATION PROVIDER
===================================== */

export function AppProvider({ children }) {
  const [appState, setAppState] = useState(loadDemoState);

  const [activeAccountId, setActiveAccountId] = useState(
    loadActiveSession
  );


  // Persist accounts, gym profiles and member records.
  useEffect(() => {
    saveDemoState(appState);
  }, [appState]);


  const storedCurrentAccount = appState.accounts.find(
    (account) => account.id === activeAccountId
  ) || null;


  // Clear an invalid active session.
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


  /* =====================================
     ACCOUNT REGISTRATION
  ===================================== */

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
      members: [],
      nextMemberNumber: 1,
      createdAt: new Date().toISOString()
    };

    setAppState((previous) => ({
      ...previous,
      accounts: [...previous.accounts, newAccount]
    }));

    saveActiveSession(newAccount.id, true);

    setActiveAccountId(newAccount.id);

    return {
      ok: true,
      account: getPublicAccount(newAccount)
    };
  }, [appState.accounts]);


  /* =====================================
     LOGIN
  ===================================== */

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


  /* =====================================
     COMPLETE GYM SETUP
  ===================================== */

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


  /* =====================================
     GET MEMBERS
  ===================================== */

  const getMembers = useCallback(() => {
    if (!storedCurrentAccount) {
      return [];
    }

    return Array.isArray(storedCurrentAccount.members)
      ? storedCurrentAccount.members
      : [];
  }, [storedCurrentAccount]);


  /* =====================================
     ADD MEMBER
  ===================================== */

  const addMember = useCallback((details) => {
    if (!storedCurrentAccount) {
      return {
        ok: false,
        message: 'Please sign in before adding a member.'
      };
    }

    const fullName = String(details?.fullName || '').trim();
    const phone = String(details?.phone || '').trim();
    const email = normalizeEmail(details?.email);
    const address = String(details?.address || '').trim();
    const notes = String(details?.notes || '').trim();

    const gymProfile = storedCurrentAccount.gymProfile || {};

    const membershipInput = details?.membership || {};

    const startDate = membershipInput.startDate || getLocalDateString();

    const durationDays = Number(
      membershipInput.durationDays ?? gymProfile.duration ?? 30
    );

    const feeAmount = Number(
      membershipInput.feeAmount ?? gymProfile.monthlyFee ?? 0
    );

    const currency =
      membershipInput.currency || gymProfile.currency || 'PKR';

    const membershipStatus =
      membershipInput.status || 'active';

    const validationError = validateMemberDetails({
      fullName,
      phone,
      email,
      durationDays,
      feeAmount,
      startDate,
      membershipStatus
    });

    if (validationError) {
      return {
        ok: false,
        message: validationError
      };
    }

    const existingMembers = Array.isArray(storedCurrentAccount.members)
      ? storedCurrentAccount.members
      : [];

    const normalizedPhone = normalizePhone(phone);

    const duplicateMember = existingMembers.find(
      (member) =>
        normalizePhone(member.phone) === normalizedPhone ||
        (
          email &&
          normalizeEmail(member.email) === email
        )
    );

    if (duplicateMember) {
      return {
        ok: false,
        message: 'A member with this phone number or email already exists.'
      };
    }

    const highestMemberNumber = existingMembers.reduce(
      (highest, member) => {
        const match = String(member.memberCode || '').match(/^MEM-(\d+)$/);

        return match
          ? Math.max(highest, Number(match[1]))
          : highest;
      },
      0
    );

    const nextNumber = Math.max(
      Number(storedCurrentAccount.nextMemberNumber) || 1,
      highestMemberNumber + 1
    );

    const member = {
      id: createDemoId(),

      memberCode: `MEM-${String(nextNumber).padStart(4, '0')}`,

      fullName,
      phone,
      email,
      address,
      notes,

      membership: {
        startDate,
        durationDays,
        endDate: calculateMembershipEndDate(
          startDate,
          durationDays
        ),
        feeAmount,
        currency,
        status: membershipStatus
      },

      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    setAppState((previous) => ({
      ...previous,

      accounts: previous.accounts.map((account) =>
        account.id === activeAccountId
          ? {
              ...account,
              members: [
                ...(Array.isArray(account.members)
                  ? account.members
                  : []),
                member
              ],
              nextMemberNumber: nextNumber + 1
            }
          : account
      )
    }));

    return {
      ok: true,
      member
    };
  }, [activeAccountId, storedCurrentAccount]);


  /* =====================================
     UPDATE MEMBER
  ===================================== */

  const updateMember = useCallback((memberId, updates) => {
    if (!storedCurrentAccount) {
      return {
        ok: false,
        message: 'Please sign in before updating a member.'
      };
    }

    const existingMembers = Array.isArray(storedCurrentAccount.members)
      ? storedCurrentAccount.members
      : [];

    const existingMember = existingMembers.find(
      (member) => member.id === memberId
    );

    if (!existingMember) {
      return {
        ok: false,
        message: 'Member not found in this gym account.'
      };
    }

    const profileUpdates = { ...(updates || {}) };

    delete profileUpdates.id;
    delete profileUpdates.memberCode;
    delete profileUpdates.createdAt;
    delete profileUpdates.membership;

    const fullName = String(
      profileUpdates.fullName ?? existingMember.fullName
    ).trim();

    const phone = String(
      profileUpdates.phone ?? existingMember.phone
    ).trim();

    const email = normalizeEmail(
      profileUpdates.email ?? existingMember.email
    );

    const membershipUpdates = updates?.membership || {};

    const oldMembership = existingMember.membership || {};

    const startDate =
      membershipUpdates.startDate ?? oldMembership.startDate;

    const durationDays = Number(
      membershipUpdates.durationDays ?? oldMembership.durationDays
    );

    const feeAmount = Number(
      membershipUpdates.feeAmount ?? oldMembership.feeAmount
    );

    const currency =
      membershipUpdates.currency ||
      oldMembership.currency ||
      storedCurrentAccount.gymProfile?.currency ||
      'PKR';

    const membershipStatus =
      membershipUpdates.status ?? oldMembership.status ?? 'active';

    const validationError = validateMemberDetails({
      fullName,
      phone,
      email,
      durationDays,
      feeAmount,
      startDate,
      membershipStatus
    });

    if (validationError) {
      return {
        ok: false,
        message: validationError
      };
    }

    const normalizedPhone = normalizePhone(phone);

    const duplicateMember = existingMembers.find(
      (member) =>
        member.id !== memberId &&
        (
          normalizePhone(member.phone) === normalizedPhone ||
          (
            email &&
            normalizeEmail(member.email) === email
          )
        )
    );

    if (duplicateMember) {
      return {
        ok: false,
        message: 'Another member already uses this phone number or email.'
      };
    }

    const membership = {
      ...oldMembership,
      ...membershipUpdates,
      startDate,
      durationDays,
      feeAmount,
      currency,
      status: membershipStatus
    };

    if (
      membershipUpdates.startDate !== undefined ||
      membershipUpdates.durationDays !== undefined ||
      !membership.endDate
    ) {
      membership.endDate = calculateMembershipEndDate(
        startDate,
        durationDays
      );
    }

    const updatedMember = {
      ...existingMember,
      ...profileUpdates,
      fullName,
      phone,
      email,
      membership,
      updatedAt: new Date().toISOString()
    };

    setAppState((previous) => ({
      ...previous,

      accounts: previous.accounts.map((account) =>
        account.id === activeAccountId
          ? {
              ...account,
              members: (Array.isArray(account.members)
                ? account.members
                : []
              ).map((member) =>
                member.id === memberId
                  ? updatedMember
                  : member
              )
            }
          : account
      )
    }));

    return {
      ok: true,
      member: updatedMember
    };
  }, [activeAccountId, storedCurrentAccount]);


  /* =====================================
     DELETE MEMBER
  ===================================== */

  const deleteMember = useCallback((memberId) => {
    if (!storedCurrentAccount) {
      return {
        ok: false,
        message: 'Please sign in before deleting a member.'
      };
    }

    const existingMembers = Array.isArray(storedCurrentAccount.members)
      ? storedCurrentAccount.members
      : [];

    const memberExists = existingMembers.some(
      (member) => member.id === memberId
    );

    if (!memberExists) {
      return {
        ok: false,
        message: 'Member not found in this gym account.'
      };
    }

    setAppState((previous) => ({
      ...previous,

      accounts: previous.accounts.map((account) =>
        account.id === activeAccountId
          ? {
              ...account,
              members: (Array.isArray(account.members)
                ? account.members
                : []
              ).filter((member) => member.id !== memberId)
            }
          : account
      )
    }));

    return { ok: true };
  }, [activeAccountId, storedCurrentAccount]);


  /* =====================================
     LOGOUT
  ===================================== */

  const logout = useCallback(() => {
    clearActiveSession();
    setActiveAccountId(null);
  }, []);


  /* =====================================
     CONTEXT VALUE
  ===================================== */

  const value = useMemo(() => ({
    currentAccount,
    isAuthenticated,
    isSetupComplete,

    registerAccount,
    login,
    completeSetup,
    logout,

    getMembers,
    addMember,
    updateMember,
    deleteMember

  }), [
    currentAccount,
    isAuthenticated,
    isSetupComplete,

    registerAccount,
    login,
    completeSetup,
    logout,

    getMembers,
    addMember,
    updateMember,
    deleteMember
  ]);


  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}


/* =====================================
   APP CONTEXT HOOK
===================================== */

export function useApp() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error(
      'useApp must be used inside an AppProvider.'
    );
  }

  return context;
}