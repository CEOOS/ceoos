/**
 * Copyright (c) 2026 TYNK SRL
 * SPDX-License-Identifier: Elastic-2.0
 */
export const UI_LOCALES = ["en", "it", "fr", "es", "pt-BR", "de"] as const;
export type UiLocale = (typeof UI_LOCALES)[number];

export const UI_LOCALE_LABELS: Record<UiLocale, string> = {
  en: "EN",
  it: "IT",
  fr: "FR",
  es: "ES",
  "pt-BR": "PT-BR",
  de: "DE",
};

type Messages = {
  theme: string;
  uiLanguage: string;
  role: string;
  chat: string;
  inbox: string;
  preview: string;
  vault: string;
  send: string;
  askGrok: string;
  viewerChat: string;
  unassigned: string;
  vertical: string;
  folder: string;
  assign: string;
  liveVault: string;
  airGapped: string;
  pulse: string;
  keyFacts: string;
  events: string;
  fullInbox: string;
  discussInChat: string;
  status: string;
  priority: string;
  all: string;
  unread: string;
  pending: string;
  done: string;
  due: string;
  scheduled: string;
  high: string;
  medium: string;
  low: string;
  inboxDetails: string;
};

const MESSAGES: Record<UiLocale, Messages> = {
  en: {
    theme: "Theme",
    uiLanguage: "UI Language",
    role: "Role",
    chat: "Chat",
    inbox: "Inbox",
    preview: "Preview",
    vault: "Vault",
    send: "Send",
    askGrok: "Ask Grok about this",
    viewerChat: "Viewer role cannot send chat",
    unassigned: "Unassigned",
    vertical: "Vertical",
    folder: "Folder",
    assign: "Assign to Vertical / Folder",
    liveVault: "Live · Vault",
    airGapped: "Air-Gapped",
    pulse: "Pulse",
    keyFacts: "Key Facts",
    events: "Recent & Upcoming Events",
    fullInbox: "Full Inbox",
    discussInChat: "Discuss in Chat",
    status: "Status",
    priority: "Priority",
    all: "All",
    unread: "Unread",
    pending: "Pending",
    done: "Done",
    due: "Due",
    scheduled: "Scheduled",
    high: "High",
    medium: "Medium",
    low: "Low",
    inboxDetails: "Inbox details",
  },
  it: {
    theme: "Tema",
    uiLanguage: "Lingua UI",
    role: "Ruolo",
    chat: "Chat",
    inbox: "Posta",
    preview: "Anteprima",
    vault: "Vault",
    send: "Invia",
    askGrok: "Chiedi a Grok",
    viewerChat: "Il ruolo Viewer non può inviare chat",
    unassigned: "Non assegnati",
    vertical: "Verticale",
    folder: "Cartella",
    assign: "Assegna a verticale / cartella",
    liveVault: "Live · Vault",
    airGapped: "Air-Gapped",
    pulse: "Pulse",
    keyFacts: "Fatti chiave",
    events: "Eventi recenti e in arrivo",
    fullInbox: "Posta completa",
    discussInChat: "Discuti in Chat",
    status: "Stato",
    priority: "Priorità",
    all: "Tutti",
    unread: "Non letti",
    pending: "In sospeso",
    done: "Fatto",
    due: "In scadenza",
    scheduled: "Programmato",
    high: "Alta",
    medium: "Media",
    low: "Bassa",
    inboxDetails: "Dettagli posta",
  },
  fr: {
    theme: "Thème",
    uiLanguage: "Langue UI",
    role: "Rôle",
    chat: "Chat",
    inbox: "Boîte",
    preview: "Aperçu",
    vault: "Vault",
    send: "Envoyer",
    askGrok: "Demander à Grok",
    viewerChat: "Le rôle Viewer ne peut pas envoyer de chat",
    unassigned: "Non classé",
    vertical: "Verticale",
    folder: "Dossier",
    assign: "Assigner à une verticale / un dossier",
    liveVault: "Live · Vault",
    airGapped: "Air-Gapped",
    pulse: "Pulse",
    keyFacts: "Faits clés",
    events: "Événements récents et à venir",
    fullInbox: "Boîte complète",
    discussInChat: "Discuter dans le Chat",
    status: "Statut",
    priority: "Priorité",
    all: "Tous",
    unread: "Non lus",
    pending: "En attente",
    done: "Terminé",
    due: "À échéance",
    scheduled: "Planifié",
    high: "Haute",
    medium: "Moyenne",
    low: "Basse",
    inboxDetails: "Détails de la boîte",
  },
  es: {
    theme: "Tema",
    uiLanguage: "Idioma UI",
    role: "Rol",
    chat: "Chat",
    inbox: "Bandeja",
    preview: "Vista",
    vault: "Vault",
    send: "Enviar",
    askGrok: "Preguntar a Grok",
    viewerChat: "El rol Viewer no puede enviar chat",
    unassigned: "Sin asignar",
    vertical: "Vertical",
    folder: "Carpeta",
    assign: "Asignar a vertical / carpeta",
    liveVault: "Live · Vault",
    airGapped: "Air-Gapped",
    pulse: "Pulse",
    keyFacts: "Hechos clave",
    events: "Eventos recientes y próximos",
    fullInbox: "Bandeja completa",
    discussInChat: "Hablar en el Chat",
    status: "Estado",
    priority: "Prioridad",
    all: "Todos",
    unread: "No leídos",
    pending: "Pendiente",
    done: "Hecho",
    due: "Vence",
    scheduled: "Programado",
    high: "Alta",
    medium: "Media",
    low: "Baja",
    inboxDetails: "Detalles de bandeja",
  },
  "pt-BR": {
    theme: "Tema",
    uiLanguage: "Idioma UI",
    role: "Papel",
    chat: "Chat",
    inbox: "Caixa",
    preview: "Prévia",
    vault: "Vault",
    send: "Enviar",
    askGrok: "Perguntar ao Grok",
    viewerChat: "O papel Viewer não pode enviar chat",
    unassigned: "Não atribuídos",
    vertical: "Vertical",
    folder: "Pasta",
    assign: "Atribuir a vertical / pasta",
    liveVault: "Live · Vault",
    airGapped: "Air-Gapped",
    pulse: "Pulse",
    keyFacts: "Fatos-chave",
    events: "Eventos recentes e próximos",
    fullInbox: "Caixa completa",
    discussInChat: "Discutir no Chat",
    status: "Status",
    priority: "Prioridade",
    all: "Todos",
    unread: "Não lidos",
    pending: "Pendente",
    done: "Concluído",
    due: "Vence",
    scheduled: "Agendado",
    high: "Alta",
    medium: "Média",
    low: "Baixa",
    inboxDetails: "Detalhes da caixa",
  },
  de: {
    theme: "Thema",
    uiLanguage: "UI-Sprache",
    role: "Rolle",
    chat: "Chat",
    inbox: "Eingang",
    preview: "Vorschau",
    vault: "Vault",
    send: "Senden",
    askGrok: "Grok fragen",
    viewerChat: "Die Rolle Viewer kann keinen Chat senden",
    unassigned: "Nicht zugeordnet",
    vertical: "Vertical",
    folder: "Ordner",
    assign: "Vertical / Ordner zuweisen",
    liveVault: "Live · Vault",
    airGapped: "Air-Gapped",
    pulse: "Pulse",
    keyFacts: "Kernfakten",
    events: "Aktuelle und kommende Ereignisse",
    fullInbox: "Gesamter Eingang",
    discussInChat: "Im Chat besprechen",
    status: "Status",
    priority: "Priorität",
    all: "Alle",
    unread: "Ungelesen",
    pending: "Offen",
    done: "Erledigt",
    due: "Fällig",
    scheduled: "Geplant",
    high: "Hoch",
    medium: "Mittel",
    low: "Niedrig",
    inboxDetails: "Eingangsdetails",
  },
};

export function t(locale: UiLocale): Messages {
  return MESSAGES[locale];
}

export function localizedLabel(
  locale: UiLocale,
  fallback: string,
  displayLabels?: Record<string, string>,
  nativeLabel?: string,
): string {
  return displayLabels?.[locale] ?? displayLabels?.en ?? nativeLabel ?? fallback;
}

export function jurisdictionBadge(country?: string, accountingStandard?: string): string | null {
  if (!country || !accountingStandard) return null;
  const short = accountingStandard.includes("OIC")
    ? "OIC"
    : accountingStandard.includes("PCG")
      ? "PCG"
      : accountingStandard;
  return `${country} · ${short}`;
}
