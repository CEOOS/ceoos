/**
 * Copyright (c) 2026 TYNK SRL
 * SPDX-License-Identifier: Elastic-2.0
 */
import businessManifest from "@examples/demo-vault/_OS/manifest.json";
import businessSnapshot from "@examples/demo-vault/_OS/ui_versions/v1/manifest.json";
import businessChangeCard from "@examples/demo-vault/_OS/ui_versions/change-card.json";
import cashFlow from "@examples/demo-vault/_OS/artifacts/cash-flow-bridge.json";
import monthlyPnl from "@examples/demo-vault/_OS/artifacts/monthly-pnl.json";
import cpbRadar from "@examples/demo-vault/_OS/artifacts/cpb-radar.json";
import vatAudit from "@examples/demo-vault/_OS/artifacts/vat-audit.json";
import legalMemo from "@examples/demo-vault/_OS/artifacts/legal-memo.json";
import unassignedReceipts from "@examples/demo-vault/_OS/artifacts/unassigned-receipts.json";
import osChangeCard from "@examples/demo-vault/_OS/artifacts/os-change-card.json";
import disclosureLedger from "@examples/demo-vault/_OS/artifacts/disclosure-ledger.json";
import roundInfoPack from "@examples/demo-vault/_OS/artifacts/round-info-pack.json";
import investorMemos from "@examples/demo-vault/_OS/artifacts/investor-memos.json";
import inboundRequests from "@examples/demo-vault/_OS/artifacts/inbound-requests.json";
import socialEditorial from "@examples/demo-vault/_OS/artifacts/social-editorial.json";
import creatorMonetization from "@examples/demo-vault/_OS/artifacts/creator-monetization.json";
import advCampaigns from "@examples/demo-vault/_OS/artifacts/adv-campaigns.json";
import mediaKit from "@examples/demo-vault/_OS/artifacts/media-kit.json";
import onlineSales from "@examples/demo-vault/_OS/artifacts/online-sales.json";
import b2bPipeline from "@examples/demo-vault/_OS/artifacts/b2b-pipeline.json";
import personalManifest from "@examples/demo-personal-vault/_OS/manifest.json";
import householdCash from "@examples/demo-personal-vault/_OS/artifacts/household-cash.json";
import readingNotes from "@examples/demo-personal-vault/_OS/artifacts/reading-notes.json";
import franceManifest from "@examples/demo-france-vault/_OS/manifest.json";
import franceSnapshot from "@examples/demo-france-vault/_OS/ui_versions/v1/manifest.json";
import francePnl from "@examples/demo-france-vault/_OS/artifacts/monthly-pnl.json";
import franceCash from "@examples/demo-france-vault/_OS/artifacts/cash-flow-bridge.json";
import franceDisclosure from "@examples/demo-france-vault/_OS/artifacts/disclosure-ledger.json";
import franceRound from "@examples/demo-france-vault/_OS/artifacts/round-info-pack.json";
import franceMemos from "@examples/demo-france-vault/_OS/artifacts/investor-memos.json";
import franceInbound from "@examples/demo-france-vault/_OS/artifacts/inbound-requests.json";
import franceSocial from "@examples/demo-france-vault/_OS/artifacts/social-editorial.json";
import franceCreator from "@examples/demo-france-vault/_OS/artifacts/creator-monetization.json";
import franceAds from "@examples/demo-france-vault/_OS/artifacts/adv-campaigns.json";
import franceMedia from "@examples/demo-france-vault/_OS/artifacts/media-kit.json";
import franceSales from "@examples/demo-france-vault/_OS/artifacts/online-sales.json";
import francePipeline from "@examples/demo-france-vault/_OS/artifacts/b2b-pipeline.json";
import weeklyCashBrief from "@examples/demo-vault/_OS/routines/weekly-cash-brief.json";
import salesWebhookSync from "@examples/demo-vault/_OS/routines/sales-webhook-sync.json";
import slackPulseDigest from "@examples/demo-vault/_OS/routines/slack-pulse-digest.json";
import monthEndClose from "@examples/demo-vault/_OS/routines/month-end-close.json";
import creatorEditorialDraft from "@examples/demo-vault/_OS/routines/creator-editorial-draft.json";
import investorMemoDraft from "@examples/demo-vault/_OS/routines/investor-memo-draft.json";
import pipelineDigest from "@examples/demo-vault/_OS/routines/pipeline-digest.json";
import weekendPlanReview from "@examples/demo-personal-vault/_OS/routines/weekend-plan-review.json";
import householdCashCheck from "@examples/demo-personal-vault/_OS/routines/household-cash-check.json";
import pcgMonthBrief from "@examples/demo-france-vault/_OS/routines/pcg-month-brief.json";
import type {
  Artifact,
  ChangeCard,
  ChatMessage,
  InboxItem,
  Manifest,
  PulseSnapshot,
  Routine,
  VaultSummary,
} from "../types";

