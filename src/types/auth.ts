import type { CurrencyCode } from './shopify';

export type PetTypePreference = 'dog' | 'cat' | 'both';

export interface CustomerOrderSummary {
  readonly id: string;
  readonly orderNumber: string;
  readonly createdAt: string;
  readonly itemCount: number;
  readonly totalAmount: number;
  readonly currencyCode: CurrencyCode;
  readonly status: 'Processing' | 'In Transit' | 'Delivered';
  readonly summaryTitle: string;
}

export interface CustomerAccount {
  readonly id: string;
  readonly fullName: string;
  readonly email: string;
  readonly petName: string;
  readonly petType: PetTypePreference;
  readonly createdAt: string;
}

export interface StoredCustomerRecord extends CustomerAccount {
  readonly passwordHash: string;
  readonly orders: readonly CustomerOrderSummary[];
}

export interface SignUpInput {
  readonly fullName: string;
  readonly email: string;
  readonly password: string;
  readonly petName?: string;
  readonly petType?: PetTypePreference;
}

export interface LoginInput {
  readonly email: string;
  readonly password: string;
}

export interface AuthActionResult {
  readonly ok: boolean;
  readonly error?: string;
}

export type AuthModalMode = 'login' | 'signup';

export interface AuthContextValue {
  readonly user: CustomerAccount | null;
  readonly orders: readonly CustomerOrderSummary[];
  readonly isAuthenticated: boolean;
  readonly isAuthModalOpen: boolean;
  readonly authModalMode: AuthModalMode;
  readonly openAuthModal: (mode?: AuthModalMode) => void;
  readonly closeAuthModal: () => void;
  readonly setAuthModalMode: (mode: AuthModalMode) => void;
  readonly login: (input: LoginInput) => AuthActionResult;
  readonly signUp: (input: SignUpInput) => AuthActionResult;
  readonly logout: () => void;
  readonly updatePetProfile: (petName: string, petType: PetTypePreference) => void;
  readonly recordOrder: (order: Omit<CustomerOrderSummary, 'id' | 'orderNumber' | 'createdAt' | 'status'>) => CustomerOrderSummary;
}
