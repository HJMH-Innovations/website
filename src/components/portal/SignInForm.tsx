"use client";

import { portalSignIn, type PortalTokens } from "@/lib/portal-api";
import { FormEvent, useState } from "react";

function PasswordVisibilityIcon({ visible }: { visible: boolean }) {
  if (visible) {
    return (
      <svg className="portal-show-icon" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12 5.5c5.25 0 8.97 4.4 10 6.5-1.03 2.1-4.75 6.5-10 6.5S3.03 14.1 2 12c1.03-2.1 4.75-6.5 10-6.5Zm0 2.25A4.25 4.25 0 1 0 16.25 12 4.25 4.25 0 0 0 12 7.75Zm0 1.75a2.5 2.5 0 1 1-2.5 2.5 2.5 2.5 0 0 1 2.5-2.5Z"
        />
        <path fill="currentColor" d="M3.3 2.3 20.7 19.7l-1.4 1.4L1.9 3.7Z" />
      </svg>
    );
  }

  return (
    <svg className="portal-show-icon" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 5.5c5.25 0 8.97 4.4 10 6.5-1.03 2.1-4.75 6.5-10 6.5S3.03 14.1 2 12c1.03-2.1 4.75-6.5 10-6.5Zm0 2.25A4.25 4.25 0 1 0 16.25 12 4.25 4.25 0 0 0 12 7.75Zm0 1.75a2.5 2.5 0 1 1-2.5 2.5 2.5 2.5 0 0 1 2.5-2.5Z"
      />
    </svg>
  );
}

export function SignInForm({
  onSignedIn,
}: {
  onSignedIn: (tokens: PortalTokens) => void;
}) {
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [visible, setVisible] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("email") ?? "").trim();
    const password = String(data.get("password") ?? "");
    if (!email || !password) {
      setError("Enter your email and password.");
      return;
    }
    setPending(true);
    setError(null);
    try {
      const tokens = await portalSignIn(email, password);
      onSignedIn(tokens);
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "Sign-in failed.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="portal-form" onSubmit={onSubmit}>
      <div className="portal-field">
        <label htmlFor="portal-email">Email</label>
        <span className="portal-password">
          <input
            id="portal-email"
            name="email"
            type="email"
            autoComplete="email"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            maxLength={254}
            required
            aria-describedby={error ? "portal-sign-in-error" : undefined}
          />
        </span>
      </div>
      <div className="portal-field">
        <label htmlFor="portal-password">Password</label>
        <span className="portal-password">
          <input
            id="portal-password"
            name="password"
            type={visible ? "text" : "password"}
            autoComplete="current-password"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            maxLength={128}
            required
            aria-describedby={error ? "portal-sign-in-error" : undefined}
          />
          <button
            className="portal-show"
            type="button"
            aria-label={visible ? "Hide password" : "Show password"}
            aria-pressed={visible}
            aria-controls="portal-password"
            onClick={() => setVisible((current) => !current)}
          >
            <PasswordVisibilityIcon visible={visible} />
          </button>
        </span>
      </div>
      {error ? (
        <p className="portal-banner" id="portal-sign-in-error" role="alert">
          {error}
        </p>
      ) : null}
      <button className="portal-button" type="submit" disabled={pending}>
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
