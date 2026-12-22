/**
 * Copyright (c) 2026 TYNK SRL
 * SPDX-License-Identifier: Elastic-2.0
 */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { PreviewPane } from "./components/PreviewPane";
import { PulsePane } from "./components/PulsePane";
import { InboxItemCard } from "./components/InboxItemCard";
import { RoutinePreview } from "./components/RoutinePreview";
import { RoutinesPane } from "./components/RoutinesPane";
import { LoginScreen, type LlmProvider } from "./components/LoginScreen";
import { useMediaQuery } from "./hooks/useMediaQuery";
import { canChat, ROLES } from "./rbac/roles";
import {
  jurisdictionBadge,
  localizedLabel,
  t,
  UI_LOCALE_LABELS,
  UI_LOCALES,
  type UiLocale,
} from "./i18n/messages";
import { applyTheme, THEMES } from "./theme/themes";
import type {
  Artifact,
  ChangeCard,
  ChatMessage,
  InboxItem,
  Manifest,
  PulseSnapshot,
  Role,
  Routine,
  TreeGroup,
} from "./types";
import { DemoVaultAdapter } from "./vault/DemoVaultAdapter";
import { listVaultSummaries } from "./vault/demoCatalog";
import type { VaultAdapter } from "./vault/VaultAdapter";

type CenterTab = "chat" | "inbox" | "pulse" | "routines";
type MobileTab = "vault" | "chat" | "inbox" | "preview";

const VAULTS = listVaultSummaries();

