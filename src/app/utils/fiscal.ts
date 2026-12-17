import { createContext } from "react";

export const FISCAL_YEARS = Array.from({ length: 19 }, (_, i) => String(2022 + i));
export const TAX_PERIODS = ["Journalière", "Hebdomadaire", "Mensuelle", "Bimestrielle", "Trimestrielle", "Semestrielle (semi-annuelle)", "Annuelle", "Ponctuelle"];

// Interface de sélection provisoire : aucun code ni tarif réglementaire supposé.
export const REVENUE_OPTIONS = [
  { name: "Contribution foncière unique", category: "CFU", fixed: false, period: "Annuelle" },
  { name: "Patente", category: "Patentes", fixed: false, period: "Annuelle" },
  { name: "Droit de place au marché", category: "Marchés", fixed: true, period: "Journalière" },
  { name: "Droit de stationnement — moto-taxi", category: "Transport", fixed: true, period: "Journalière" },
  { name: "Droit de stationnement — taxi", category: "Transport", fixed: true, period: "Journalière" },
  { name: "Occupation du domaine public", category: "Domaine", fixed: true, period: "Mensuelle" },
  { name: "Taxe sur la publicité et les enseignes", category: "Publicité", fixed: true, period: "Annuelle" },
  { name: "Redevance d’enlèvement des ordures", category: "Services", fixed: true, period: "Mensuelle" },
  { name: "Droit d’abattage", category: "Services", fixed: true, period: "Ponctuelle" },
] as const;

export type NoticeIdentity = { recipientId?: string; signature?: string; stamp?: string };
export const NoticeContext = createContext<NoticeIdentity & { commune: string; officer?: string; year: string }>({
  commune: "Collectivité", year: String(new Date().getFullYear()),
});
export const currencyGNF = (amount: number) => `${new Intl.NumberFormat("fr-GN").format(amount)} GNF`;
