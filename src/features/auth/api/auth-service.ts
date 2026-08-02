import { supabase } from "@/lib/supabase";

import type { SignUpResult } from "../types";

export async function signUpWithEmail(
  email: string,
  password: string,
  fullName: string,
): Promise<SignUpResult> {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName },
    },
  });

  if (error) throw error;

  return { confirmedImmediately: Boolean(data.session) };
}

export async function signInWithEmail(email: string, password: string) {
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
}

export async function signOut() {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

export async function requestPasswordReset(email: string) {
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/reset-password`,
  });
  if (error) throw error;
}

export async function updatePassword(newPassword: string) {
  const { error } = await supabase.auth.updateUser({ password: newPassword });
  if (error) throw error;
}

/**
 * Supabase's auth errors are accurate but not written for end users.
 * Map the ones users will actually hit to plain, actionable copy.
 */
export function toFriendlyAuthMessage(error: unknown): string {
  const message = error instanceof Error ? error.message : String(error);

  if (/invalid login credentials/i.test(message)) {
    return "That email and password combination doesn't match our records.";
  }
  if (/user already registered/i.test(message)) {
    return "An account with this email already exists. Try signing in instead.";
  }
  if (/email not confirmed/i.test(message)) {
    return "Confirm your email address before signing in — check your inbox for the link.";
  }
  if (/password should be at least/i.test(message)) {
    return "Choose a password with at least 8 characters.";
  }
  if (/different from the old password/i.test(message)) {
    return "Choose a password different from your current one.";
  }
  if (/auth session missing|not authenticated/i.test(message)) {
    return "Your session has expired. Request a new reset link and try again.";
  }
  if (/rate limit/i.test(message)) {
    return "Too many attempts. Wait a moment and try again.";
  }
  if (/failed to fetch|network/i.test(message)) {
    return "We couldn't reach the server. Check your connection and try again.";
  }

  return "Something went wrong. Please try again.";
}