export default function App() {
  const isMobile = useMediaQuery("(max-width: 960px)");
  const [vaultId, setVaultId] = useState(VAULTS[0].vaultId);
  const [role, setRole] = useState<Role>("Owner");
  const [themeId, setThemeId] = useState(THEMES[0].id);
  const [themeName, setThemeName] = useState(THEMES[0].name);
  const [uiLocale, setUiLocale] = useState<UiLocale>("en");
  const [provider, setProvider] = useState<LlmProvider | null>(null);
  const [manifest, setManifest] = useState<Manifest | null>(null);
  const [tree, setTree] = useState<TreeGroup[]>([]);
  const [artifact, setArtifact] = useState<Artifact | null>(null);
  const [changeCard, setChangeCard] = useState<ChangeCard | null>(null);
  const [inbox, setInbox] = useState<InboxItem[]>([]);
  const [pulse, setPulse] = useState<PulseSnapshot | null>(null);
  const [routines, setRoutines] = useState<Routine[]>([]);
  const [selectedRoutineId, setSelectedRoutineId] = useState<string | null>(null);
  const [selectedStepId, setSelectedStepId] = useState<string | null>(null);
  const [selectedInboxId, setSelectedInboxId] = useState<string | null>(null);
  const [chat, setChat] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [centerTab, setCenterTab] = useState<CenterTab>("chat");
  const [mobileTab, setMobileTab] = useState<MobileTab>("preview");
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const inputRef = useRef<HTMLInputElement>(null);

  const adapter: VaultAdapter = useMemo(() => new DemoVaultAdapter(vaultId), [vaultId]);

  const reload = useCallback(
    async (preferredArtifactId?: string) => {
      const [nextManifest, nextTree, nextInbox, nextChat, nextCard, nextPulse, nextRoutines] = await Promise.all([
        adapter.getManifest(),
        adapter.listTree(),
        adapter.listInbox(),
        adapter.listChat(),
        adapter.getActiveChangeCard(),
        adapter.getPulse(),
        adapter.listRoutines(),
      ]);
      setManifest(nextManifest);
      setTree(nextTree);
      setInbox(nextInbox);
      setChat(nextChat);
      setChangeCard(nextCard);
      setPulse(nextPulse);
      setRoutines(nextRoutines);
      setSelectedRoutineId((current) =>
        current && nextRoutines.some((item) => item.id === current) ? current : null,
      );
      setExpanded((current) => {
        const next = { ...current };
        for (const group of nextTree) {
          if (next[group.id] === undefined) next[group.id] = true;
        }
        return next;
      });
      const fallbackId =
        preferredArtifactId ??
        nextTree.flatMap((group) => group.artifacts)[0]?.id ??
        null;
      if (fallbackId) setArtifact(await adapter.getArtifact(fallbackId));
      else setArtifact(null);
    },
    [adapter],
  );

  useEffect(() => {
    setArtifact(null);
    setDraft("");
    setSelectedInboxId(null);
    setSelectedRoutineId(null);
    setSelectedStepId(null);
    setCenterTab("chat");
    void reload();
  }, [reload]);

  useEffect(() => {
    const theme = applyTheme(themeId);
    setThemeName(theme.name);
  }, [themeId]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const copy = t(uiLocale);
  const entityName = manifest?.entity.displayName ?? "Vault";
  const vaultBadge = jurisdictionBadge(manifest?.jurisdiction, manifest?.accountingStandard);
  const unreadCount = inbox.filter((item) => item.status === "unread" || item.status === "pending").length;
  const selectedInbox = inbox.find((item) => item.id === selectedInboxId) ?? null;
  const selectedRoutine = routines.find((item) => item.id === selectedRoutineId) ?? null;

  const pulseNav = (
      <button
        type="button"
        className={`pulse-nav ${centerTab === "pulse" ? "active" : ""}`}
        onClick={() => {
          setCenterTab((current) => (current === "pulse" ? "chat" : "pulse"));
          if (isMobile) setMobileTab("vault");
        }}
      >
      <span>{copy.pulse}</span>
      <em>{unreadCount}</em>
    </button>
  );

  const routinesNav = (
    <button
      type="button"
      className={`pulse-nav ${centerTab === "routines" ? "active" : ""}`}
      onClick={() => {
        setCenterTab((current) => (current === "routines" ? "chat" : "routines"));
        if (isMobile) setMobileTab("vault");
      }}
    >
      <span>{copy.routines}</span>
      <em>{routines.length}</em>
    </button>
  );

  async function openInboxItem(item: InboxItem) {
    setSelectedInboxId(item.id);
    if (item.kind === "team_task" && item.routineId) {
      const routine = routines.find((entry) => entry.id === item.routineId);
      if (routine) {
        setSelectedStepId(item.routineStepId ?? null);
        selectRoutine(routine);
      }
      return;
    }
    if (item.kind === "routine_run") {
      if (item.artifactId) await selectArtifact(item.artifactId);
      else if (item.routineId) {
        const routine = routines.find((entry) => entry.id === item.routineId);
        if (routine) selectRoutine(routine);
      }
      return;
    }
    if (item.artifactId) await selectArtifact(item.artifactId);
  }

  function discussInboxItem(item: InboxItem) {
    setDraft(`${copy.discussInChat}: ${localizedLabel(uiLocale, item.title, item.displayLabels)}`);
    setCenterTab("chat");
    if (isMobile) setMobileTab("chat");
    queueMicrotask(() => inputRef.current?.focus());
  }

  async function selectArtifact(id: string) {
    setSelectedRoutineId(null);
    setSelectedStepId(null);
    setArtifact(await adapter.getArtifact(id));
    if (isMobile) setMobileTab("preview");
  }

  function selectRoutine(routine: Routine) {
    setSelectedRoutineId(routine.id);
    setCenterTab("routines");
    if (isMobile) setMobileTab("preview");
  }

  async function runRoutine(routineId: string) {
    const next = await adapter.runRoutine(routineId);
    setRoutines(next);
    setInbox(await adapter.listInbox());
    setSelectedRoutineId(routineId);
    setCenterTab("routines");
    if (isMobile) setMobileTab("preview");
  }

  async function sendChat() {
    if (!canChat(role) || !draft.trim()) return;
    const next = await adapter.sendChat(draft.trim());
    setChat(next);
    setDraft("");
  }

  const treeView = (
    <nav className="tree" aria-label="Vault tree">
      {tree.map((group) => (
        <div key={group.id} className="tree-group">
          <button
            type="button"
            className="tree-parent"
            onClick={() => setExpanded((current) => ({ ...current, [group.id]: !current[group.id] }))}
          >
            <span>{expanded[group.id] ? "▾" : "▸"}</span>
            <span>
              {group.kind === "unassigned"
                ? copy.unassigned
                : localizedLabel(
                    uiLocale,
                    group.name,
                    group.id === "investors"
                      ? {
                          en: "Investors",
                          it: "Investitori",
                          fr: "Investisseurs",
                          es: "Inversores",
                          "pt-BR": "Investidores",
                          de: "Investoren",
                        }
                      : group.id === "sales"
                        ? {
                            en: "Sales",
                            it: "Vendite",
                            fr: "Ventes",
                            es: "Ventas",
                            "pt-BR": "Vendas",
                            de: "Vertrieb",
                          }
                        : undefined,
                  )}
            </span>
            <em>{group.kind}</em>
          </button>
          {expanded[group.id] &&
            group.artifacts.map((item) => (
              <button
                key={`${group.id}-${item.id}`}
                type="button"
                className={`tree-leaf ${artifact?.id === item.id ? "active" : ""}`}
                onClick={() => void selectArtifact(item.id)}
              >
                {localizedLabel(uiLocale, item.title, item.displayLabels)}
              </button>
            ))}
        </div>
      ))}
    </nav>
  );

  const chatView = (
    <div className="chat-log">
      {chat.map((message) => (
        <div key={message.id} className={`bubble ${message.role}`}>
          {message.text}
        </div>
      ))}
    </div>
  );

  const inboxView = (
    <ul className="inbox">
      {inbox.map((item) => (
        <li key={item.id}>
          <button type="button" onClick={() => void openInboxItem(item)}>
            <InboxItemCard item={item} uiLocale={uiLocale} />
          </button>
        </li>
      ))}
    </ul>
  );

  const composer = (
    <form
      className="composer"
      onSubmit={(event) => {
        event.preventDefault();
        void sendChat();
      }}
    >
      <input
        ref={inputRef}
        value={draft}
        disabled={!canChat(role)}
        onChange={(event) => setDraft(event.target.value)}
        placeholder={
          canChat(role)
            ? `Ask ${provider ?? "Grok"} inside ${entityName}${/\bvault\b/i.test(entityName) ? "" : " Vault"}... ⌘K`
            : copy.viewerChat
        }
      />
      <button type="submit" disabled={!canChat(role)}>
        {copy.send}
      </button>
    </form>
  );

  const preview = selectedRoutine ? (
    <RoutinePreview
      routine={selectedRoutine}
      uiLocale={uiLocale}
      inboxItem={selectedInbox}
      selectedStepId={selectedStepId}
      onRun={(id) => void runRoutine(id)}
    />
  ) : (
    <PreviewPane
      artifact={artifact}
      manifest={
        manifest ?? {
          schemaVersion: "0",
          entity: { id: "", displayName: "", kind: "business" },
          vault: { id: "", adapter: "local", isolation: "air-gapped" },
          steward: { botId: "", scope: "single-entity" },
          uiVersion: "",
          verticals: [],
          folders: [],
        }
      }
      role={role}
      uiLocale={uiLocale}
      inboxItem={selectedInbox}
      changeCard={changeCard}
      onAssign={(assignment) => {
        if (!artifact) return;
        void adapter.assignArtifact(artifact.id, assignment).then(() => reload(artifact.id));
      }}
      onApply={() => {
        if (!changeCard) return;
        void adapter.applyChangeCard(changeCard.id).then(() => reload(artifact?.id));
      }}
      onRollback={() => {
        if (!changeCard) return;
        void adapter.rollbackChangeCard(changeCard.id).then(() => reload(artifact?.id));
      }}
    />
  );

  const routinesView = (
    <RoutinesPane
      routines={routines}
      selectedRoutineId={selectedRoutineId}
      uiLocale={uiLocale}
      onSelect={(routine) => {
        setSelectedStepId(null);
        selectRoutine(routine);
      }}
      onRun={(id) => void runRoutine(id)}
    />
  );

  if (!provider) {
    return <LoginScreen uiLocale={uiLocale} onLogin={setProvider} />;
  }

  if (isMobile) {
    return (
      <div className="shell mobile">
        <header className="mobile-head">
          <div>
            <p className="brand">ceoos</p>
            <p className="tagline">
              ceoos.org is the operating system for every CEO managing business, family, and personal life.
            </p>
            <strong>{entityName}</strong>
            {vaultBadge && <span className="jurisdiction-badge">{vaultBadge}</span>}
          </div>
          <span className="lock">🔒 {copy.airGapped}</span>
        </header>
        <div className="mobile-tools">
          <select value={vaultId} onChange={(event) => setVaultId(event.target.value)} aria-label="Vault switcher">
            {VAULTS.map((vault) => (
              <option key={vault.vaultId} value={vault.vaultId}>
                {vault.entityName}
              </option>
            ))}
          </select>
          <select
            value={uiLocale}
            onChange={(event) => setUiLocale(event.target.value as UiLocale)}
            aria-label="UI Language"
          >
            {UI_LOCALES.map((locale) => (
              <option key={locale} value={locale}>
                {UI_LOCALE_LABELS[locale]}
              </option>
            ))}
          </select>
          <select value={role} onChange={(event) => setRole(event.target.value as Role)} aria-label="Role">
            {ROLES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          <button type="button" className="ghost sign-out" onClick={() => setProvider(null)}>
            {copy.signedInWith} {provider} · {copy.signOut}
          </button>
        </div>
        {(mobileTab === "chat" || mobileTab === "inbox") && (
          <div className="segmented">
            <button type="button" className={centerTab === "chat" ? "on" : ""} onClick={() => { setCenterTab("chat"); setMobileTab("chat"); }}>
              {copy.chat}
            </button>
            <button type="button" className={centerTab === "inbox" ? "on" : ""} onClick={() => { setCenterTab("inbox"); setMobileTab("inbox"); }}>
              {copy.inbox}
            </button>
          </div>
        )}
        <main className="mobile-main">
          {mobileTab === "vault" && (
            <>
              {pulseNav}
              {routinesNav}
              {centerTab === "pulse" ? (
                <PulsePane
                  pulse={pulse}
                  inbox={inbox}
                  uiLocale={uiLocale}
                  selectedInboxId={selectedInboxId}
                  onSelectInbox={(item) => void openInboxItem(item)}
                  onDiscuss={discussInboxItem}
                />
              ) : centerTab === "routines" ? (
                routinesView
              ) : (
                treeView
              )}
            </>
          )}
          {mobileTab === "chat" && (
            <>
              {chatView}
              {composer}
              {artifact && (
                <button type="button" className="cta" onClick={() => inputRef.current?.focus()}>
                  {copy.askGrok}
                </button>
              )}
            </>
          )}
          {mobileTab === "inbox" && inboxView}
          {mobileTab === "preview" && (
            <>
              {preview}
              <button
                type="button"
                className="cta"
                onClick={() => {
                  setMobileTab("chat");
                  setCenterTab("chat");
                  queueMicrotask(() => inputRef.current?.focus());
                }}
              >
                {copy.askGrok}
              </button>
            </>
          )}
        </main>
        <nav className="bottom-nav">
          {(["vault", "chat", "inbox", "preview"] as MobileTab[]).map((tab) => (
            <button
              key={tab}
              type="button"
              className={mobileTab === tab ? "on" : ""}
              onClick={() => {
                setMobileTab(tab);
                if (tab === "chat" || tab === "inbox") setCenterTab(tab);
              }}
            >
              {copy[tab]}
            </button>
          ))}
        </nav>
      </div>
    );
  }

  return (
    <div
      className={`shell desktop ${
        centerTab === "routines" && selectedRoutine?.mode === "flow" ? "routine-flow" : ""
      }`}
    >
      <aside className="left">
        <div className="brand-block">
          <p className="brand">ceoos</p>
          <a href="https://ceoos.org">ceoos.org</a>
          <p className="tagline">
            ceoos.org is the operating system for every CEO managing business, family, and personal life.
          </p>
        </div>
        <label className="vault-pill">
          <span className="lock">🔒 Air-Gapped</span>
          <select value={vaultId} onChange={(event) => setVaultId(event.target.value)} aria-label="Vault switcher">
            {VAULTS.map((vault) => (
              <option key={vault.vaultId} value={vault.vaultId}>
                {vault.entityName}
              </option>
            ))}
          </select>
        </label>
        {pulseNav}
        {routinesNav}
        {treeView}
      </aside>

      <section className="center">
        <header className="workspace-head">
          <div>
            <p className="eyebrow">
              {manifest?.entity.kind} · {manifest?.vault.id}
              {vaultBadge ? ` · ${vaultBadge}` : ""}
            </p>
            <h1>{centerTab === "pulse" ? copy.pulse : centerTab === "routines" ? copy.routines : entityName}</h1>
          </div>
          <div className="head-tools">
            <label>
              {copy.theme}: {themeName}
              <select value={themeId} onChange={(event) => setThemeId(event.target.value)} aria-label="Theme selector">
                {THEMES.map((theme) => (
                  <option key={theme.id} value={theme.id}>
                    {theme.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              {copy.uiLanguage}
              <select
                value={uiLocale}
                onChange={(event) => setUiLocale(event.target.value as UiLocale)}
                aria-label="UI Language"
              >
                {UI_LOCALES.map((locale) => (
                  <option key={locale} value={locale}>
                    {UI_LOCALE_LABELS[locale]}
                  </option>
                ))}
              </select>
            </label>
            <label>
              {copy.role}
              <select value={role} onChange={(event) => setRole(event.target.value as Role)} aria-label="Role switcher">
                {ROLES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
            <button type="button" className="ghost sign-out" onClick={() => setProvider(null)}>
              {copy.signedInWith} {provider} · {copy.signOut}
            </button>
          </div>
        </header>
        {centerTab !== "pulse" && centerTab !== "routines" && (
          <div className="tabs">
            <button type="button" className={centerTab === "chat" ? "on" : ""} onClick={() => setCenterTab("chat")}>
              {copy.chat}
            </button>
            <button type="button" className={centerTab === "inbox" ? "on" : ""} onClick={() => setCenterTab("inbox")}>
              {copy.inbox}
            </button>
          </div>
        )}
        <div className="center-body">
          {centerTab === "pulse" ? (
            <PulsePane
              pulse={pulse}
              inbox={inbox}
              uiLocale={uiLocale}
              selectedInboxId={selectedInboxId}
              onSelectInbox={(item) => void openInboxItem(item)}
              onDiscuss={discussInboxItem}
            />
          ) : centerTab === "routines" ? (
            routinesView
          ) : centerTab === "chat" ? (
            chatView
          ) : (
            inboxView
          )}
        </div>
        {composer}
      </section>

      {preview}
    </div>
  );
}
