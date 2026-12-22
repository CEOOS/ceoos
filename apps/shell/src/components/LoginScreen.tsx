/**
 * Copyright (c) 2026 TYNK SRL
 * SPDX-License-Identifier: Elastic-2.0
 */
import { t, type UiLocale } from "../i18n/messages";

export const LLM_PROVIDERS = ["Grok", "Claude", "ChatGPT"] as const;
export type LlmProvider = (typeof LLM_PROVIDERS)[number];

interface LoginScreenProps {
  uiLocale: UiLocale;
  onLogin: (provider: LlmProvider) => void;
}

export function LoginScreen({ uiLocale, onLogin }: LoginScreenProps) {
  const copy = t(uiLocale);
  return (
    <div className="login-screen">
      <section className="login-card">
        <p className="brand">ceoos</p>
        <p className="tagline">
          ceoos.org is the operating system for every CEO managing business, family, and personal life.
        </p>
        <h1>{copy.signIn}</h1>
        <p className="muted">{copy.signInHint}</p>
        <div className="login-providers">
          {LLM_PROVIDERS.map((provider) => (
            <button key={provider} type="button" onClick={() => onLogin(provider)}>
              {copy.continueWith} {provider}
            </button>
          ))}
        </div>
        <p className="muted">{copy.loginPrivacy}</p>
      </section>
    </div>
  );
}
