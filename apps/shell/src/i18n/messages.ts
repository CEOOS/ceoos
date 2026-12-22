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
  signIn: string;
  signInHint: string;
  continueWith: string;
  loginPrivacy: string;
  signedInWith: string;
  signOut: string;
  routines: string;
  routinesHint: string;
  textual: string;
  flow: string;
  trigger: string;
  cron: string;
  webhook: string;
  slack: string;
  manual: string;
  runNow: string;
  lastRun: string;
  neverRun: string;
  success: string;
  failed: string;
  running: string;
  guardrails: string;
  steps: string;
  expectedOutputs: string;
  instructions: string;
  flowPipeline: string;
  manualCard: string;
  chatInput: string;
  task: string;
  approvalGate: string;
  idle: string;
  waiting: string;
  skipped: string;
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
    signIn: "Sign in",
    signInHint: "Continue with Grok, Claude, or ChatGPT.",
    continueWith: "Continue with",
    loginPrivacy: "Chats stay 100% private per user. Only the Owner can apply /_OS/ Change Cards.",
    signedInWith: "Signed in with",
    signOut: "Sign out",
    routines: "Routines",
    routinesHint: "Vault-scoped automations. Routines never cross Vaults.",
    textual: "Textual",
    flow: "Flow",
    trigger: "Trigger",
    cron: "Cron",
    webhook: "Webhook",
    slack: "Slack",
    manual: "Manual",
    runNow: "Run now",
    lastRun: "Last run",
    neverRun: "Never run",
    success: "Success",
    failed: "Failed",
    running: "Running",
    guardrails: "Guardrails",
    steps: "Steps",
    expectedOutputs: "Expected outputs",
    instructions: "Instructions",
    flowPipeline: "Flow pipeline",
    manualCard: "Manual Card",
    chatInput: "Chat Input",
    task: "Task",
    approvalGate: "Approval gate",
    idle: "Idle",
    waiting: "Waiting",
    skipped: "Skipped",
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
    signIn: "Accedi",
    signInHint: "Continua con Grok, Claude o ChatGPT.",
    continueWith: "Continua con",
    loginPrivacy: "Le chat restano private per utente. Solo l'Owner può applicare le Change Card /_OS/.",
    signedInWith: "Accesso con",
    signOut: "Esci",
    routines: "Routine",
    routinesHint: "Automazioni isolate nel Vault. Le routine non attraversano i Vault.",
    textual: "Testuale",
    flow: "Flusso",
    trigger: "Trigger",
    cron: "Cron",
    webhook: "Webhook",
    slack: "Slack",
    manual: "Manuale",
    runNow: "Esegui ora",
    lastRun: "Ultima esecuzione",
    neverRun: "Mai eseguita",
    success: "Successo",
    failed: "Fallita",
    running: "In corso",
    guardrails: "Vincoli",
    steps: "Passi",
    expectedOutputs: "Output attesi",
    instructions: "Istruzioni",
    flowPipeline: "Pipeline del flusso",
    manualCard: "Scheda manuale",
    chatInput: "Input Chat",
    task: "Task",
    approvalGate: "Gate di approvazione",
    idle: "Inattivo",
    waiting: "In attesa",
    skipped: "Saltato",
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
    signIn: "Connexion",
    signInHint: "Continuer avec Grok, Claude ou ChatGPT.",
    continueWith: "Continuer avec",
    loginPrivacy: "Les chats restent privés par utilisateur. Seul l'Owner peut appliquer les Change Cards /_OS/.",
    signedInWith: "Connecté avec",
    signOut: "Déconnexion",
    routines: "Routines",
    routinesHint: "Automatisations isolées dans le Vault. Les routines ne traversent jamais les Vaults.",
    textual: "Textuel",
    flow: "Flux",
    trigger: "Déclencheur",
    cron: "Cron",
    webhook: "Webhook",
    slack: "Slack",
    manual: "Manuel",
    runNow: "Exécuter",
    lastRun: "Dernière exécution",
    neverRun: "Jamais exécutée",
    success: "Succès",
    failed: "Échec",
    running: "En cours",
    guardrails: "Garde-fous",
    steps: "Étapes",
    expectedOutputs: "Sorties attendues",
    instructions: "Instructions",
    flowPipeline: "Pipeline du flux",
    manualCard: "Carte manuelle",
    chatInput: "Saisie Chat",
    task: "Tâche",
    approvalGate: "Porte d'approbation",
    idle: "Inactif",
    waiting: "En attente",
    skipped: "Ignoré",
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
    signIn: "Entrar",
    signInHint: "Continúa con Grok, Claude o ChatGPT.",
    continueWith: "Continuar con",
    loginPrivacy: "Los chats son privados por usuario. Solo el Owner puede aplicar Change Cards /_OS/.",
    signedInWith: "Sesión con",
    signOut: "Salir",
    routines: "Rutinas",
    routinesHint: "Automatizaciones aisladas en el Vault. Las rutinas nunca cruzan Vaults.",
    textual: "Textual",
    flow: "Flujo",
    trigger: "Disparador",
    cron: "Cron",
    webhook: "Webhook",
    slack: "Slack",
    manual: "Manual",
    runNow: "Ejecutar ahora",
    lastRun: "Última ejecución",
    neverRun: "Nunca ejecutada",
    success: "Éxito",
    failed: "Fallida",
    running: "En curso",
    guardrails: "Salvaguardas",
    steps: "Pasos",
    expectedOutputs: "Salidas esperadas",
    instructions: "Instrucciones",
    flowPipeline: "Pipeline del flujo",
    manualCard: "Tarjeta manual",
    chatInput: "Entrada de Chat",
    task: "Tarea",
    approvalGate: "Puerta de aprobación",
    idle: "Inactivo",
    waiting: "En espera",
    skipped: "Omitido",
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
    signIn: "Entrar",
    signInHint: "Continue com Grok, Claude ou ChatGPT.",
    continueWith: "Continuar com",
    loginPrivacy: "Os chats permanecem privados por usuário. Somente o Owner pode aplicar Change Cards /_OS/.",
    signedInWith: "Conectado com",
    signOut: "Sair",
    routines: "Rotinas",
    routinesHint: "Automações isoladas no Vault. As rotinas nunca cruzam Vaults.",
    textual: "Textual",
    flow: "Fluxo",
    trigger: "Gatilho",
    cron: "Cron",
    webhook: "Webhook",
    slack: "Slack",
    manual: "Manual",
    runNow: "Executar agora",
    lastRun: "Última execução",
    neverRun: "Nunca executada",
    success: "Sucesso",
    failed: "Falhou",
    running: "Em execução",
    guardrails: "Salvaguardas",
    steps: "Etapas",
    expectedOutputs: "Saídas esperadas",
    instructions: "Instruções",
    flowPipeline: "Pipeline do fluxo",
    manualCard: "Cartão manual",
    chatInput: "Entrada do Chat",
    task: "Tarefa",
    approvalGate: "Portão de aprovação",
    idle: "Ocioso",
    waiting: "Aguardando",
    skipped: "Ignorado",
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
    signIn: "Anmelden",
    signInHint: "Weiter mit Grok, Claude oder ChatGPT.",
    continueWith: "Weiter mit",
    loginPrivacy: "Chats bleiben privat pro Nutzer. Nur der Owner kann /_OS/-Change Cards anwenden.",
    signedInWith: "Angemeldet mit",
    signOut: "Abmelden",
    routines: "Routinen",
    routinesHint: "Vault-gebundene Automatisierungen. Routinen wechseln nie den Vault.",
    textual: "Textuell",
    flow: "Ablauf",
    trigger: "Auslöser",
    cron: "Cron",
    webhook: "Webhook",
    slack: "Slack",
    manual: "Manuell",
    runNow: "Jetzt ausführen",
    lastRun: "Letzter Lauf",
    neverRun: "Nie ausgeführt",
    success: "Erfolg",
    failed: "Fehlgeschlagen",
    running: "Läuft",
    guardrails: "Leitplanken",
    steps: "Schritte",
    expectedOutputs: "Erwartete Ausgaben",
    instructions: "Anweisungen",
    flowPipeline: "Ablauf-Pipeline",
    manualCard: "Manuelle Karte",
    chatInput: "Chat-Eingabe",
    task: "Aufgabe",
    approvalGate: "Freigabe-Gate",
    idle: "Bereit",
    waiting: "Wartend",
    skipped: "Übersprungen",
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