export interface VaultSeed {
  summary: VaultSummary;
  manifest: Manifest;
  snapshot: Manifest;
  artifacts: Artifact[];
  changeCard: ChangeCard | null;
  inbox: InboxItem[];
  chat: ChatMessage[];
  pulse: PulseSnapshot;
  routines: Routine[];
}

function clone<T>(value: T): T {
  return structuredClone(value);
}

export const VAULT_SEEDS: VaultSeed[] = [
  {
    summary: {
      vaultId: "demo-business-vault",
      entityName: "Acme Italia S.r.l.",
      kind: "business",
    },
    manifest: clone(businessManifest as Manifest),
    snapshot: clone(businessSnapshot as Manifest),
    artifacts: clone([
      cashFlow,
      monthlyPnl,
      cpbRadar,
      vatAudit,
      legalMemo,
      unassignedReceipts,
      osChangeCard,
      disclosureLedger,
      roundInfoPack,
      investorMemos,
      inboundRequests,
      socialEditorial,
      creatorMonetization,
      advCampaigns,
      mediaKit,
      onlineSales,
      b2bPipeline,
    ] as Artifact[]),
    changeCard: clone(businessChangeCard as ChangeCard),
    routines: clone([
      weeklyCashBrief,
      salesWebhookSync,
      slackPulseDigest,
      monthEndClose,
      creatorEditorialDraft,
      investorMemoDraft,
      pipelineDigest,
    ] as Routine[]),
    inbox: [
      {
        id: "inbox-receipts",
        title: "Assign Unassigned Receipts Pack",
        detail: "Synthetic receipts are waiting for a Vertical or Folder.",
        artifactId: "unassigned-receipts",
        status: "unread",
        priority: "high",
        displayLabels: {
          en: "Assign Unassigned Receipts Pack",
          it: "Assegna il pacchetto ricevute",
          fr: "Assigner le lot de reçus",
          es: "Asignar el paquete de recibos",
          "pt-BR": "Atribuir o pacote de recibos",
          de: "Belegpaket zuordnen",
        },
      },
      {
        id: "inbox-vat",
        title: "VAT Audit has a review check",
        detail: "Period cut-off is marked review in the demo checklist.",
        artifactId: "vat-audit",
        status: "pending",
        priority: "medium",
        displayLabels: {
          en: "VAT Audit has a review check",
          it: "L'audit IVA ha un controllo da rivedere",
          fr: "L'audit TVA a un contrôle à revoir",
          es: "La auditoría de IVA tiene una revisión",
          "pt-BR": "A auditoria de IVA tem um item para revisar",
          de: "USt-Prüfung hat einen Review-Punkt",
        },
      },
      {
        id: "inbox-investor",
        title: "Inbound investor request awaiting pack review",
        detail: "Demo Investor North asked for the staged round info pack.",
        artifactId: "inbound-requests",
        status: "unread",
        priority: "high",
        displayLabels: {
          en: "Inbound investor request awaiting pack review",
          it: "Richiesta investitore in attesa di revisione pack",
          fr: "Demande investisseur en attente de revue du pack",
          es: "Solicitud de inversor pendiente de revisión del pack",
          "pt-BR": "Pedido de investidor aguardando revisão do pacote",
          de: "Investorenanfrage wartet auf Paketprüfung",
        },
      },
      {
        id: "inbox-team-sales-approve",
        title: "Approve Sales webhook sync",
        detail: "Team lane step waiting for Owner approval inside this Business Vault.",
        status: "pending",
        priority: "high",
        kind: "team_task",
        routineId: "sales-webhook-sync",
        routineStepId: "approve",
        assignee: {
          label: "Owner",
          role: "Owner",
          displayLabels: { en: "Owner", it: "Owner", fr: "Owner", es: "Owner", "pt-BR": "Owner", de: "Owner" },
        },
        displayLabels: {
          en: "Approve Sales webhook sync",
          it: "Approva Sync webhook vendite",
          fr: "Approuver le sync webhook ventes",
          es: "Aprobar sync webhook de ventas",
          "pt-BR": "Aprovar sync de webhook de vendas",
          de: "Sales-Webhook-Sync freigeben",
        },
      },
      {
        id: "inbox-team-month-end",
        title: "VAT review for month-end close",
        detail: "Assigned to the demo accountant before the close memo is drafted.",
        status: "pending",
        priority: "high",
        kind: "team_task",
        routineId: "month-end-close",
        routineStepId: "review",
        assignee: {
          label: "Demo Accountant",
          role: "Advisor",
          displayLabels: {
            en: "Demo Accountant",
            it: "Commercialista demo",
            fr: "Expert-comptable démo",
            es: "Contable demo",
            "pt-BR": "Contador demo",
            de: "Demo-Steuerberater",
          },
        },
        displayLabels: {
          en: "VAT review for month-end close",
          it: "Revisione IVA per chiusura di fine mese",
          fr: "Revue TVA pour la clôture de fin de mois",
          es: "Revisión de IVA para el cierre de fin de mes",
          "pt-BR": "Revisão de IVA para o fechamento de fim de mês",
          de: "USt-Prüfung für den Monatsabschluss",
        },
      },
      {
        id: "inbox-run-sales-webhook-sync",
        title: "Sales webhook sync running",
        detail: "Routine is waiting on the Team approval step in this Vault.",
        artifactId: "online-sales",
        status: "unread",
        priority: "medium",
        kind: "routine_run",
        routineId: "sales-webhook-sync",
        runStatus: "running",
        at: "2026-12-22T07:14:00Z",
        displayLabels: {
          en: "Sales webhook sync running",
          it: "Sync webhook vendite in corso",
          fr: "Sync webhook ventes en cours",
          es: "Sync webhook de ventas en curso",
          "pt-BR": "Sync de webhook de vendas em execução",
          de: "Sales-Webhook-Sync läuft",
        },
      },
      {
        id: "inbox-run-weekly-cash-brief",
        title: "Weekly cash brief completed",
        detail: "Cash brief finished inside Acme Italia S.r.l. only.",
        artifactId: "cash-flow-bridge",
        status: "unread",
        priority: "low",
        kind: "routine_run",
        routineId: "weekly-cash-brief",
        runStatus: "completed",
        at: "2026-12-21T08:00:00Z",
        displayLabels: {
          en: "Weekly cash brief completed",
          it: "Brief cassa settimanale completato",
          fr: "Brief trésorerie hebdomadaire terminé",
          es: "Brief de caja semanal completado",
          "pt-BR": "Brief de caixa semanal concluído",
          de: "Wöchentliches Cash-Briefing abgeschlossen",
        },
      },
    ],
    pulse: {
      facts: [
        {
          id: "fact-jurisdiction",
          label: "Jurisdiction",
          value: "IT · S.r.l. · OIC · EUR",
          displayLabels: { en: "Jurisdiction", it: "Giurisdizione", fr: "Juridiction", es: "Jurisdicción", "pt-BR": "Jurisdição", de: "Rechtsraum" },
        },
        {
          id: "fact-cash",
          label: "Closing cash",
          value: "€134,000",
          displayLabels: { en: "Closing cash", it: "Cassa di chiusura", fr: "Trésorerie de clôture", es: "Caja de cierre", "pt-BR": "Caixa final", de: "Schlussbestand" },
        },
        {
          id: "fact-steward",
          label: "Steward",
          value: "Bound to Acme Italia S.r.l. only",
          displayLabels: { en: "Steward", it: "Steward", fr: "Steward", es: "Steward", "pt-BR": "Steward", de: "Steward" },
          displayValues: {
            en: "Bound to Acme Italia S.r.l. only",
            it: "Vincolato solo ad Acme Italia S.r.l.",
            fr: "Lié uniquement à Acme Italia S.r.l.",
            es: "Vinculado solo a Acme Italia S.r.l.",
            "pt-BR": "Vinculado apenas à Acme Italia S.r.l.",
            de: "Nur an Acme Italia S.r.l. gebunden",
          },
        },
      ],
      events: [
        {
          id: "evt-pnl",
          title: "November P&L snapshot refreshed",
          at: "2026-12-18T09:00:00Z",
          kind: "recent",
          status: "done",
          displayLabels: { en: "November P&L snapshot refreshed", it: "Snapshot P&L di novembre aggiornato", fr: "Instantané P&L de novembre actualisé", es: "Instantánea de PyG de noviembre actualizada", "pt-BR": "Snapshot da DRE de novembro atualizado", de: "November-GuV aktualisiert" },
        },
        {
          id: "evt-vat",
          title: "VAT period cut-off review",
          at: "2026-12-28T09:00:00Z",
          kind: "upcoming",
          status: "due",
          displayLabels: { en: "VAT period cut-off review", it: "Revisione cut-off periodo IVA", fr: "Revue de cut-off TVA", es: "Revisión de corte de IVA", "pt-BR": "Revisão de corte do IVA", de: "USt-Periodenabschluss prüfen" },
        },
        {
          id: "evt-round",
          title: "Demo Series A pack readiness review",
          at: "2026-12-30T10:00:00Z",
          kind: "upcoming",
          status: "scheduled",
          displayLabels: { en: "Demo Series A pack readiness review", it: "Revisione readiness pack Series A demo", fr: "Revue de préparation du pack Series A démo", es: "Revisión de preparación del pack Series A demo", "pt-BR": "Revisão de prontidão do pacote Series A demo", de: "Readiness-Review des Demo-Series-A-Pakets" },
        },
      ],
    },
    chat: [
      {
        id: "b1",
        role: "steward",
        text: "Steward for Acme Italia S.r.l. is bound to this Business Vault only. Ask about Cash Flow Bridge, P&L, CPB Radar, or VAT Audit.",
      },
    ],
  },
  {
    summary: {
      vaultId: "demo-personal-vault",
      entityName: "Demo Personal Vault",
      kind: "personal",
    },
    manifest: clone(personalManifest as Manifest),
    snapshot: clone(personalManifest as Manifest),
    artifacts: clone([householdCash, readingNotes] as Artifact[]),
    changeCard: null,
    inbox: [
      {
        id: "inbox-household",
        title: "Household Cash Snapshot updated",
        detail: "Fictional personal figures refreshed inside this Vault only.",
        artifactId: "household-cash",
        status: "unread",
        priority: "low",
        displayLabels: {
          en: "Household Cash Snapshot updated",
          it: "Snapshot cassa familiare aggiornato",
          fr: "Instantané de trésorerie du foyer mis à jour",
          es: "Instantánea de caja del hogar actualizada",
          "pt-BR": "Snapshot de caixa doméstico atualizado",
          de: "Haushaltskassen-Snapshot aktualisiert",
        },
      },
      {
        id: "inbox-run-household-cash-check",
        title: "Household cash check completed",
        detail: "Personal routine finished inside Demo Personal Vault only.",
        artifactId: "household-cash",
        status: "unread",
        priority: "low",
        kind: "routine_run",
        routineId: "household-cash-check",
        runStatus: "completed",
        at: "2026-12-19T19:00:00Z",
        displayLabels: {
          en: "Household cash check completed",
          it: "Controllo cassa familiare completato",
          fr: "Contrôle de trésorerie du foyer terminé",
          es: "Control de caja del hogar completado",
          "pt-BR": "Checagem de caixa doméstico concluída",
          de: "Haushaltskassenprüfung abgeschlossen",
        },
      },
    ],
    pulse: {
      facts: [
        {
          id: "fact-kind",
          label: "Vault kind",
          value: "Personal · air-gapped",
          displayLabels: { en: "Vault kind", it: "Tipo di Vault", fr: "Type de Vault", es: "Tipo de Vault", "pt-BR": "Tipo de Vault", de: "Vault-Typ" },
        },
        {
          id: "fact-cash",
          label: "Household cash",
          value: "€2,150",
          displayLabels: { en: "Household cash", it: "Cassa familiare", fr: "Trésorerie du foyer", es: "Caja del hogar", "pt-BR": "Caixa doméstico", de: "Haushaltskasse" },
        },
        {
          id: "fact-steward",
          label: "Steward",
          value: "Bound to Demo Personal Vault only",
          displayLabels: { en: "Steward", it: "Steward", fr: "Steward", es: "Steward", "pt-BR": "Steward", de: "Steward" },
          displayValues: {
            en: "Bound to Demo Personal Vault only",
            it: "Vincolato solo al Demo Personal Vault",
            fr: "Lié uniquement au Demo Personal Vault",
            es: "Vinculado solo al Demo Personal Vault",
            "pt-BR": "Vinculado apenas ao Demo Personal Vault",
            de: "Nur an Demo Personal Vault gebunden",
          },
        },
      ],
      events: [
        {
          id: "evt-notes",
          title: "Weekend reading notes updated",
          at: "2026-12-20T18:00:00Z",
          kind: "recent",
          status: "done",
          displayLabels: { en: "Weekend reading notes updated", it: "Note di lettura del weekend aggiornate", fr: "Notes de lecture du week-end mises à jour", es: "Notas de lectura del fin de semana actualizadas", "pt-BR": "Notas de leitura do fim de semana atualizadas", de: "Wochenend-Lesenotizen aktualisiert" },
        },
        {
          id: "evt-plan",
          title: "Weekend Plan review",
          at: "2026-12-26T10:00:00Z",
          kind: "upcoming",
          status: "scheduled",
          displayLabels: { en: "Weekend Plan review", it: "Revisione piano weekend", fr: "Revue du plan week-end", es: "Revisión del plan de fin de semana", "pt-BR": "Revisão do plano de fim de semana", de: "Wochenendplan prüfen" },
        },
      ],
    },
    chat: [
      {
        id: "p1",
        role: "steward",
        text: "Steward for Demo Personal Vault is isolated. Business Artifacts from Acme Italia S.r.l. are not available here.",
      },
    ],
    routines: clone([weekendPlanReview, householdCashCheck] as Routine[]),
  },
  {
    summary: {
      vaultId: "demo-france-vault",
      entityName: "Demo Atelier SAS",
      kind: "business",
    },
    manifest: clone(franceManifest as Manifest),
    snapshot: clone(franceSnapshot as Manifest),
    artifacts: clone([
      franceCash,
      francePnl,
      franceDisclosure,
      franceRound,
      franceMemos,
      franceInbound,
      franceSocial,
      franceCreator,
      franceAds,
      franceMedia,
      franceSales,
      francePipeline,
    ] as Artifact[]),
    changeCard: null,
    inbox: [
      {
        id: "inbox-pcg",
        title: "PCG Monthly P&L ready",
        detail: "Synthetic French SAS statements can be read in any UI language.",
        artifactId: "monthly-pnl",
        status: "unread",
        priority: "medium",
        displayLabels: {
          en: "PCG Monthly P&L ready",
          it: "P&L mensile PCG pronto",
          fr: "Compte de résultat PCG prêt",
          es: "PyG mensual PCG lista",
          "pt-BR": "DRE mensal PCG pronta",
          de: "Monatliche PCG-GuV bereit",
        },
      },
      {
        id: "inbox-run-pcg-month-brief",
        title: "PCG month brief completed",
        detail: "French Vault routine finished inside Demo Atelier SAS only.",
        artifactId: "monthly-pnl",
        status: "unread",
        priority: "low",
        kind: "routine_run",
        routineId: "pcg-month-brief",
        runStatus: "completed",
        at: "2026-12-01T09:00:00Z",
        displayLabels: {
          en: "PCG month brief completed",
          it: "Brief mensile PCG completato",
          fr: "Brief mensuel PCG terminé",
          es: "Brief mensual PCG completado",
          "pt-BR": "Brief mensal PCG concluído",
          de: "Monatliches PCG-Briefing abgeschlossen",
        },
      },
    ],
    pulse: {
      facts: [
        {
          id: "fact-jurisdiction",
          label: "Jurisdiction",
          value: "FR · SAS · PCG · EUR",
          displayLabels: { en: "Jurisdiction", it: "Giurisdizione", fr: "Juridiction", es: "Jurisdicción", "pt-BR": "Jurisdição", de: "Rechtsraum" },
        },
        {
          id: "fact-cash",
          label: "Closing cash",
          value: "€91,000",
          displayLabels: { en: "Closing cash", it: "Cassa di chiusura", fr: "Trésorerie de clôture", es: "Caja de cierre", "pt-BR": "Caixa final", de: "Schlussbestand" },
        },
        {
          id: "fact-steward",
          label: "Steward",
          value: "Bound to Demo Atelier SAS only",
          displayLabels: { en: "Steward", it: "Steward", fr: "Steward", es: "Steward", "pt-BR": "Steward", de: "Steward" },
          displayValues: {
            en: "Bound to Demo Atelier SAS only",
            it: "Vincolato solo a Demo Atelier SAS",
            fr: "Lié uniquement à Demo Atelier SAS",
            es: "Vinculado solo a Demo Atelier SAS",
            "pt-BR": "Vinculado apenas à Demo Atelier SAS",
            de: "Nur an Demo Atelier SAS gebunden",
          },
        },
      ],
      events: [
        {
          id: "evt-pcg",
          title: "PCG monthly statements published",
          at: "2026-12-19T08:30:00Z",
          kind: "recent",
          status: "done",
          displayLabels: { en: "PCG monthly statements published", it: "Prospetti mensili PCG pubblicati", fr: "États mensuels PCG publiés", es: "Estados mensuales PCG publicados", "pt-BR": "Demonstrações mensais PCG publicadas", de: "Monatliche PCG-Abschlüsse veröffentlicht" },
        },
        {
          id: "evt-year-end",
          title: "Year-end PCG close",
          at: "2026-12-31T16:00:00Z",
          kind: "upcoming",
          status: "scheduled",
          displayLabels: { en: "Year-end PCG close", it: "Chiusura PCG di fine anno", fr: "Clôture PCG de fin d'exercice", es: "Cierre PCG de fin de año", "pt-BR": "Fechamento PCG de fim de ano", de: "PCG-Jahresabschluss" },
        },
      ],
    },
    chat: [
      {
        id: "f1",
        role: "steward",
        text: "Steward for Demo Atelier SAS is bound to this French Vault only. PCG statutory labels stay native; the UI language is independent.",
      },
    ],
    routines: clone([pcgMonthBrief] as Routine[]),
  },
];

export function listVaultSummaries(): VaultSummary[] {
  return VAULT_SEEDS.map((seed) => seed.summary);
}

export function getSeed(vaultId: string): VaultSeed {
  const seed = VAULT_SEEDS.find((item) => item.summary.vaultId === vaultId);
  if (!seed) throw new Error(`Unknown demo vault: ${vaultId}`);
  return clone(seed);
}
