import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type {
  AuthActionResult,
  AuthContextValue,
  AuthModalMode,
  CustomerAccount,
  CustomerOrderSummary,
  LoginInput,
  PetTypePreference,
  SignUpInput,
  StoredCustomerRecord,
} from '../types/auth';

const ACCOUNTS_STORAGE_KEY = 'pawora_customer_accounts_v1';
const SESSION_STORAGE_KEY = 'pawora_customer_session_v1';

const AuthContext = createContext<AuthContextValue | null>(null);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isPetType(value: unknown): value is PetTypePreference {
  return value === 'dog' || value === 'cat' || value === 'both';
}

function isValidOrderSummary(value: unknown): value is CustomerOrderSummary {
  if (!isRecord(value)) return false;
  return (
    typeof value.id === 'string' &&
    typeof value.orderNumber === 'string' &&
    typeof value.createdAt === 'string' &&
    typeof value.itemCount === 'number' &&
    typeof value.totalAmount === 'number' &&
    (value.currencyCode === 'INR' || value.currencyCode === 'USD') &&
    (value.status === 'Processing' ||
      value.status === 'In Transit' ||
      value.status === 'Delivered') &&
    typeof value.summaryTitle === 'string'
  );
}

function isValidStoredAccount(value: unknown): value is StoredCustomerRecord {
  if (!isRecord(value)) return false;
  return (
    typeof value.id === 'string' &&
    typeof value.fullName === 'string' &&
    typeof value.email === 'string' &&
    typeof value.petName === 'string' &&
    isPetType(value.petType) &&
    typeof value.createdAt === 'string' &&
    typeof value.passwordHash === 'string' &&
    Array.isArray(value.orders) &&
    value.orders.every(isValidOrderSummary)
  );
}

function hashPassword(password: string): string {
  // Deterministic lightweight client-side obfuscation for demo localStorage persistence
  let hash = 5381;
  for (let i = 0; i < password.length; i += 1) {
    hash = (hash * 33) ^ password.charCodeAt(i);
  }
  return `pw_${(hash >>> 0).toString(16)}`;
}

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

function isValidEmailFormat(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function createDemoAccount(): StoredCustomerRecord {
  return {
    id: 'cust_demo_pawora',
    fullName: 'Priya Mehta',
    email: 'priya@pawora.in',
    petName: 'Leo',
    petType: 'dog',
    createdAt: '2026-10-12T10:00:00.000Z',
    passwordHash: hashPassword('pawora123'),
    orders: [
      {
        id: 'ord_demo_1',
        orderNumber: '#PAW-4092',
        createdAt: '2026-11-18T14:20:00.000Z',
        itemCount: 2,
        totalAmount: 1444,
        currencyCode: 'INR',
        status: 'Delivered',
        summaryTitle: 'PAWORA Power-Chew™ Dental Enrichment Bone (2-Pack)',
      },
    ],
  };
}

function loadAccounts(): StoredCustomerRecord[] {
  if (typeof window === 'undefined') return [createDemoAccount()];
  try {
    const raw = window.localStorage.getItem(ACCOUNTS_STORAGE_KEY);
    if (!raw) return [createDemoAccount()];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [createDemoAccount()];
    const valid = parsed.filter(isValidStoredAccount);
    return valid.length > 0 ? valid : [createDemoAccount()];
  } catch {
    return [createDemoAccount()];
  }
}

function loadActiveAccountId(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(SESSION_STORAGE_KEY);
    return raw && raw.length > 0 ? raw : null;
  } catch {
    return null;
  }
}

function stripPassword(record: StoredCustomerRecord): CustomerAccount {
  return {
    id: record.id,
    fullName: record.fullName,
    email: record.email,
    petName: record.petName,
    petType: record.petType,
    createdAt: record.createdAt,
  };
}

