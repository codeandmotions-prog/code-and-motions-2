/**
 * AI Workspace account system: the single place to connect real sign-in.
 *
 * Nothing here talks to a server yet, on purpose. The sign-up screens are finished, but the
 * account system behind them (Google and email sign-up, email verification, password reset)
 * is built later as its own app. Until then:
 *
 *  - `accountsLive` (src/data/aiWorkspace.ts) is false, so the screens run as an early-access list.
 *    Only name, country, WhatsApp number and email are saved, through /api/enquiry.
 *    The password field is locked and no password is ever sent, logged or stored.
 *  - If someone sets `NEXT_PUBLIC_AW_ACCOUNTS_LIVE=1` before this file is connected, every call
 *    below still refuses and says so. A password can never leave the browser by mistake.
 *
 * To connect it: set `AUTH_CONNECTED` to true and replace each function body with a call to the
 * chosen provider (the technical plan uses Supabase Auth: signUp, signInWithPassword,
 * signInWithOAuth({ provider: "google" }) and resetPasswordForEmail). Keep the return shapes.
 */

export type AuthResult = { ok: true } | { ok: false; code: "not-connected" | "failed"; message: string };

export type SignUpInput = {
  firstName: string;
  lastName: string;
  /** ISO 3166-1 code, e.g. "AU". */
  country: string;
  /** International format with the plus sign, e.g. "+61494113866". */
  whatsapp: string;
  email: string;
  password: string;
};

const AUTH_CONNECTED = false;

const notConnected: AuthResult = {
  ok: false,
  code: "not-connected",
  message: "Accounts are not open yet, so nothing was sent. Join the early-access list and we will email you when they open.",
};

export async function signUp(input: SignUpInput): Promise<AuthResult> {
  void input;
  if (!AUTH_CONNECTED) return notConnected;
  return notConnected;
}

export async function signIn(input: { email: string; password: string }): Promise<AuthResult> {
  void input;
  if (!AUTH_CONNECTED) return notConnected;
  return notConnected;
}

export async function signInWithGoogle(): Promise<AuthResult> {
  if (!AUTH_CONNECTED) return notConnected;
  return notConnected;
}

export async function requestPasswordReset(input: { email: string }): Promise<AuthResult> {
  void input;
  if (!AUTH_CONNECTED) return notConnected;
  return notConnected;
}
