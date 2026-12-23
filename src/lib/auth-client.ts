import { emailOTPClient } from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({ plugins: [emailOTPClient()] });

export function isEmailError(error: { code?: string; message?: string }) {
  return error.code === "INVALID_EMAIL" ||
    (error.code === "VALIDATION_ERROR" && error.message?.includes("[body.email]"));
}
