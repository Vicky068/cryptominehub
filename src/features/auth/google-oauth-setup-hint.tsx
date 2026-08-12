"use client";

import { useEffect, useState } from "react";

/**
 * Dev-only hint: Google "request is invalid" almost always means redirect URI / origin
 * mismatch in Google Cloud Console vs the URL you actually use in the browser.
 */
export function GoogleOAuthSetupHint() {
  const [origin, setOrigin] = useState<string | null>(null);

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  if (process.env.NODE_ENV === "production" || !origin) {
    return null;
  }

  const redirectUri = `${origin}/api/auth/callback/google`;

  return (
    <details className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-ink-600">
      <summary className="cursor-pointer font-medium text-ink-700">Google sign-in blocked?</summary>
      <p className="mt-2">
        In{" "}
        <a
          href="https://console.cloud.google.com/apis/credentials"
          className="font-medium text-brand-600 hover:underline"
          target="_blank"
          rel="noreferrer"
        >
          Google Cloud → Credentials
        </a>
        , open your <strong>Web application</strong> OAuth client and add:
      </p>
      <ul className="mt-2 list-inside list-disc space-y-1">
        <li>
          Authorized JavaScript origins: <code className="text-ink-800">{origin}</code>
        </li>
        <li>
          Authorized redirect URIs: <code className="break-all text-ink-800">{redirectUri}</code>
        </li>
      </ul>
      <p className="mt-2">
        Use the same host in the browser and in <code>AUTH_URL</code> (e.g. don&apos;t open{" "}
        <code>127.0.0.1</code> if only <code>localhost</code> is registered). If the app is in
        Testing mode, add your Google account under OAuth consent screen → Test users.
      </p>
    </details>
  );
}
