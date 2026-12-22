/**
 * Copyright (c) 2026 TYNK SRL
 * SPDX-License-Identifier: Elastic-2.0
 */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { PreviewPane } from "./components/PreviewPane";
import { useMediaQuery } from "./hooks/useMediaQuery";
import { canChat, ROLES } from "./rbac/roles";
import { applyTheme, THEMES } from "./theme/themes";
import type { Artifact, ChangeCard, ChatMessage, InboxItem, Manifest, Role, TreeGroup } from "./types";
import { DemoVaultAdapter } from "./vault/DemoVaultAdapter";
import { listVaultSummaries } from "./vault/demoCatalog";
import type { VaultAdapter } from "./vault/VaultAdapter";

type CenterTab = "chat" | "inbox";
type MobileTab = "vault" | "chat" | "inbox" | "preview";

const VAULTS = listVaultSummaries();

export default function App() {
  const isMobile = useMediaQuery("(max-width: 960px)");
  const [vaultId, setVaultId] = useState(VAULTS[0].vaultId);
  const [role, setRole] = useState<Role>("Owner");
  const [themeId, setThemeId] = useState(THEMES[0].id);
  const [themeName, setThemeName] = useState(THEMES[0].name);
  const [manifest, setManifest] = useState<Manifest | null>(null);
  const [tree, setTree] = useState<TreeGroup[]>([]);
  const [artifact, setArtifact] = useState<Artifact | null>(null);
  const [changeCard, setChangeCard] = useState<ChangeCard | null>(null);
  const [inbox, setInbox] = useState<InboxItem[]>([]);
  const [chat, setChat] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [centerTab, setCenterTab] = useState<CenterTab>("chat");
  const [mobileTab, setMobileTab] = useState<MobileTab>("preview");
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const inputRef = useRef<HTMLInputElement>(null);

  const adapter: VaultAdapter = useMemo(() => new DemoVaultAdapter(vaultId), [vaultId]);

  const reload = useCallback(
    async (preferredArtifactId?: string) => {
      const [nextManifest, nextTree, nextInbox, nextChat, nextCard] = await Promise.all([
        adapter.getManifest(),
        adapter.listTree(),
        adapter.listInbox(),
        adapter.listChat(),
        adapter.getActiveChangeCard(),
      ]);
      setManifest(nextManifest);
      setTree(nextTree);
      setInbox(nextInbox);
      setChat(nextChat);
      setChangeCard(nextCard);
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

  const entityName = manifest?.entity.displayName ?? "Vault";

  async function selectArtifact(id: string) {
    setArtifact(await adapter.getArtifact(id));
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
            <span>{group.name}</span>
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
                {item.title}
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
          <button type="button" onClick={() => item.artifactId && void selectArtifact(item.artifactId)}>
            <strong>{item.title}</strong>
            <span>{item.detail}</span>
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
            ? `Ask Grok inside ${entityName}${/\bvault\b/i.test(entityName) ? "" : " Vault"}... ⌘K`
            : "Viewer role cannot send chat"
        }
      />
      <button type="submit" disabled={!canChat(role)}>
        Send
      </button>
    </form>
  );

  const preview = (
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
          </div>
          <span className="lock">🔒 Air-Gapped</span>
        </header>
        <div className="mobile-tools">
          <select value={vaultId} onChange={(event) => setVaultId(event.target.value)} aria-label="Vault switcher">
            {VAULTS.map((vault) => (
              <option key={vault.vaultId} value={vault.vaultId}>
                {vault.entityName}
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
        </div>
        {(mobileTab === "chat" || mobileTab === "inbox") && (
          <div className="segmented">
            <button type="button" className={centerTab === "chat" ? "on" : ""} onClick={() => { setCenterTab("chat"); setMobileTab("chat"); }}>
              Chat
            </button>
            <button type="button" className={centerTab === "inbox" ? "on" : ""} onClick={() => { setCenterTab("inbox"); setMobileTab("inbox"); }}>
              Inbox
            </button>
          </div>
        )}
        <main className="mobile-main">
          {mobileTab === "vault" && treeView}
          {mobileTab === "chat" && (
            <>
              {chatView}
              {composer}
              {artifact && (
                <button type="button" className="cta" onClick={() => inputRef.current?.focus()}>
                  Ask Grok about this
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
                Ask Grok about this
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
              {tab[0].toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </nav>
      </div>
    );
  }

  return (
    <div className="shell desktop">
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
        {treeView}
      </aside>

      <section className="center">
        <header className="workspace-head">
          <div>
            <p className="eyebrow">{manifest?.entity.kind} · {manifest?.vault.id}</p>
            <h1>{entityName}</h1>
          </div>
          <div className="head-tools">
            <label>
              Theme: {themeName}
              <select value={themeId} onChange={(event) => setThemeId(event.target.value)} aria-label="Theme selector">
                {THEMES.map((theme) => (
                  <option key={theme.id} value={theme.id}>
                    {theme.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Role
              <select value={role} onChange={(event) => setRole(event.target.value as Role)} aria-label="Role switcher">
                {ROLES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </header>
        <div className="tabs">
          <button type="button" className={centerTab === "chat" ? "on" : ""} onClick={() => setCenterTab("chat")}>
            Chat
          </button>
          <button type="button" className={centerTab === "inbox" ? "on" : ""} onClick={() => setCenterTab("inbox")}>
            Inbox
          </button>
        </div>
        <div className="center-body">{centerTab === "chat" ? chatView : inboxView}</div>
        {composer}
      </section>

      {preview}
    </div>
  );
}