export function AuthProvider({ children }: { readonly children: ReactNode }) {
  const [accounts, setAccounts] = useState<StoredCustomerRecord[]>(() =>
    loadAccounts(),
  );
  const [activeId, setActiveId] = useState<string | null>(() =>
    loadActiveAccountId(),
  );
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<AuthModalMode>('login');

  useEffect(() => {
    try {
      window.localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(accounts));
    } catch {
      // Ignore storage quota errors
    }
  }, [accounts]);

  useEffect(() => {
    try {
      if (activeId) {
        window.localStorage.setItem(SESSION_STORAGE_KEY, activeId);
      } else {
        window.localStorage.removeItem(SESSION_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [activeId]);

  const activeRecord = useMemo(
    () => accounts.find((acc) => acc.id === activeId) ?? null,
    [accounts, activeId],
  );

  const user = useMemo(
    () => (activeRecord ? stripPassword(activeRecord) : null),
    [activeRecord],
  );

  const orders = useMemo(
    () => (activeRecord ? activeRecord.orders : []),
    [activeRecord],
  );

  const openAuthModal = useCallback((mode: AuthModalMode = 'login') => {
    setAuthModalMode(mode);
    setIsAuthModalOpen(true);
  }, []);

  const closeAuthModal = useCallback(() => {
    setIsAuthModalOpen(false);
  }, []);

  const login = useCallback(
    (input: LoginInput): AuthActionResult => {
      const email = normalizeEmail(input.email);
      if (!isValidEmailFormat(email)) {
        return { ok: false, error: 'Please enter a valid email address.' };
      }
      if (!input.password || input.password.length < 6) {
        return {
          ok: false,
          error: 'Password must be at least 6 characters.',
        };
      }

      const matched = accounts.find(
        (acc) => normalizeEmail(acc.email) === email,
      );
      if (!matched) {
        return {
          ok: false,
          error: 'No PAWORA account found for that email. Please sign up first.',
        };
      }

      if (matched.passwordHash !== hashPassword(input.password)) {
        return {
          ok: false,
          error: 'Incorrect password. Please try again.',
        };
      }

      setActiveId(matched.id);
      setIsAuthModalOpen(false);
      return { ok: true };
    },
    [accounts],
  );

  const signUp = useCallback(
    (input: SignUpInput): AuthActionResult => {
      const fullName = input.fullName.trim();
      const email = normalizeEmail(input.email);
      const petName = (input.petName ?? '').trim() || 'Buddy';
      const petType: PetTypePreference = input.petType ?? 'dog';

      if (fullName.length < 2) {
        return { ok: false, error: 'Please enter your full name.' };
      }
      if (!isValidEmailFormat(email)) {
        return { ok: false, error: 'Please enter a valid email address.' };
      }
      if (input.password.length < 6) {
        return {
          ok: false,
          error: 'Password must be at least 6 characters long.',
        };
      }

      const exists = accounts.some(
        (acc) => normalizeEmail(acc.email) === email,
      );
      if (exists) {
        return {
          ok: false,
          error: 'An account with this email already exists. Try logging in.',
        };
      }

      const created: StoredCustomerRecord = {
        id: `cust_${Date.now().toString(36)}`,
        fullName,
        email,
        petName,
        petType,
        createdAt: new Date().toISOString(),
        passwordHash: hashPassword(input.password),
        orders: [],
      };

      setAccounts((prev) => [...prev, created]);
      setActiveId(created.id);
      setIsAuthModalOpen(false);
      return { ok: true };
    },
    [accounts],
  );

  const logout = useCallback(() => {
    setActiveId(null);
  }, []);

  const updatePetProfile = useCallback(
    (petName: string, petType: PetTypePreference) => {
      if (!activeId) return;
      const trimmed = petName.trim() || 'Buddy';
      setAccounts((prev) =>
        prev.map((acc) =>
          acc.id === activeId
            ? { ...acc, petName: trimmed, petType }
            : acc,
        ),
      );
    },
    [activeId],
  );

  const recordOrder = useCallback(
    (
      order: Omit<
        CustomerOrderSummary,
        'id' | 'orderNumber' | 'createdAt' | 'status'
      >,
    ): CustomerOrderSummary => {
      const createdOrder: CustomerOrderSummary = {
        id: `ord_${Date.now().toString(36)}`,
        orderNumber: `#PAW-${Math.floor(4100 + Math.random() * 5800)}`,
        createdAt: new Date().toISOString(),
        status: 'Processing',
        ...order,
      };

      if (activeId) {
        setAccounts((prev) =>
          prev.map((acc) =>
            acc.id === activeId
              ? { ...acc, orders: [createdOrder, ...acc.orders] }
              : acc,
          ),
        );
      }
      return createdOrder;
    },
    [activeId],
  );

  const value: AuthContextValue = useMemo(
    () => ({
      user,
      orders,
      isAuthenticated: user !== null,
      isAuthModalOpen,
      authModalMode,
      openAuthModal,
      closeAuthModal,
      setAuthModalMode,
      login,
      signUp,
      logout,
      updatePetProfile,
      recordOrder,
    }),
    [
      user,
      orders,
      isAuthModalOpen,
      authModalMode,
      openAuthModal,
      closeAuthModal,
      login,
      signUp,
      logout,
      updatePetProfile,
      recordOrder,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
