import React, { useRef, useState } from "react";
import * as LoginDialog from "@radix-ui/react-dialog";
import {
  Users, MapPin, CreditCard, FileBarChart2, BarChart2, Globe,
  ChevronRight, Check, Menu, X, ArrowRight, Zap, Shield,
  Clock, TrendingUp, Languages, Phone, Mail,
  CheckCircle2, AlertCircle, ChevronDown,
} from "lucide-react";
import type { TenantConfig } from "../App";
import { PlatformLogo } from "./BrandLogo";
import { LandingEcosystem, LandingHero, landingButton } from "./LandingShowcase";

// ─── i18n ──────────────────────────────────────────────────────────────────────

const T = {
  fr: {
    nav: { features: "Fonctionnalités", pricing: "Tarifs", testimonials: "Témoignages", contact: "Contact", login: "Se connecter", trial: "Essai gratuit 14j" },
    hero: {
      badge: "Plateforme certifiée Ministère de l'Administration Territoriale",
      h1a: "La plateforme fiscale",
      h1b: "des communes africaines",
      sub: "Recensez, taxez et recouvrez vos recettes communales avec SNRR — conçu pour l'Afrique francophone, déployé en 48h.",
      cta1: "Démarrer l'essai gratuit",
      cta2: "Voir la démo",
      social: "Déjà utilisé par",
      communes: "communes",
    },
    stats: [
      { v: "40+", l: "Communes actives" },
      { v: "2.4 Mrd", l: "GNF recouvrés" },
      { v: "98%", l: "Satisfaction client" },
      { v: "48h", l: "Délai de déploiement" },
    ],
    features: {
      title: "Tout ce dont votre commune a besoin",
      sub: "Six modules intégrés pour une gestion fiscale complète, de la géolocalisation au recouvrement.",
      items: [
        { icon: Users, title: "Recensement contribuables", desc: "Identification, géolocalisation GPS et gestion des contribuables avec photos et documents.", color: "#CE1126" },
        { icon: MapPin, title: "Cartographie SIG", desc: "Carte interactive multi-couches — satellite, topographie, mode sombre — avec localisation précise.", color: "#B8860B" },
        { icon: CreditCard, title: "Paiement électronique", desc: "Orange Money, MTN MoMo, virement bancaire, QR Code fiscal et reçu numérique instantané.", color: "#009460" },
        { icon: FileBarChart2, title: "Rapports & exports", desc: "Rapports PDF/Excel automatisés, tableaux de bord en temps réel, avis d'imposition.", color: "#1B3A6B" },
        { icon: BarChart2, title: "Business Intelligence", desc: "Analyses prédictives, détection d'anomalies, tendances de recouvrement et prévisions.", color: "#4A6B8A" },
        { icon: Globe, title: "Multi-sites & multi-langue", desc: "Gérez plusieurs communes depuis une seule console. Interface en français, anglais et plus.", color: "#8B0A5A" },
      ],
    },
    how: {
      title: "Opérationnel en 48 heures",
      steps: [
        { n: "01", t: "Inscription", d: "Créez votre compte et configurez votre profil communal en quelques minutes." },
        { n: "02", t: "Configuration", d: "Importez vos données existantes, personnalisez les modules selon vos besoins." },
        { n: "03", t: "Déploiement", d: "Formez vos agents et démarrez le recouvrement. Notre équipe vous accompagne." },
      ],
    },
    pricing: {
      title: "Des tarifs transparents",
      sub: "Essayez gratuitement 14 jours, sans carte bancaire. Souscription mensuelle ou annuelle (–20%).",
      toggleMonthly: "Mensuel",
      toggleAnnual: "Annuel",
      saveBadge: "Économisez 20%",
      annualNote: "Facturé annuellement",
      monthlyNote: "Facturé chaque mois",
      trial: {
        name: "Essai gratuit",
        price: "0",
        period: "14 jours",
        desc: "Toutes les fonctionnalités, sans engagement",
        features: ["Tous les modules inclus", "Jusqu'à 5 agents", "Support email", "Migration de données incluse", "Formation en ligne"],
        cta: "Démarrer gratuitement",
      },
      pro: {
        name: "Pro",
        priceMonthly: "5 000 000",
        priceAnnual: "4 000 000",
        currency: "GNF",
        period: "/mois",
        desc: "Pour les communes avec besoins avancés",
        features: ["Modules illimités", "Agents illimités", "Support prioritaire 24/7", "Formation sur site", "Personnalisation avancée", "API & intégrations", "SLA 99.9%"],
        cta: "Souscrire maintenant",
      },
      enterprise: {
        name: "Préfecture",
        price: "Sur devis",
        desc: "Pour les préfectures et régions multi-communes",
        features: ["Multi-communes illimité", "Console centrale préfecture", "Rapports consolidés", "Intégration systèmes nationaux", "Accompagnement dédié", "SLA personnalisé"],
        cta: "Nous contacter",
      },
      payments: {
        title: "Moyens de paiement acceptés",
        methods: [
          { key: "visa",    label: "VISA / Mastercard",    detail: "Carte bancaire internationale" },
          { key: "orange",  label: "Orange Money",          detail: "Paiement mobile en GNF" },
          { key: "bank",    label: "Virement bancaire",     detail: "Compte bancaire local ou international" },
          { key: "cash",    label: "Espèce en agence",      detail: "Paiement en cash dans nos agences partenaires" },
        ],
      },
    },
    testimonials: {
      title: "Ce que disent nos clients",
      items: [
        { name: "Mamadou Diallo", role: "Maire, Commune de Kindia", text: "SNRR a transformé notre recouvrement. En 6 mois, notre taux est passé de 42% à 78%. Nos agents sont enfin efficaces sur le terrain.", rating: 5 },
        { name: "Fatoumata Camara", role: "Directrice Fiscale, Conakry CU", text: "L'interface est simple et les rapports sont parfaits pour nos réunions avec le Ministère. Le support est réactif et professionnel.", rating: 5 },
        { name: "Ibrahima Bah", role: "Secrétaire Général, Labé", text: "Grâce à la cartographie SIG, nous avons identifié 3 200 contribuables que nous ne connaissions pas. Un investissement qui se rentabilise en quelques semaines.", rating: 5 },
      ],
    },
    cta: {
      title: "Rejoignez 40+ communes qui font confiance à SNRR",
      sub: "14 jours d'essai gratuit. Aucune carte bancaire requise. Déploiement en 48h.",
      btn: "Démarrer maintenant",
    },
    footer: {
      tagline: "La plateforme fiscale des communes africaines.",
      links: ["Politique de confidentialité", "Conditions d'utilisation", "Support technique"],
      copy: "République de Guinée · Tous droits réservés",
    },
    form: {
      title: "Démarrez votre essai gratuit",
      sub: "14 jours, toutes les fonctionnalités, sans engagement.",
      commune: "Nom de la commune / préfecture *",
      country: "Pays *",
      contact: "Votre nom complet *",
      email: "Email professionnel *",
      phone: "Téléphone",
      agents: "Nombre d'agents",
      submit: "Activer l'essai gratuit",
      loading: "Activation en cours…",
      success: "Votre essai de 14 jours est activé !",
      successSub: "Vous allez être redirigé vers la plateforme…",
      entering: "Accéder à la plateforme",
    },
    login: {
      title: "Accéder à la plateforme",
      sub: "Entrez vos identifiants ou choisissez votre commune.",
      tenantId: "Identifiant commune (ex: mamou-commune)",
      submit: "Se connecter",
    },
  },
  en: {
    nav: { features: "Features", pricing: "Pricing", testimonials: "Testimonials", contact: "Contact", login: "Log in", trial: "Free 14-day trial" },
    hero: {
      badge: "Certified by the Ministry of Territorial Administration",
      h1a: "The fiscal platform for",
      h1b: "African municipalities",
      sub: "Register, assess and collect your municipal revenues with SNRR — built for Francophone Africa, deployed in 48h.",
      cta1: "Start free trial",
      cta2: "Watch demo",
      social: "Already trusted by",
      communes: "municipalities",
    },
    stats: [
      { v: "40+", l: "Active municipalities" },
      { v: "2.4 Bn", l: "GNF collected" },
      { v: "98%", l: "Client satisfaction" },
      { v: "48h", l: "Deployment time" },
    ],
    features: {
      title: "Everything your municipality needs",
      sub: "Six integrated modules for complete fiscal management, from geolocation to collection.",
      items: [
        { icon: Users, title: "Taxpayer registration", desc: "Identify, geolocate and manage taxpayers with photos and documents.", color: "#CE1126" },
        { icon: MapPin, title: "GIS Mapping", desc: "Multi-layer interactive map — satellite, topo, dark mode — with precise fiscal location.", color: "#B8860B" },
        { icon: CreditCard, title: "Electronic payment", desc: "Orange Money, MTN MoMo, bank transfer, fiscal QR Code and instant digital receipt.", color: "#009460" },
        { icon: FileBarChart2, title: "Reports & exports", desc: "Automated PDF/Excel reports, real-time dashboards, tax notices.", color: "#1B3A6B" },
        { icon: BarChart2, title: "Business Intelligence", desc: "Predictive analytics, anomaly detection, collection trends and forecasts.", color: "#4A6B8A" },
        { icon: Globe, title: "Multi-site & multilingual", desc: "Manage several municipalities from one console. UI in French, English and more.", color: "#8B0A5A" },
      ],
    },
    how: {
      title: "Live in 48 hours",
      steps: [
        { n: "01", t: "Sign up", d: "Create your account and configure your municipal profile in minutes." },
        { n: "02", t: "Configure", d: "Import your existing data, customize modules to your needs." },
        { n: "03", t: "Deploy", d: "Train your agents and start collecting. Our team supports you every step." },
      ],
    },
    pricing: {
      title: "Transparent pricing",
      sub: "Try free for 14 days, no credit card. Upgrade to Pro when ready.",
      trial: { name: "Free trial", price: "0", period: "14 days", desc: "All features, no commitment", features: ["All modules included", "Up to 5 agents", "Email support", "Data migration included", "Online training"], cta: "Start for free" },
      toggleMonthly: "Monthly", toggleAnnual: "Annual", saveBadge: "Save 20%", annualNote: "Billed annually", monthlyNote: "Billed monthly",
      pro: { name: "Pro", priceMonthly: "5 000 000", priceAnnual: "4 000 000", currency: "GNF", period: "/month", desc: "For municipalities with advanced needs", features: ["Unlimited modules", "Unlimited agents", "Priority 24/7 support", "On-site training", "Advanced customization", "API & integrations", "99.9% SLA"], cta: "Subscribe now" },
      enterprise: { name: "Prefecture", price: "Custom", desc: "For prefectures and multi-municipality regions", features: ["Unlimited multi-site", "Central prefecture console", "Consolidated reports", "National system integration", "Dedicated support", "Custom SLA"], cta: "Contact us" },
      payments: { title: "Accepted payment methods", methods: [{ key: "visa", label: "VISA / Mastercard", detail: "International credit card" }, { key: "orange", label: "Orange Money", detail: "Mobile payment in GNF" }, { key: "bank", label: "Bank transfer", detail: "Local or international bank account" }, { key: "cash", label: "Cash at agency", detail: "Cash payment at partner agencies" }] },
    },
    testimonials: {
      title: "What our clients say",
      items: [
        { name: "Mamadou Diallo", role: "Mayor, Kindia Municipality", text: "SNRR transformed our collections. In 6 months, our rate went from 42% to 78%. Our agents are finally effective in the field.", rating: 5 },
        { name: "Fatoumata Camara", role: "Fiscal Director, Conakry CU", text: "The interface is simple and reports are perfect for our Ministry meetings. Support is responsive and professional.", rating: 5 },
        { name: "Ibrahima Bah", role: "Secretary General, Labé", text: "Thanks to GIS mapping, we identified 3,200 taxpayers we didn't know about. An investment that pays for itself in weeks.", rating: 5 },
      ],
    },
    cta: {
      title: "Join 40+ municipalities that trust SNRR",
      sub: "14-day free trial. No credit card required. Deploy in 48h.",
      btn: "Get started now",
    },
    footer: {
      tagline: "The fiscal platform for African municipalities.",
      links: ["Privacy Policy", "Terms of Service", "Technical Support"],
      copy: "Republic of Guinea · All rights reserved",
    },
    form: {
      title: "Start your free trial",
      sub: "14 days, all features, no commitment.",
      commune: "Municipality / prefecture name *",
      country: "Country *",
      contact: "Your full name *",
      email: "Professional email *",
      phone: "Phone",
      agents: "Number of agents",
      submit: "Activate free trial",
      loading: "Activating…",
      success: "Your 14-day trial is active!",
      successSub: "You will be redirected to the platform…",
      entering: "Go to platform",
    },
    login: {
      title: "Access the platform",
      sub: "Enter your credentials or choose your municipality.",
      tenantId: "Municipality ID (e.g. mamou-commune)",
      submit: "Log in",
    },
  },
} as const;

type Lang = "fr" | "en";

// ─── Communes de Guinée ────────────────────────────────────────────────────────

type EntiteType = "commune" | "prefecture";

interface CommuneEntry {
  id: string;
  nom: string;           // short name (e.g. "Mamou")
  nomOfficiel: string;   // full official name (e.g. "Commune Urbaine de Mamou")
  region: string;
  type: EntiteType;
}

const COMMUNES_GUINEE: CommuneEntry[] = [
  // ── Conakry ──────────────────────────────────────────────────────────────
  { id: "conakry-kaloum",  nom: "Kaloum",      nomOfficiel: "Commune de Kaloum",      region: "Conakry",     type: "commune" },
  { id: "conakry-dixinn",  nom: "Dixinn",      nomOfficiel: "Commune de Dixinn",      region: "Conakry",     type: "commune" },
  { id: "conakry-ratoma",  nom: "Ratoma",      nomOfficiel: "Commune de Ratoma",      region: "Conakry",     type: "commune" },
  { id: "conakry-matam",   nom: "Matam",       nomOfficiel: "Commune de Matam",       region: "Conakry",     type: "commune" },
  { id: "conakry-matoto",  nom: "Matoto",      nomOfficiel: "Commune de Matoto",      region: "Conakry",     type: "commune" },
  { id: "conakry-lambanyi", nom: "Lambanyi",   nomOfficiel: "Commune de Lambanyi",    region: "Conakry",     type: "commune" },
  { id: "conakry-sonfonia", nom: "Sonfonia",   nomOfficiel: "Commune de Sonfonia",    region: "Conakry",     type: "commune" },
  { id: "conakry-gbessia",  nom: "Gbessia",    nomOfficiel: "Commune de Gbessia",     region: "Conakry",     type: "commune" },
  { id: "conakry-tombolia", nom: "Tombolia",   nomOfficiel: "Commune de Tombolia",    region: "Conakry",     type: "commune" },

  // ── Région de Kindia ──────────────────────────────────────────────────────
  { id: "coyah",           nom: "Coyah",       nomOfficiel: "Préfecture de Coyah",       region: "Kindia",   type: "prefecture" },
  { id: "dubreka",         nom: "Dubréka",     nomOfficiel: "Préfecture de Dubréka",     region: "Kindia",   type: "prefecture" },
  { id: "forecariah",      nom: "Forécariah",  nomOfficiel: "Préfecture de Forécariah",  region: "Kindia",   type: "prefecture" },
  { id: "kindia",          nom: "Kindia",      nomOfficiel: "Préfecture de Kindia",      region: "Kindia",   type: "prefecture" },
  { id: "kindia-cu",       nom: "Kindia (CU)", nomOfficiel: "Commune Urbaine de Kindia", region: "Kindia",   type: "commune" },
  { id: "telimele",        nom: "Télimélé",    nomOfficiel: "Préfecture de Télimélé",    region: "Kindia",   type: "prefecture" },

  // ── Région de Boké ────────────────────────────────────────────────────────
  { id: "boffa",           nom: "Boffa",       nomOfficiel: "Préfecture de Boffa",       region: "Boké",     type: "prefecture" },
  { id: "boke",            nom: "Boké",        nomOfficiel: "Préfecture de Boké",        region: "Boké",     type: "prefecture" },
  { id: "boke-cu",         nom: "Boké (CU)",   nomOfficiel: "Commune Urbaine de Boké",   region: "Boké",     type: "commune" },
  { id: "fria",            nom: "Fria",        nomOfficiel: "Commune Urbaine de Fria",   region: "Boké",     type: "commune" },
  { id: "gaoual",          nom: "Gaoual",      nomOfficiel: "Préfecture de Gaoual",      region: "Boké",     type: "prefecture" },
  { id: "koundara",        nom: "Koundara",    nomOfficiel: "Préfecture de Koundara",    region: "Boké",     type: "prefecture" },

  // ── Région de Mamou ───────────────────────────────────────────────────────
  { id: "dalaba",          nom: "Dalaba",      nomOfficiel: "Préfecture de Dalaba",      region: "Mamou",    type: "prefecture" },
  { id: "mamou",           nom: "Mamou",       nomOfficiel: "Préfecture de Mamou",       region: "Mamou",    type: "prefecture" },
  { id: "mamou-cu",        nom: "Mamou (CU)",  nomOfficiel: "Commune Urbaine de Mamou",  region: "Mamou",    type: "commune" },
  { id: "pita",            nom: "Pita",        nomOfficiel: "Préfecture de Pita",        region: "Mamou",    type: "prefecture" },

  // ── Région de Labé ────────────────────────────────────────────────────────
  { id: "koubia",          nom: "Koubia",      nomOfficiel: "Préfecture de Koubia",      region: "Labé",     type: "prefecture" },
  { id: "labe",            nom: "Labé",        nomOfficiel: "Préfecture de Labé",        region: "Labé",     type: "prefecture" },
  { id: "labe-cu",         nom: "Labé (CU)",   nomOfficiel: "Commune Urbaine de Labé",   region: "Labé",     type: "commune" },
  { id: "lelouma",         nom: "Lélouma",     nomOfficiel: "Préfecture de Lélouma",     region: "Labé",     type: "prefecture" },
  { id: "mali",            nom: "Mali",        nomOfficiel: "Préfecture de Mali",        region: "Labé",     type: "prefecture" },
  { id: "tougue",          nom: "Tougué",      nomOfficiel: "Préfecture de Tougué",      region: "Labé",     type: "prefecture" },

  // ── Région de Faranah ─────────────────────────────────────────────────────
  { id: "dabola",          nom: "Dabola",      nomOfficiel: "Préfecture de Dabola",      region: "Faranah",  type: "prefecture" },
  { id: "dinguiraye",      nom: "Dinguiraye",  nomOfficiel: "Préfecture de Dinguiraye",  region: "Faranah",  type: "prefecture" },
  { id: "faranah",         nom: "Faranah",     nomOfficiel: "Préfecture de Faranah",     region: "Faranah",  type: "prefecture" },
  { id: "faranah-cu",      nom: "Faranah (CU)",nomOfficiel: "Commune Urbaine de Faranah",region: "Faranah",  type: "commune" },
  { id: "kissidougou",     nom: "Kissidougou", nomOfficiel: "Préfecture de Kissidougou", region: "Faranah",  type: "prefecture" },

  // ── Région de Kankan ──────────────────────────────────────────────────────
  { id: "kankan",          nom: "Kankan",      nomOfficiel: "Préfecture de Kankan",      region: "Kankan",   type: "prefecture" },
  { id: "kankan-cu",       nom: "Kankan (CU)", nomOfficiel: "Commune Urbaine de Kankan", region: "Kankan",   type: "commune" },
  { id: "kerouane",        nom: "Kérouané",    nomOfficiel: "Préfecture de Kérouané",    region: "Kankan",   type: "prefecture" },
  { id: "kouroussa",       nom: "Kouroussa",   nomOfficiel: "Préfecture de Kouroussa",   region: "Kankan",   type: "prefecture" },
  { id: "mandiana",        nom: "Mandiana",    nomOfficiel: "Préfecture de Mandiana",    region: "Kankan",   type: "prefecture" },
  { id: "siguiri",         nom: "Siguiri",     nomOfficiel: "Préfecture de Siguiri",     region: "Kankan",   type: "prefecture" },

  // ── Région de N'Zérékoré ──────────────────────────────────────────────────
  { id: "beyla",           nom: "Beyla",       nomOfficiel: "Préfecture de Beyla",       region: "N'Zérékoré", type: "prefecture" },
  { id: "gueckedou",       nom: "Guéckédou",   nomOfficiel: "Préfecture de Guéckédou",   region: "N'Zérékoré", type: "prefecture" },
  { id: "lola",            nom: "Lola",        nomOfficiel: "Préfecture de Lola",        region: "N'Zérékoré", type: "prefecture" },
  { id: "macenta",         nom: "Macenta",     nomOfficiel: "Préfecture de Macenta",     region: "N'Zérékoré", type: "prefecture" },
  { id: "nzerekore",       nom: "N'Zérékoré",  nomOfficiel: "Préfecture de N'Zérékoré",  region: "N'Zérékoré", type: "prefecture" },
  { id: "nzerekore-cu",    nom: "N'Zérékoré (CU)", nomOfficiel: "Commune Urbaine de N'Zérékoré", region: "N'Zérékoré", type: "commune" },
  { id: "yomou",           nom: "Yomou",       nomOfficiel: "Préfecture de Yomou",       region: "N'Zérékoré", type: "prefecture" },
];

const COMMUNE_PASSWORD = "admin@123";

const DEMO_TENANTS: TenantConfig[] = COMMUNES_GUINEE.map(c => ({
  id: c.id,
  name: c.nomOfficiel,
  commune: c.nomOfficiel,
  country: "Guinée",
  locale: "fr",
  plan: (c.type === "prefecture" ? "enterprise" : "pro") as "pro" | "enterprise",
  features: ["all"],
  primaryColor: "#1B3A6B",
}));

const COUNTRIES = ["Guinée", "Sénégal", "Côte d'Ivoire", "Mali", "Burkina Faso", "Niger", "Bénin", "Togo", "Cameroun", "Madagascar", "DRC", "Other"];

// ─── Helpers ───────────────────────────────────────────────────────────────────

// ─── Workspace ID generator ────────────────────────────────────────────────────

function toWorkspaceId(name: string): string {
  return name
    .toLowerCase()
    .normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 32) || "mon-espace";
}

// ─── Workspace creation modal ──────────────────────────────────────────────────

type FormStep = "workspace" | "admin" | "creating" | "success";

function TrialModal({ t, onClose, onSuccess }: { t: typeof T.fr; onClose: () => void; onSuccess: (tenant: TenantConfig) => void }) {
  const [step, setStep] = useState<FormStep>("workspace");
  const [wsForm, setWsForm] = useState({ commune: "", country: "Guinée", agents: "5", modules: ["cfu", "patentes", "marches", "paiements", "cartographie", "rapports"] });
  const [adminForm, setAdminForm] = useState({ contact: "", email: "", phone: "", password: "", confirmPassword: "" });
  const [error, setError] = useState("");
  const [creatingStep, setCreatingStep] = useState(0);

  const workspaceId = toWorkspaceId(wsForm.commune);
  const inp = "w-full px-3.5 py-2.5 text-sm bg-[#0F1929] border border-white/12 rounded-[3px] text-white placeholder:text-white/30 focus:outline-none focus:ring-1 focus:ring-[#1B3A6B]/60 focus:border-[#1B3A6B]/50 transition-colors font-mono";

  const MODULES = [
    { id: "cfu", label: "CFU & Taxes" },
    { id: "patentes", label: "Patentes" },
    { id: "marches", label: "Marchés" },
    { id: "paiements", label: "Paiements" },
    { id: "cartographie", label: "Cartographie SIG" },
    { id: "rapports", label: "Rapports & BI" },
  ];

  const CREATING_STEPS = [
    "Création de l'espace de travail…",
    "Configuration des modules…",
    "Initialisation de la base de données…",
    "Génération des accès administrateur…",
    "Workspace prêt !",
  ];

  const validateWorkspace = () => {
    if (!wsForm.commune.trim()) { setError("Le nom de la commune est obligatoire."); return false; }
    if (wsForm.commune.trim().length < 3) { setError("Le nom doit contenir au moins 3 caractères."); return false; }
    setError(""); return true;
  };

  const validateAdmin = () => {
    if (!adminForm.contact.trim()) { setError("Le nom du responsable est obligatoire."); return false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(adminForm.email)) { setError("Email invalide."); return false; }
    if (adminForm.password.length < 8) { setError("Le mot de passe doit contenir au moins 8 caractères."); return false; }
    if (adminForm.password !== adminForm.confirmPassword) { setError("Les mots de passe ne correspondent pas."); return false; }
    setError(""); return true;
  };

  const startCreation = () => {
    if (!validateAdmin()) return;
    setStep("creating");
    let i = 0;
    const tick = setInterval(() => {
      i++;
      setCreatingStep(i);
      if (i >= CREATING_STEPS.length - 1) { clearInterval(tick); setTimeout(() => setStep("success"), 600); }
    }, 700);
  };

  const proceed = () => {
    onSuccess({
      id: workspaceId,
      name: wsForm.commune,
      commune: wsForm.commune,
      country: wsForm.country,
      locale: "fr",
      plan: "trial",
      trialEndsAt: new Date(Date.now() + 14 * 864e5).toISOString(),
      features: wsForm.modules,
    });
  };

  return (
    <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#0A1628] border border-white/10 rounded-[4px] w-full max-w-lg shadow-2xl my-auto">
        {/* Flag strip */}
        <div className="h-[3px] flex rounded-t-[4px] overflow-hidden">
          <div className="flex-1 bg-[#CE1126]" /><div className="flex-1 bg-[#FCD116]" /><div className="flex-1 bg-[#009460]" />
        </div>

        {/* Progress bar (steps 1 & 2) */}
        {(step === "workspace" || step === "admin") && (
          <div className="px-8 pt-6">
            <div className="flex items-center gap-3 mb-1">
              {[
                { n: 1, label: "Workspace" },
                { n: 2, label: "Administrateur" },
              ].map((s, i) => (
                <div key={s.n} className="flex items-center gap-2">
                  {i > 0 && <div className={`flex-1 h-px w-8 ${step === "admin" ? "bg-[#009460]/40" : "bg-white/8"}`} />}
                  <div className={`flex items-center gap-1.5 text-[10px] font-mono ${(step === "workspace" && s.n === 1) || (step === "admin" && s.n === 2) ? "text-white" : step === "admin" && s.n === 1 ? "text-[#009460]" : "text-white/30"}`}>
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold ${(step === "workspace" && s.n === 1) || (step === "admin" && s.n === 2) ? "bg-[#CE1126] text-white" : step === "admin" && s.n === 1 ? "bg-[#009460]/20 text-[#009460]" : "bg-white/8 text-white/30"}`}>
                      {step === "admin" && s.n === 1 ? <Check size={10} /> : s.n}
                    </span>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="p-8 pt-5">
          {/* ── Step 1: Workspace ── */}
          {step === "workspace" && (
            <div className="space-y-5">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-white text-2xl font-light mb-0.5" style={{ fontFamily: "'Crimson Pro', serif" }}>Créer votre workspace</h2>
                  <p className="text-white/40 text-[11px] font-mono">Configurez votre espace de travail communal</p>
                </div>
                <button onClick={onClose} className="text-white/30 hover:text-white transition-colors p-1 mt-1"><X size={18} /></button>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-widest text-white/45 mb-1.5">Nom de la commune / préfecture *</label>
                  <input className={inp} value={wsForm.commune}
                    onChange={e => setWsForm(f => ({ ...f, commune: e.target.value }))}
                    placeholder="Commune de Mamou" autoFocus />
                  {wsForm.commune.trim().length >= 2 && (
                    <div className="mt-1.5 flex items-center gap-2 text-[10px] font-mono text-white/35">
                      <span>Identifiant workspace :</span>
                      <span className="text-[#FCD116]/80 bg-[#FCD116]/8 px-1.5 py-0.5 rounded border border-[#FCD116]/15">
                        {workspaceId}.platform-snrr.com
                      </span>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-widest text-white/45 mb-1.5">Pays *</label>
                    <select className={inp} value={wsForm.country} onChange={e => setWsForm(f => ({ ...f, country: e.target.value }))}>
                      {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-widest text-white/45 mb-1.5">Agents prévus</label>
                    <input className={inp} type="number" min="1" max="500" value={wsForm.agents}
                      onChange={e => setWsForm(f => ({ ...f, agents: e.target.value }))} />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-widest text-white/45 mb-2">Modules à activer</label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {MODULES.map(m => {
                      const active = wsForm.modules.includes(m.id);
                      return (
                        <button key={m.id} type="button"
                          onClick={() => setWsForm(f => ({
                            ...f,
                            modules: active ? f.modules.filter(x => x !== m.id) : [...f.modules, m.id],
                          }))}
                          className={`px-2.5 py-1.5 text-[10px] font-mono rounded-[2px] border transition-all text-left ${active ? "bg-[#1B3A6B]/30 border-[#1B3A6B]/50 text-white" : "border-white/8 text-white/35 hover:border-white/20 hover:text-white/60"}`}>
                          {active && <Check size={8} className="inline mr-1 text-[#FCD116]" />}
                          {m.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {error && <p className="flex items-start gap-2 text-[11px] text-red-400 font-mono"><AlertCircle size={11} className="shrink-0 mt-0.5" /> {error}</p>}

              <button onClick={() => validateWorkspace() && setStep("admin")}
                className="w-full py-3.5 text-sm font-mono font-semibold rounded-[3px] flex items-center justify-center gap-2 transition-all hover:opacity-90"
                style={{ background: "linear-gradient(135deg, #CE1126 0%, #8B0A1A 100%)", color: "white" }}>
                Continuer — Compte administrateur <ChevronRight size={14} />
              </button>
              <p className="text-center text-[10px] font-mono text-white/20">
                <Shield size={9} className="inline mr-1" />Aucune carte bancaire · 14 jours gratuits
              </p>
            </div>
          )}

          {/* ── Step 2: Admin account ── */}
          {step === "admin" && (
            <div className="space-y-5">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-white text-2xl font-light mb-0.5" style={{ fontFamily: "'Crimson Pro', serif" }}>Compte administrateur</h2>
                  <p className="text-white/40 text-[11px] font-mono">Accès principal au workspace <span className="text-[#FCD116]/70">{workspaceId}</span></p>
                </div>
                <button onClick={onClose} className="text-white/30 hover:text-white transition-colors p-1 mt-1"><X size={18} /></button>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-widest text-white/45 mb-1.5">Nom du responsable *</label>
                  <input className={inp} value={adminForm.contact}
                    onChange={e => setAdminForm(f => ({ ...f, contact: e.target.value }))}
                    placeholder="Ibrahima Sory Diallo" autoFocus />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="col-span-2">
                    <label className="block text-[10px] font-mono uppercase tracking-widest text-white/45 mb-1.5">Email professionnel *</label>
                    <input className={inp} type="email" value={adminForm.email}
                      onChange={e => setAdminForm(f => ({ ...f, email: e.target.value }))}
                      placeholder={`admin@${workspaceId || "commune"}.gov.gn`} />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-[10px] font-mono uppercase tracking-widest text-white/45 mb-1.5">Téléphone</label>
                    <input className={inp} value={adminForm.phone}
                      onChange={e => setAdminForm(f => ({ ...f, phone: e.target.value }))}
                      placeholder="+224 6XX XX XX XX" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-widest text-white/45 mb-1.5">Mot de passe *</label>
                    <input className={inp} type="password" value={adminForm.password}
                      onChange={e => setAdminForm(f => ({ ...f, password: e.target.value }))}
                      placeholder="Min. 8 caractères" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-widest text-white/45 mb-1.5">Confirmation *</label>
                    <input className={inp} type="password" value={adminForm.confirmPassword}
                      onChange={e => setAdminForm(f => ({ ...f, confirmPassword: e.target.value }))}
                      placeholder="••••••••" />
                  </div>
                </div>
              </div>

              {/* Workspace summary */}
              <div className="bg-white/3 border border-white/8 rounded-[3px] p-3 space-y-1.5">
                <p className="text-[9px] font-mono uppercase tracking-widest text-white/30 mb-2">Récapitulatif workspace</p>
                {[
                  ["Commune", wsForm.commune],
                  ["Pays", wsForm.country],
                  ["Identifiant", `${workspaceId}.platform-snrr.com`],
                  ["Modules", `${wsForm.modules.length} activés`],
                  ["Essai", "14 jours gratuits"],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between text-[10px] font-mono">
                    <span className="text-white/35">{k}</span>
                    <span className="text-white/70">{v}</span>
                  </div>
                ))}
              </div>

              {error && <p className="flex items-start gap-2 text-[11px] text-red-400 font-mono"><AlertCircle size={11} className="shrink-0 mt-0.5" /> {error}</p>}

              <div className="flex gap-2">
                <button onClick={() => { setStep("workspace"); setError(""); }}
                  className="px-4 py-3.5 text-[11px] font-mono border border-white/12 rounded-[3px] text-white/50 hover:bg-white/5 transition-all">
                  ← Retour
                </button>
                <button onClick={startCreation}
                  className="flex-1 py-3.5 text-sm font-mono font-semibold rounded-[3px] flex items-center justify-center gap-2 transition-all hover:opacity-90"
                  style={{ background: "linear-gradient(135deg, #009460 0%, #006640 100%)", color: "white" }}>
                  Créer le workspace <ChevronRight size={14} />
                </button>
              </div>
            </div>
          )}

          {/* ── Step 3: Creating ── */}
          {step === "creating" && (
            <div className="py-8 space-y-6">
              <div className="text-center">
                <div className="w-14 h-14 rounded-full border-2 border-[#CE1126]/30 border-t-[#CE1126] animate-spin mx-auto mb-4" />
                <h2 className="text-white text-xl font-light" style={{ fontFamily: "'Crimson Pro', serif" }}>Création du workspace</h2>
                <p className="text-white/40 text-[11px] font-mono mt-1">{workspaceId}.platform-snrr.com</p>
              </div>
              <div className="space-y-2.5">
                {CREATING_STEPS.map((s, i) => (
                  <div key={i} className={`flex items-center gap-3 text-[12px] font-mono transition-all ${i <= creatingStep ? "text-white/70" : "text-white/20"}`}>
                    <span className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${i < creatingStep ? "bg-[#009460]/20" : i === creatingStep ? "bg-[#CE1126]/20" : "bg-white/5"}`}>
                      {i < creatingStep ? <Check size={9} className="text-[#009460]" /> : i === creatingStep ? <span className="w-1.5 h-1.5 rounded-full bg-[#CE1126] animate-pulse" /> : <span className="w-1 h-1 rounded-full bg-white/15" />}
                    </span>
                    {s}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── Step 4: Success ── */}
          {step === "success" && (
            <div className="space-y-5 py-2">
              <div className="flex items-start justify-between">
                <div />
                <button onClick={onClose} className="text-white/30 hover:text-white transition-colors p-1"><X size={18} /></button>
              </div>
              <div className="text-center space-y-3">
                <div className="w-16 h-16 rounded-full bg-[#009460]/12 border border-[#009460]/30 flex items-center justify-center mx-auto">
                  <CheckCircle2 size={32} className="text-[#009460]" />
                </div>
                <div>
                  <h2 className="text-white text-2xl font-light mb-1" style={{ fontFamily: "'Crimson Pro', serif" }}>Workspace créé !</h2>
                  <p className="text-white/45 text-[12px] font-mono">{t.form.successSub}</p>
                </div>
              </div>

              {/* Workspace card */}
              <div className="bg-[#0E1F3D]/60 border border-[#1B3A6B]/40 rounded-[3px] p-4 space-y-2.5">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-7 h-7 rounded-[2px] bg-gradient-to-br from-[#CE1126] to-[#1B3A6B] flex items-center justify-center text-[11px] font-bold text-white">
                    {wsForm.commune.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-white text-[13px] font-medium">{wsForm.commune}</p>
                    <p className="text-white/35 text-[10px] font-mono">{workspaceId}.platform-snrr.com</p>
                  </div>
                  <span className="ml-auto text-[10px] font-mono text-[#FCD116] bg-[#FCD116]/10 border border-[#FCD116]/20 px-2 py-0.5 rounded-full">
                    Essai 14j
                  </span>
                </div>
                {[
                  ["Email admin", adminForm.email],
                  ["Modules actifs", `${wsForm.modules.length} / ${MODULES.length}`],
                  ["Fin d'essai", new Date(Date.now() + 14 * 864e5).toLocaleDateString("fr-FR")],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between text-[10px] font-mono border-t border-white/5 pt-2">
                    <span className="text-white/30">{k}</span>
                    <span className="text-white/65">{v}</span>
                  </div>
                ))}
              </div>

              <button onClick={proceed}
                className="w-full py-4 text-sm font-mono font-semibold rounded-[3px] flex items-center justify-center gap-2 transition-all hover:opacity-90"
                style={{ background: "linear-gradient(135deg, #CE1126 0%, #8B0A1A 100%)", color: "white" }}>
                Accéder à mon workspace <ChevronRight size={14} />
              </button>
              <p className="text-center text-[10px] font-mono text-white/20">
                Un email de confirmation a été envoyé à {adminForm.email}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Login modal ───────────────────────────────────────────────────────────────

const REGIONS_GUINEE = ["Toutes", "Conakry", "Kindia", "Boké", "Mamou", "Labé", "Faranah", "Kankan", "N'Zérékoré"];

const SUPER_ADMIN_LOGIN = "admin@snrr-platform.gn";
const SUPER_ADMIN_PASSWORD = "Superadmin@snrr27";

type LoginMethod = "email" | "google" | "microsoft" | "saml";

function LoginModal({ t, onClose, onSuccess, onSuperAdmin }: { t: typeof T.fr; onClose: () => void; onSuccess: (tenant: TenantConfig) => void; onSuperAdmin: () => void }) {
  const returnFocus = useRef(document.activeElement);
  const [method, setMethod] = useState<LoginMethod>("email");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("Toutes");
  const [typeFilter, setTypeFilter] = useState<"tous" | EntiteType>("tous");
  const [showPicker, setShowPicker] = useState(false);
  const [ssoStep, setSsoStep] = useState<"idle"|"redirect"|"callback">("idle");
  const [ssoProvider, setSsoProvider] = useState("");
  const [samlDomain, setSamlDomain] = useState("");
  const [samlStep, setSamlStep] = useState<"idle"|"lookup"|"redirect">("idle");

  const inp = "min-h-11 w-full px-3.5 py-2.5 text-sm bg-transparent border border-slate-300 rounded-[3px] text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-[#1B3A6B]/60 font-mono transition-colors";

  const resolveFromEmail = (e: string): TenantConfig | null => {
    const m = e.trim().toLowerCase().match(/^admin@(.+)\.gn$/);
    if (!m) return null;
    return DEMO_TENANTS.find(t => t.id === m[1]) ?? null;
  };

  const selectCommune = (c: CommuneEntry) => { setEmail(`admin@${c.id}.gn`); setShowPicker(false); };

  const filtered = COMMUNES_GUINEE.filter(c => {
    const q = search.toLowerCase();
    const matchText = c.nom.toLowerCase().includes(q) || c.nomOfficiel.toLowerCase().includes(q) || c.id.includes(q);
    const matchRegion = region === "Toutes" || c.region === region;
    const matchType = typeFilter === "tous" || c.type === typeFilter;
    return matchText && matchRegion && matchType;
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email) { setError("Entrez votre identifiant."); return; }
    if (!password) { setError("Entrez votre mot de passe."); return; }
    setLoading(true);
    setTimeout(() => {
      // 1. Super admin
      if (email.trim() === SUPER_ADMIN_LOGIN && password === SUPER_ADMIN_PASSWORD) { onClose(); onSuperAdmin(); return; }

      // 2. Custom workspace credentials (set by Super Admin portal, stored in localStorage)
      try {
        const stored: Record<string, { login: string; password: string }> =
          JSON.parse(localStorage.getItem("snrr_workspace_creds") ?? "{}");
        for (const [wsId, c] of Object.entries(stored)) {
          if (c.login === email.trim()) {
            if (c.password === password) {
              const tenant = DEMO_TENANTS.find(t => t.id === wsId) ?? {
                id: wsId, commune: wsId.replace(/-/g, " "), plan: "pro" as const
              };
              onSuccess(tenant as typeof DEMO_TENANTS[0]);
            } else {
              setError("Mot de passe incorrect.");
              setLoading(false);
            }
            return;
          }
        }
      } catch {}

      // 3. Default commune email format: admin@{id}.gn / admin@123
      if (password !== COMMUNE_PASSWORD) { setError("Mot de passe incorrect."); setLoading(false); return; }
      const tenant = resolveFromEmail(email);
      if (tenant) { onSuccess(tenant); } else { setError("Identifiant non reconnu. Format : admin@commune.gn"); setLoading(false); }
    }, 900);
  };

  const simulateOAuth = (provider: string) => {
    setSsoProvider(provider);
    setSsoStep("redirect");
    setTimeout(() => setSsoStep("callback"), 2200);
    setTimeout(() => {
      // After OAuth we still need commune selection — show email form pre-filled hint
      setSsoStep("idle");
      setMethod("email");
      setError(`Compte ${provider} authentifié. Entrez votre email commune pour accéder au workspace.`);
    }, 4000);
  };

  const handleSaml = (e: React.FormEvent) => {
    e.preventDefault();
    if (!samlDomain) return;
    setSamlStep("lookup");
    setTimeout(() => setSamlStep("redirect"), 1400);
    setTimeout(() => {
      setSamlStep("idle");
      setMethod("email");
      setError(`IdP SAML trouvé pour ${samlDomain}. Entrez votre email commune pour finaliser.`);
    }, 3200);
  };

  const preview = resolveFromEmail(email);

  const METHODS: { id: LoginMethod; label: string; icon: React.ReactNode }[] = [
    { id: "email", label: "Email", icon: <Mail size={13} /> },
    {
      id: "google", label: "Google",
      icon: <svg viewBox="0 0 18 18" className="w-3.5 h-3.5"><path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 01-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/><path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z" fill="#34A853"/><path d="M3.964 10.71A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 000 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05"/><path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 00.957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335"/></svg>
    },
    {
      id: "microsoft", label: "Microsoft",
      icon: <svg viewBox="0 0 21 21" className="w-3.5 h-3.5"><rect x="1" y="1" width="9" height="9" fill="#F25022"/><rect x="11" y="1" width="9" height="9" fill="#7FBA00"/><rect x="1" y="11" width="9" height="9" fill="#00A4EF"/><rect x="11" y="11" width="9" height="9" fill="#FFB900"/></svg>
    },
    {
      id: "saml", label: "SSO / SAML",
      icon: <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" fill="none"><rect x="1" y="5" width="14" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.2"/><circle cx="5" cy="8.5" r="1.5" fill="currentColor"/><path d="M7 8.5h5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/><path d="M5 5V3.5a3 3 0 016 0V5" stroke="currentColor" strokeWidth="1.2"/></svg>
    },
  ];

  return (
    <LoginDialog.Root open onOpenChange={open => { if (!open) onClose(); }}>
      <LoginDialog.Portal>
        <LoginDialog.Overlay className="fixed inset-0 z-50 bg-slate-900/25" />
        <LoginDialog.Content onCloseAutoFocus={event => {
          if (returnFocus.current instanceof HTMLElement && returnFocus.current.isConnected) {
            event.preventDefault();
            returnFocus.current.focus();
          }
        }} className="fixed left-1/2 top-1/2 z-50 max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-auto rounded-xl border border-slate-200 bg-white text-slate-900 shadow-xl [&_button:focus-visible]:outline-2 [&_button:focus-visible]:outline-offset-2 [&_button:focus-visible]:outline-[#1B3A6B] [&_button]:min-h-11">
        <div className="p-7 space-y-5">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div>
              <LoginDialog.Title className="text-slate-900 text-xl font-light mb-0.5" style={{ fontFamily: "'Crimson Pro', serif" }}>Accès à votre workspace</LoginDialog.Title>
              <LoginDialog.Description className="text-slate-600 text-sm">Choisissez votre méthode de connexion</LoginDialog.Description>
            </div>
            <LoginDialog.Close aria-label="Fermer la connexion" className="grid min-w-11 shrink-0 place-items-center text-slate-700 hover:text-slate-900"><X size={18} /></LoginDialog.Close>
          </div>

          {/* Method tabs */}
          <div className="grid grid-cols-2 gap-1 sm:grid-cols-4 bg-transparent border border-slate-300 rounded-[3px] p-1">
            {METHODS.map(m => (
              <button key={m.id} aria-pressed={method === m.id} onClick={() => { setMethod(m.id); setError(""); setSsoStep("idle"); setSamlStep("idle"); }}
                className={`flex flex-col items-center gap-1 py-2 px-1 rounded-[2px] text-sm font-mono transition-all ${method === m.id ? "bg-[#1B3A6B] text-white shadow" : "text-slate-600 hover:text-slate-600"}`}>
                <span className={method === m.id ? "text-slate-900" : "text-slate-600"}>{m.icon}</span>
                {m.label}
              </button>
            ))}
          </div>

          {/* ── EMAIL / PASSWORD ── */}
          {method === "email" && (
            <form onSubmit={submit} className="space-y-3">
              <div>
                <label htmlFor="portal-login-email" className="block text-sm font-mono uppercase tracking-widest text-slate-600 mb-1.5">Email administrateur *</label>
                <div className="flex gap-2">
                  <input id="portal-login-email" className={`${inp} min-w-0 flex-1`} type="email" autoComplete="username"
                    value={email} onChange={e => setEmail(e.target.value)} placeholder="admin@mamou.gn" autoFocus />
                  <button type="button" onClick={() => setShowPicker(p => !p)}
                    className="px-3 py-2.5 text-sm font-mono border border-slate-300 rounded-[3px] text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-all whitespace-nowrap">
                    Sélectionner
                  </button>
                </div>
                {preview && (
                  <div className="mt-1.5 flex items-center gap-2 text-sm font-mono text-[#066345]">
                    <Check size={9} />
                    <strong>{preview.commune}</strong>
                    <span className="text-[#066345]">· {preview.id}.platform-snrr.com</span>
                  </div>
                )}
              </div>
              {showPicker && (
                <div className="bg-transparent border border-slate-300 rounded-[3px] overflow-hidden">
                  <div className="p-2.5 border-b border-slate-300 space-y-2">
                    <input aria-label="Rechercher une collectivité" className="min-h-11 w-full px-3 py-1.5 text-sm bg-transparent border border-slate-300 rounded-[2px] text-slate-900 placeholder:text-slate-500 focus:outline-none font-mono"
                      placeholder="Rechercher une commune ou préfecture…" value={search} onChange={e => setSearch(e.target.value)} />
                    {/* Type filter */}
                    <div className="flex gap-1">
                      {(["tous", "commune", "prefecture"] as const).map(t => (
                        <button key={t} type="button" onClick={() => setTypeFilter(t)}
                          className={`text-sm font-mono px-2 py-0.5 rounded-full border transition-colors ${typeFilter === t
                            ? t === "commune" ? "bg-[#009460]/30 border-[#009460]/50 text-[#066345]"
                              : t === "prefecture" ? "bg-[#CE1126]/30 border-[#CE1126]/50 text-[#CE1126]"
                              : "bg-transparent border-slate-300 text-slate-900"
                            : "border-slate-300 text-slate-600 hover:text-slate-600"}`}>
                          {t === "tous" ? "Tous" : t === "commune" ? "Communes" : "Préfectures"}
                        </button>
                      ))}
                    </div>
                    {/* Region filter */}
                    <div className="flex flex-wrap gap-1">
                      {REGIONS_GUINEE.map(r => (
                        <button key={r} type="button" onClick={() => setRegion(r)}
                          className={`text-sm font-mono px-2 py-0.5 rounded-full border transition-colors ${region === r ? "bg-[#1B3A6B] border-[#1B3A6B] text-white" : "border-slate-300 text-slate-600 hover:text-slate-600"}`}>
                          {r}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="max-h-44 overflow-y-auto">
                    {filtered.length === 0 ? (
                      <p className="text-center text-sm font-mono text-slate-600 py-4">Aucun résultat</p>
                    ) : filtered.map(c => (
                      <button key={c.id} type="button" onClick={() => selectCommune(c)}
                        className="w-full flex items-center justify-between px-3.5 py-2.5 hover:bg-slate-100 transition-colors text-left border-b border-slate-300 last:border-0">
                        <div className="flex flex-col gap-0.5 min-w-0">
                          <span className="text-sm font-medium text-slate-600 truncate">{c.nomOfficiel}</span>
                          <span className="text-sm font-mono text-slate-600">{c.region}</span>
                        </div>
                        <span className={`shrink-0 ml-2 text-sm font-mono px-1.5 py-0.5 rounded-full border ${
                          c.type === "commune"
                            ? "text-[#066345] border-[#009460]/30 bg-[#009460]/10"
                            : "text-[#795500] border-[#FCD116]/30 bg-[#FCD116]/10"
                        }`}>
                          {c.type === "commune" ? "CU" : "PREF"}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <div>
                <label htmlFor="portal-login-password" className="block text-sm font-mono uppercase tracking-widest text-slate-600 mb-1.5">Mot de passe *</label>
                <input id="portal-login-password" className={inp} type="password" autoComplete="current-password"
                  value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" />
              </div>
              {error && <p className="flex items-center gap-1.5 text-sm text-[#795500] font-mono"><AlertCircle size={10} className="shrink-0" /> {error}</p>}
              <button type="submit" disabled={loading}
                className="w-full py-3.5 text-sm font-mono font-semibold rounded-[3px] flex items-center justify-center gap-2 transition-all hover:opacity-90 disabled:opacity-60"
                style={{ background: "linear-gradient(135deg, #1B3A6B 0%, #0E1F3D 100%)", color: "white" }}>
                {loading
                  ? <><span className="animate-spin inline-block w-3 h-3 border-2 border-slate-300 border-t-[#1B3A6B] rounded-full" /> Connexion…</>
                  : <>Accéder au workspace <ChevronRight size={14} /></>}
              </button>
            </form>
          )}

          {/* ── GOOGLE ── */}
          {method === "google" && (
            <div className="space-y-4">
              {ssoStep === "idle" && (
                <>
                  <div className="text-center py-4 space-y-3">
                    <div className="w-16 h-16 rounded-full bg-transparent border border-slate-300 flex items-center justify-center mx-auto">
                      <svg viewBox="0 0 32 32" className="w-8 h-8"><path d="M31.36 16.4c0-1.137-.102-2.229-.293-3.28H16v6.203h8.618a7.37 7.37 0 01-3.198 4.834v4.02h5.18C29.396 25.3 31.36 21.19 31.36 16.4z" fill="#4285F4"/><path d="M16 32c4.32 0 7.947-1.434 10.6-3.883l-5.18-4.02c-1.435.96-3.27 1.53-5.42 1.53-4.17 0-7.701-2.816-8.963-6.604H1.677v4.148A15.998 15.998 0 0016 32z" fill="#34A853"/><path d="M7.037 19.023A9.63 9.63 0 016.538 16c0-1.044.18-2.058.499-3.023V8.83H1.677A15.998 15.998 0 000 16c0 2.583.62 5.027 1.677 7.17l5.36-4.147z" fill="#FBBC05"/><path d="M16 6.373c2.351 0 4.462.809 6.12 2.395l4.594-4.594C23.943 1.587 20.317 0 16 0 9.759 0 4.393 3.484 1.677 8.83l5.36 4.147C8.299 9.19 11.83 6.373 16 6.373z" fill="#EA4335"/></svg>
                    </div>
                    <p className="text-slate-900 text-[14px] font-light" style={{ fontFamily: "'Crimson Pro', serif" }}>Connexion avec Google Workspace</p>
                    <p className="text-slate-600 text-sm font-mono">Authentification OAuth 2.0 sécurisée via votre compte Google institutionnel</p>
                  </div>
                  <div className="space-y-2 px-3 py-3 bg-transparent border border-slate-300 rounded-[3px]">
                    <p className="text-slate-600 text-sm font-mono uppercase tracking-widest mb-2">Flux d{"'"}authentification</p>
                    {["Redirection vers accounts.google.com", "Sélection du compte Google organisationnel", "Consentement OAuth 2.0 + scopes", "Retour sur Platform SNRR avec token JWT"].map((s, i) => (
                      <p key={i} className="text-slate-600 text-sm font-mono flex items-center gap-2"><span className="text-[#4285F4] text-sm">{i + 1}.</span>{s}</p>
                    ))}
                  </div>
                  <button onClick={() => simulateOAuth("Google")}
                    className="w-full py-3.5 text-sm font-mono font-semibold rounded-[3px] flex items-center justify-center gap-2.5 transition-all bg-[#1B3A6B] text-white hover:bg-[#142c52]">
                    <svg viewBox="0 0 18 18" className="w-4 h-4"><path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 01-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/><path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z" fill="#34A853"/><path d="M3.964 10.71A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 000 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05"/><path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 00.957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335"/></svg>
                    Continuer avec Google
                  </button>
                </>
              )}
              {ssoStep === "redirect" && (
                <div className="text-center py-10 space-y-4">
                  <div className="w-12 h-12 rounded-full border-2 border-[#4285F4]/30 border-t-[#4285F4] animate-spin mx-auto" />
                  <p className="text-slate-600 text-sm font-mono">Redirection vers Google…</p>
                  <p className="text-slate-600 text-sm font-mono">accounts.google.com/oauth/authorize</p>
                </div>
              )}
              {ssoStep === "callback" && (
                <div className="text-center py-10 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-[#34A853]/15 border border-[#34A853]/30 flex items-center justify-center mx-auto">
                    <CheckCircle2 size={24} className="text-[#34A853]" />
                  </div>
                  <p className="text-slate-900 text-sm font-mono">Compte Google vérifié</p>
                  <p className="text-slate-600 text-sm font-mono">Résolution du workspace en cours…</p>
                </div>
              )}
            </div>
          )}

          {/* ── MICROSOFT ── */}
          {method === "microsoft" && (
            <div className="space-y-4">
              {ssoStep === "idle" && (
                <>
                  <div className="text-center py-4 space-y-3">
                    <div className="w-16 h-16 rounded-full bg-transparent border border-slate-300 flex items-center justify-center mx-auto">
                      <svg viewBox="0 0 21 21" className="w-8 h-8"><rect x="0" y="0" width="10" height="10" fill="#F25022"/><rect x="11" y="0" width="10" height="10" fill="#7FBA00"/><rect x="0" y="11" width="10" height="10" fill="#00A4EF"/><rect x="11" y="11" width="10" height="10" fill="#FFB900"/></svg>
                    </div>
                    <p className="text-slate-900 text-[14px] font-light" style={{ fontFamily: "'Crimson Pro', serif" }}>Microsoft Entra ID (Azure AD)</p>
                    <p className="text-slate-600 text-sm font-mono">Connexion via votre compte Microsoft 365 organisationnel</p>
                  </div>
                  <div className="space-y-2 px-3 py-3 bg-transparent border border-slate-300 rounded-[3px]">
                    <p className="text-slate-600 text-sm font-mono uppercase tracking-widest mb-2">Protocoles supportés</p>
                    {["OpenID Connect (OIDC)", "OAuth 2.0 Authorization Code + PKCE", "Microsoft Graph API access", "Conditional Access & MFA supporté"].map((s, i) => (
                      <p key={i} className="text-slate-600 text-sm font-mono flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00A4EF] inline-block shrink-0" />{s}
                      </p>
                    ))}
                  </div>
                  <button onClick={() => simulateOAuth("Microsoft")}
                    className="w-full py-3.5 text-sm font-mono font-semibold rounded-[3px] flex items-center justify-center gap-2.5 transition-all bg-[#1B3A6B] text-white hover:bg-[#142c52]">
                    <svg viewBox="0 0 21 21" className="w-4 h-4"><rect x="0" y="0" width="10" height="10" fill="#F25022"/><rect x="11" y="0" width="10" height="10" fill="#7FBA00"/><rect x="0" y="11" width="10" height="10" fill="#00A4EF"/><rect x="11" y="11" width="10" height="10" fill="#FFB900"/></svg>
                    Continuer avec Microsoft
                  </button>
                </>
              )}
              {(ssoStep === "redirect" || ssoStep === "callback") && (
                <div className="text-center py-10 space-y-4">
                  {ssoStep === "redirect" && <>
                    <div className="w-12 h-12 rounded-full border-2 border-[#00A4EF]/30 border-t-[#00A4EF] animate-spin mx-auto" />
                    <p className="text-slate-600 text-sm font-mono">Redirection vers Microsoft…</p>
                    <p className="text-slate-600 text-sm font-mono">login.microsoftonline.com</p>
                  </>}
                  {ssoStep === "callback" && <>
                    <div className="w-12 h-12 rounded-full bg-[#00A4EF]/15 border border-[#00A4EF]/30 flex items-center justify-center mx-auto">
                      <CheckCircle2 size={24} className="text-[#00A4EF]" />
                    </div>
                    <p className="text-slate-900 text-sm font-mono">Compte Microsoft vérifié</p>
                    <p className="text-slate-600 text-sm font-mono">Résolution du workspace en cours…</p>
                  </>}
                </div>
              )}
            </div>
          )}

          {/* ── SAML SSO ── */}
          {method === "saml" && (
            <div className="space-y-4">
              {samlStep === "idle" && (
                <>
                  <div className="text-center py-2 space-y-1.5">
                    <div className="w-14 h-14 rounded-full bg-[#1B3A6B]/20 border border-[#1B3A6B]/30 flex items-center justify-center mx-auto">
                      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none"><rect x="2" y="8" width="20" height="11" rx="2" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.7"/><circle cx="8" cy="13.5" r="2" fill="currentColor" fillOpacity="0.7"/><path d="M11 13.5h7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.7"/><path d="M8 8V6a4 4 0 018 0v2" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.7"/></svg>
                    </div>
                    <p className="text-slate-900 text-[14px] font-light" style={{ fontFamily: "'Crimson Pro', serif" }}>SSO entreprise (SAML 2.0)</p>
                    <p className="text-slate-600 text-sm font-mono">Compatible : Okta, Auth0, Ping Identity, ADFS, Shibboleth</p>
                  </div>
                  <form onSubmit={handleSaml} className="space-y-3">
                    <div>
                      <label className="block text-sm font-mono uppercase tracking-widest text-slate-600 mb-1.5">Domaine organisationnel *</label>
                      <div className="flex gap-2">
                        <span className="flex items-center px-3 bg-transparent border border-slate-300 border-r-0 rounded-l-[3px] text-slate-600 text-sm font-mono">@</span>
                        <input className="flex-1 px-3.5 py-2.5 text-sm bg-transparent border border-slate-300 rounded-r-[3px] text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-[#1B3A6B]/60 font-mono transition-colors"
                          value={samlDomain} onChange={e => setSamlDomain(e.target.value)}
                          placeholder="mairie-conakry.gn" autoFocus required />
                      </div>
                      <p className="text-slate-600 text-sm font-mono mt-1">Nous détecterons automatiquement votre fournisseur d{"'"}identité (IdP)</p>
                    </div>
                    <div className="grid grid-cols-2 gap-2 py-2">
                      {[
                        { name: "Okta", color: "#009FDE" },
                        { name: "Auth0", color: "#EB5424" },
                        { name: "Ping", color: "#0033A0" },
                        { name: "ADFS", color: "#00A4EF" },
                      ].map(idp => (
                        <div key={idp.name} className="flex items-center gap-2 px-2.5 py-2 bg-transparent border border-slate-300 rounded-[3px]">
                          <span className="w-2 h-2 rounded-full shrink-0" style={{ background: idp.color }} />
                          <span className="text-slate-600 text-sm font-mono">{idp.name}</span>
                        </div>
                      ))}
                    </div>
                    <button type="submit"
                      className="w-full py-3.5 text-sm font-mono font-semibold rounded-[3px] flex items-center justify-center gap-2 transition-all hover:opacity-90"
                      style={{ background: "linear-gradient(135deg, #1B3A6B 0%, #0E1F3D 100%)", color: "white" }}>
                      Détecter mon IdP <ArrowRight size={14} />
                    </button>
                  </form>
                </>
              )}
              {samlStep === "lookup" && (
                <div className="text-center py-10 space-y-4">
                  <div className="w-12 h-12 rounded-full border-2 border-[#1B3A6B]/30 border-t-[#1B3A6B]/60 animate-spin mx-auto" />
                  <p className="text-slate-600 text-sm font-mono">Recherche du fournisseur IdP…</p>
                  <p className="text-slate-600 text-sm font-mono">{samlDomain}</p>
                </div>
              )}
              {samlStep === "redirect" && (
                <div className="text-center py-10 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-[#1B3A6B]/15 border border-[#1B3A6B]/30 flex items-center justify-center mx-auto">
                    <CheckCircle2 size={24} className="text-[#066345]" />
                  </div>
                  <p className="text-slate-900 text-sm font-mono">IdP SAML détecté</p>
                  <p className="text-slate-600 text-sm font-mono">Redirection vers votre fournisseur d{"'"}identité…</p>
                  <p className="text-slate-600 text-sm font-mono">idp.{samlDomain}/saml/sso</p>
                </div>
              )}
            </div>
          )}

          {/* Footer hint */}
          <div className="border-t border-slate-300 pt-3">
            <p className="text-sm font-mono text-slate-600 text-center">
              {COMMUNES_GUINEE.filter(c => c.type === "commune").length} communes · {COMMUNES_GUINEE.filter(c => c.type === "prefecture").length} préfectures · TLS 1.3 · SOC 2 Type II
            </p>
          </div>
        </div>
        </LoginDialog.Content>
      </LoginDialog.Portal>
    </LoginDialog.Root>
  );
}

// ─── Payment Modal ─────────────────────────────────────────────────────────────

type PayMethod = "visa" | "orange" | "bank" | "agency";
type PayStep = "method" | "form" | "processing" | "otp" | "success";

function fmtCard(v: string) {
  return v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
}
function fmtExpiry(v: string) {
  const d = v.replace(/\D/g, "").slice(0, 4);
  return d.length > 2 ? d.slice(0, 2) + "/" + d.slice(2) : d;
}
function genRef() {
  return "SNRR-" + Math.random().toString(36).toUpperCase().slice(2, 8) + "-" + Date.now().toString().slice(-4);
}

function PaymentModal({ plan, annual, onClose, onSuccess }: {
  plan: { name: string; priceMonthly: string; priceAnnual: string; currency: string };
  annual: boolean;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const [method, setMethod] = useState<PayMethod>("visa");
  const [step, setStep] = useState<PayStep>("method");
  const [card, setCard] = useState({ num: "", exp: "", cvv: "", name: "" });
  const [orange, setOrange] = useState({ phone: "", otp: "" });
  const [bank, setBank] = useState({ holder: "", iban: "", bankName: "", amount: "" });
  const [agency, setAgency] = useState({ wilaya: "", nom: "", phone: "" });
  const [ref] = useState(genRef);
  const [otpSent, setOtpSent] = useState(false);
  const [err, setErr] = useState("");

  const price = annual ? plan.priceAnnual : plan.priceMonthly;
  const totalLabel = annual ? `${plan.priceAnnual} GNF × 12 = 48 000 000 GNF` : `${plan.priceMonthly} GNF`;

  const METHODS: { id: PayMethod; label: string; sub: string; icon: React.ReactNode }[] = [
    {
      id: "visa", label: "Carte bancaire", sub: "VISA · Mastercard",
      icon: <svg viewBox="0 0 38 24" className="w-9 h-5"><rect width="38" height="24" rx="3" fill="#1A1F71" /><text x="4" y="17" fill="white" fontSize="11" fontWeight="700" fontFamily="Arial">VISA</text></svg>
    },
    {
      id: "orange", label: "Orange Money", sub: "Paiement mobile",
      icon: <svg viewBox="0 0 32 32" className="w-7 h-7"><circle cx="16" cy="16" r="16" fill="#FF6600" /><circle cx="16" cy="16" r="9" fill="white" /><circle cx="16" cy="16" r="5" fill="#FF6600" /></svg>
    },
    {
      id: "bank", label: "Virement bancaire", sub: "Tous établissements",
      icon: <svg viewBox="0 0 28 24" className="w-7 h-6" fill="none"><rect x="1" y="10" width="26" height="12" rx="1" stroke="currentColor" strokeWidth="1.5" /><path d="M14 2L2 8h24L14 2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /><rect x="5" y="13" width="3" height="6" fill="currentColor" /><rect x="12.5" y="13" width="3" height="6" fill="currentColor" /><rect x="20" y="13" width="3" height="6" fill="currentColor" /></svg>
    },
    {
      id: "agency", label: "Espèce en agence", sub: "Versement en cash",
      icon: <svg viewBox="0 0 28 22" className="w-7 h-6" fill="none"><rect x="1" y="4" width="26" height="15" rx="2" stroke="currentColor" strokeWidth="1.5" /><circle cx="14" cy="11.5" r="3.5" stroke="currentColor" strokeWidth="1.5" /><path d="M1 8h4M23 8h4M1 15h4M23 15h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
    },
  ];

  const simulate = (next: PayStep) => {
    setErr("");
    setStep("processing");
    setTimeout(() => setStep(next), 1800);
  };

  const handleVisa = (e: React.FormEvent) => {
    e.preventDefault();
    if (card.num.replace(/\s/g, "").length < 16) { setErr("Numéro de carte incomplet"); return; }
    if (card.exp.length < 5) { setErr("Date d'expiration invalide"); return; }
    if (card.cvv.length < 3) { setErr("CVV invalide"); return; }
    simulate("success");
  };

  const handleOrangeSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (orange.phone.replace(/\D/g, "").length < 9) { setErr("Numéro invalide"); return; }
    setErr(""); setStep("processing");
    setTimeout(() => { setOtpSent(true); setStep("otp"); }, 1500);
  };

  const handleOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (orange.otp.length < 4) { setErr("Code invalide"); return; }
    simulate("success");
  };

  const handleBank = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bank.holder || !bank.iban || !bank.bankName) { setErr("Remplissez tous les champs"); return; }
    simulate("success");
  };

  const handleAgency = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agency.nom || !agency.phone) { setErr("Remplissez tous les champs"); return; }
    simulate("success");
  };

  const inp = "w-full px-3.5 py-2.5 text-sm bg-white/5 border border-white/12 rounded-[3px] text-white placeholder:text-white/30 focus:outline-none focus:ring-1 focus:ring-[#1B3A6B]/60 font-mono transition-colors";

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-[#0A1628] border border-white/10 rounded-[4px] w-full max-w-lg shadow-2xl max-h-[92vh] overflow-y-auto">
        {/* Tricolor stripe */}
        <div className="h-[3px] flex rounded-t-[4px] overflow-hidden sticky top-0">
          <div className="flex-1 bg-[#CE1126]" /><div className="flex-1 bg-[#FCD116]" /><div className="flex-1 bg-[#009460]" />
        </div>

        <div className="p-7">
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-white text-xl font-light mb-0.5" style={{ fontFamily: "'Crimson Pro', serif" }}>
                {step === "success" ? "Paiement confirmé" : "Paiement sécurisé"}
              </h2>
              <p className="text-white/40 text-[11px] font-mono">
                Forfait {plan.name} · <span className="text-[#FCD116]">{price} {plan.currency}/mois</span>
                {annual && " · abonnement annuel"}
              </p>
            </div>
            <button onClick={onClose} className="text-white/30 hover:text-white transition-colors p-1"><X size={18} /></button>
          </div>

          {/* Order summary strip */}
          <div className="flex items-center justify-between px-4 py-3 bg-white/4 border border-white/8 rounded-[3px] mb-6">
            <div>
              <p className="text-white/50 text-[9px] font-mono uppercase tracking-widest">Montant total</p>
              <p className="text-white text-base font-bold font-mono mt-0.5">{totalLabel}</p>
            </div>
            <div className="text-right">
              <p className="text-white/50 text-[9px] font-mono uppercase tracking-widest">Référence</p>
              <p className="text-[#FCD116] text-[11px] font-mono mt-0.5">{ref}</p>
            </div>
          </div>

          {/* ── PROCESSING ── */}
          {step === "processing" && (
            <div className="text-center py-12 space-y-4">
              <div className="w-14 h-14 rounded-full border-2 border-[#1B3A6B]/40 border-t-[#FCD116] animate-spin mx-auto" />
              <p className="text-white/60 text-[12px] font-mono">Traitement en cours…</p>
            </div>
          )}

          {/* ── SUCCESS ── */}
          {step === "success" && (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#009460]/15 border border-[#009460]/30 flex items-center justify-center mx-auto">
                <CheckCircle2 size={32} className="text-[#009460]" />
              </div>
              <div>
                <p className="text-white text-lg font-medium" style={{ fontFamily: "'Crimson Pro', serif" }}>
                  {method === "bank" ? "Ordre de virement enregistré" : method === "agency" ? "Bon de versement généré" : "Paiement accepté !"}
                </p>
                <p className="text-white/40 text-[11px] font-mono mt-1.5">
                  {method === "bank"
                    ? "Effectuez le virement avec la référence ci-dessous. Votre compte sera activé dès réception."
                    : method === "agency"
                    ? "Présentez cette référence en agence pour effectuer le versement."
                    : "Votre abonnement est activé. Accédez à votre espace de gestion."}
                </p>
              </div>
              {(method === "bank" || method === "agency") && (
                <div className="bg-[#1B3A6B]/20 border border-[#1B3A6B]/30 rounded-[3px] p-4 text-left space-y-2">
                  <p className="text-white/40 text-[9px] font-mono uppercase tracking-widest mb-3">Instructions de paiement</p>
                  {method === "bank" && <>
                    <p className="text-white/70 text-[11px] font-mono"><span className="text-white/35">Banque :</span> Société Générale Guinée / BICIGUI</p>
                    <p className="text-white/70 text-[11px] font-mono"><span className="text-white/35">Titulaire :</span> RITS GUINEE SARL</p>
                    <p className="text-white/70 text-[11px] font-mono"><span className="text-white/35">IBAN :</span> GN61 0001 0000 1234 5678 9012 345</p>
                    <p className="text-white/70 text-[11px] font-mono"><span className="text-white/35">Objet :</span> {ref}</p>
                    <p className="text-white/70 text-[11px] font-mono"><span className="text-white/35">Montant :</span> {totalLabel}</p>
                  </>}
                  {method === "agency" && <>
                    <p className="text-white/70 text-[11px] font-mono"><span className="text-white/35">Bénéficiaire :</span> RITS GUINEE SARL</p>
                    <p className="text-white/70 text-[11px] font-mono"><span className="text-white/35">Référence :</span> <span className="text-[#FCD116]">{ref}</span></p>
                    <p className="text-white/70 text-[11px] font-mono"><span className="text-white/35">Montant :</span> {totalLabel}</p>
                    <p className="text-white/70 text-[11px] font-mono"><span className="text-white/35">Agences :</span> Conakry · Kindia · Kankan · Labé · N'Zérékoré</p>
                  </>}
                  <p className="text-white/30 text-[9px] font-mono pt-1">Contact : {CONTACT_PHONE} · {CONTACT_EMAIL}</p>
                </div>
              )}
              <button onClick={onSuccess}
                className="w-full py-3.5 text-sm font-mono font-semibold rounded-[3px] transition-all hover:opacity-90 mt-4"
                style={{ background: "linear-gradient(135deg, #009460 0%, #006040 100%)", color: "white" }}>
                {method === "bank" || method === "agency" ? "Compris, je vais effectuer le paiement" : "Accéder à mon espace"}
              </button>
            </div>
          )}

          {/* ── METHOD SELECTOR ── */}
          {step === "method" && (
            <>
              <div className="grid grid-cols-2 gap-2.5 mb-6">
                {METHODS.map(m => (
                  <button key={m.id} onClick={() => setMethod(m.id)}
                    className={`flex items-center gap-3 px-3.5 py-3.5 border rounded-[3px] text-left transition-all ${method === m.id ? "border-[#1B3A6B] bg-[#1B3A6B]/15" : "border-white/10 hover:border-white/20 bg-white/3"}`}>
                    <span className={method === m.id ? "opacity-100" : "opacity-50"}>{m.icon}</span>
                    <span>
                      <p className="text-white text-[12px] font-mono font-medium leading-tight">{m.label}</p>
                      <p className="text-white/35 text-[9px] font-mono">{m.sub}</p>
                    </span>
                    {method === m.id && <div className="ml-auto w-2 h-2 rounded-full bg-[#FCD116] shrink-0" />}
                  </button>
                ))}
              </div>
              <button onClick={() => setStep("form")}
                className="w-full py-3.5 text-sm font-mono font-semibold rounded-[3px] flex items-center justify-center gap-2 transition-all hover:opacity-90"
                style={{ background: "linear-gradient(135deg, #CE1126 0%, #8B0A1A 100%)", color: "white" }}>
                Continuer avec {METHODS.find(m => m.id === method)?.label} <ArrowRight size={14} />
              </button>
            </>
          )}

          {/* ── VISA FORM ── */}
          {step === "form" && method === "visa" && (
            <form onSubmit={handleVisa} className="space-y-3">
              <div className="flex items-center gap-2 mb-4">
                <button type="button" onClick={() => setStep("method")} className="text-white/30 hover:text-white transition-colors"><ChevronRight size={14} className="rotate-180" /></button>
                <p className="text-white/50 text-[10px] font-mono uppercase tracking-widest">Paiement par carte bancaire</p>
              </div>
              <div>
                <label className="block text-[9px] font-mono uppercase tracking-widest text-white/40 mb-1.5">Numéro de carte</label>
                <div className="relative">
                  <input className={inp} value={card.num} onChange={e => setCard(c => ({ ...c, num: fmtCard(e.target.value) }))}
                    placeholder="4111 1111 1111 1111" maxLength={19} autoFocus />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2">
                    <svg viewBox="0 0 38 24" className="w-7 h-4"><rect width="38" height="24" rx="3" fill="#1A1F71" /><text x="4" y="17" fill="white" fontSize="11" fontWeight="700" fontFamily="Arial">VISA</text></svg>
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[9px] font-mono uppercase tracking-widest text-white/40 mb-1.5">Expiration (MM/AA)</label>
                  <input className={inp} value={card.exp} onChange={e => setCard(c => ({ ...c, exp: fmtExpiry(e.target.value) }))} placeholder="12/27" maxLength={5} />
                </div>
                <div>
                  <label className="block text-[9px] font-mono uppercase tracking-widest text-white/40 mb-1.5">CVV</label>
                  <input className={inp} value={card.cvv} onChange={e => setCard(c => ({ ...c, cvv: e.target.value.replace(/\D/g, "").slice(0, 4) }))} placeholder="•••" type="password" maxLength={4} />
                </div>
              </div>
              <div>
                <label className="block text-[9px] font-mono uppercase tracking-widest text-white/40 mb-1.5">Titulaire de la carte</label>
                <input className={inp} value={card.name} onChange={e => setCard(c => ({ ...c, name: e.target.value }))} placeholder="AMADOU DIALLO" />
              </div>
              {err && <p className="text-[#CE1126] text-[11px] font-mono flex items-center gap-1.5"><AlertCircle size={12} />{err}</p>}
              <div className="flex items-center gap-2 px-3 py-2.5 bg-white/3 border border-white/8 rounded-[3px]">
                <Shield size={11} className="text-[#009460]" />
                <p className="text-white/30 text-[10px] font-mono">Connexion sécurisée SSL 256-bit · PCI DSS compliant</p>
              </div>
              <button type="submit" className="w-full py-3.5 text-sm font-mono font-semibold rounded-[3px] transition-all hover:opacity-90"
                style={{ background: "linear-gradient(135deg, #CE1126 0%, #8B0A1A 100%)", color: "white" }}>
                Payer {price} GNF
              </button>
            </form>
          )}

          {/* ── ORANGE MONEY FORM ── */}
          {step === "form" && method === "orange" && (
            <form onSubmit={handleOrangeSend} className="space-y-3">
              <div className="flex items-center gap-2 mb-4">
                <button type="button" onClick={() => setStep("method")} className="text-white/30 hover:text-white transition-colors"><ChevronRight size={14} className="rotate-180" /></button>
                <p className="text-white/50 text-[10px] font-mono uppercase tracking-widest">Orange Money Guinée</p>
              </div>
              <div className="flex justify-center py-3">
                <svg viewBox="0 0 64 64" className="w-16 h-16"><circle cx="32" cy="32" r="32" fill="#FF6600" /><circle cx="32" cy="32" r="18" fill="white" /><circle cx="32" cy="32" r="10" fill="#FF6600" /></svg>
              </div>
              <div>
                <label className="block text-[9px] font-mono uppercase tracking-widest text-white/40 mb-1.5">Numéro Orange Money</label>
                <input className={inp} value={orange.phone} type="tel"
                  onChange={e => setOrange(o => ({ ...o, phone: e.target.value }))}
                  placeholder="+224 6XX XXX XXX" autoFocus />
              </div>
              <div className="px-3 py-3 bg-[#FF6600]/8 border border-[#FF6600]/20 rounded-[3px] space-y-1">
                <p className="text-[#FF6600] text-[10px] font-mono font-semibold">Comment ça marche :</p>
                <p className="text-white/40 text-[10px] font-mono">1. Entrez votre numéro Orange Money</p>
                <p className="text-white/40 text-[10px] font-mono">2. Recevez un code OTP par SMS</p>
                <p className="text-white/40 text-[10px] font-mono">3. Confirmez le paiement de {price} GNF</p>
              </div>
              {err && <p className="text-[#CE1126] text-[11px] font-mono flex items-center gap-1.5"><AlertCircle size={12} />{err}</p>}
              <button type="submit" className="w-full py-3.5 text-sm font-mono font-semibold rounded-[3px] transition-all hover:opacity-90"
                style={{ background: "linear-gradient(135deg, #FF6600 0%, #CC4400 100%)", color: "white" }}>
                Recevoir le code OTP
              </button>
            </form>
          )}

          {/* ── OTP STEP ── */}
          {step === "otp" && (
            <form onSubmit={handleOtp} className="space-y-4">
              <div className="text-center py-2">
                <div className="w-12 h-12 rounded-full bg-[#FF6600]/15 border border-[#FF6600]/30 flex items-center justify-center mx-auto mb-3">
                  <Phone size={20} className="text-[#FF6600]" />
                </div>
                <p className="text-white text-[13px] font-mono">Code OTP envoyé</p>
                <p className="text-white/40 text-[11px] font-mono mt-1">SMS envoyé au <span className="text-white/70">{orange.phone}</span></p>
              </div>
              <div>
                <label className="block text-[9px] font-mono uppercase tracking-widest text-white/40 mb-1.5">Code OTP (4-6 chiffres)</label>
                <input className={`${inp} text-center text-2xl tracking-[0.3em]`} value={orange.otp}
                  onChange={e => setOrange(o => ({ ...o, otp: e.target.value.replace(/\D/g, "").slice(0, 6) }))}
                  placeholder="••••••" autoFocus maxLength={6} />
              </div>
              <div className="px-3 py-2.5 bg-white/3 border border-white/8 rounded-[3px]">
                <p className="text-white/30 text-[10px] font-mono">Montant débité : <span className="text-[#FF6600]">{price} GNF</span> depuis {orange.phone}</p>
              </div>
              {err && <p className="text-[#CE1126] text-[11px] font-mono flex items-center gap-1.5"><AlertCircle size={12} />{err}</p>}
              <button type="submit" className="w-full py-3.5 text-sm font-mono font-semibold rounded-[3px] transition-all hover:opacity-90"
                style={{ background: "linear-gradient(135deg, #FF6600 0%, #CC4400 100%)", color: "white" }}>
                Confirmer le paiement
              </button>
              <button type="button" onClick={() => { setStep("form"); setOtpSent(false); }}
                className="w-full py-2 text-[11px] font-mono text-white/30 hover:text-white/60 transition-colors">
                Changer de numéro
              </button>
            </form>
          )}

          {/* ── BANK FORM ── */}
          {step === "form" && method === "bank" && (
            <form onSubmit={handleBank} className="space-y-3">
              <div className="flex items-center gap-2 mb-4">
                <button type="button" onClick={() => setStep("method")} className="text-white/30 hover:text-white transition-colors"><ChevronRight size={14} className="rotate-180" /></button>
                <p className="text-white/50 text-[10px] font-mono uppercase tracking-widest">Virement bancaire</p>
              </div>
              {/* Recipient info */}
              <div className="px-4 py-3 bg-[#1B3A6B]/15 border border-[#1B3A6B]/25 rounded-[3px] space-y-1.5 mb-2">
                <p className="text-white/40 text-[9px] font-mono uppercase tracking-widest mb-2">Coordonnées bénéficiaire</p>
                <p className="text-white/70 text-[11px] font-mono"><span className="text-white/35">Titulaire : </span>RITS GUINEE SARL</p>
                <p className="text-white/70 text-[11px] font-mono"><span className="text-white/35">Banque : </span>BICIGUI / Société Générale Guinée</p>
                <p className="text-white/70 text-[11px] font-mono"><span className="text-white/35">IBAN : </span>GN61 0001 0000 1234 5678 9012 345</p>
                <p className="text-white/70 text-[11px] font-mono"><span className="text-white/35">Montant : </span><span className="text-[#FCD116]">{totalLabel}</span></p>
                <p className="text-white/70 text-[11px] font-mono"><span className="text-white/35">Référence : </span><span className="text-[#FCD116]">{ref}</span></p>
              </div>
              <div>
                <label className="block text-[9px] font-mono uppercase tracking-widest text-white/40 mb-1.5">Votre nom / institution *</label>
                <input className={inp} value={bank.holder} onChange={e => setBank(b => ({ ...b, holder: e.target.value }))} placeholder="Mairie de Kindia" autoFocus required />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[9px] font-mono uppercase tracking-widest text-white/40 mb-1.5">Votre banque *</label>
                  <input className={inp} value={bank.bankName} onChange={e => setBank(b => ({ ...b, bankName: e.target.value }))} placeholder="BICIGUI" required />
                </div>
                <div>
                  <label className="block text-[9px] font-mono uppercase tracking-widest text-white/40 mb-1.5">N° de compte</label>
                  <input className={inp} value={bank.iban} onChange={e => setBank(b => ({ ...b, iban: e.target.value }))} placeholder="GN61 ..." required />
                </div>
              </div>
              {err && <p className="text-[#CE1126] text-[11px] font-mono flex items-center gap-1.5"><AlertCircle size={12} />{err}</p>}
              <button type="submit" className="w-full py-3.5 text-sm font-mono font-semibold rounded-[3px] transition-all hover:opacity-90"
                style={{ background: "linear-gradient(135deg, #1B3A6B 0%, #0E1F3D 100%)", color: "white" }}>
                Valider le virement
              </button>
            </form>
          )}

          {/* ── AGENCY FORM ── */}
          {step === "form" && method === "agency" && (
            <form onSubmit={handleAgency} className="space-y-3">
              <div className="flex items-center gap-2 mb-4">
                <button type="button" onClick={() => setStep("method")} className="text-white/30 hover:text-white transition-colors"><ChevronRight size={14} className="rotate-180" /></button>
                <p className="text-white/50 text-[10px] font-mono uppercase tracking-widest">Espèce en agence</p>
              </div>
              <div className="px-4 py-3 bg-white/4 border border-white/10 rounded-[3px] space-y-1 mb-2">
                <p className="text-white/40 text-[9px] font-mono uppercase tracking-widest mb-2">Agences disponibles</p>
                {["Conakry (Kaloum)", "Kindia", "Kankan", "Labé", "N'Zérékoré", "Mamou", "Faranah"].map(a => (
                  <p key={a} className="text-white/50 text-[10px] font-mono flex items-center gap-1.5"><MapPin size={8} className="text-[#009460]" />{a}</p>
                ))}
              </div>
              <div>
                <label className="block text-[9px] font-mono uppercase tracking-widest text-white/40 mb-1.5">Votre nom complet *</label>
                <input className={inp} value={agency.nom} onChange={e => setAgency(a => ({ ...a, nom: e.target.value }))} placeholder="Amadou Diallo" autoFocus required />
              </div>
              <div>
                <label className="block text-[9px] font-mono uppercase tracking-widest text-white/40 mb-1.5">Téléphone *</label>
                <input className={inp} type="tel" value={agency.phone} onChange={e => setAgency(a => ({ ...a, phone: e.target.value }))} placeholder="+224 6XX XXX XXX" required />
              </div>
              <div>
                <label className="block text-[9px] font-mono uppercase tracking-widest text-white/40 mb-1.5">Agence préférée</label>
                <select className={`${inp} appearance-none`} value={agency.wilaya} onChange={e => setAgency(a => ({ ...a, wilaya: e.target.value }))}>
                  <option value="">Choisir une agence</option>
                  {["Conakry (Kaloum)", "Kindia", "Kankan", "Labé", "N'Zérékoré", "Mamou", "Faranah"].map(a => (
                    <option key={a} value={a}>{a}</option>
                  ))}
                </select>
              </div>
              <div className="px-3 py-2.5 bg-[#FCD116]/8 border border-[#FCD116]/20 rounded-[3px]">
                <p className="text-[#FCD116] text-[10px] font-mono">Montant à verser : <span className="font-bold">{price} GNF</span></p>
                <p className="text-white/30 text-[9px] font-mono mt-0.5">Présentez la référence <span className="text-[#FCD116]">{ref}</span> au guichet</p>
              </div>
              {err && <p className="text-[#CE1126] text-[11px] font-mono flex items-center gap-1.5"><AlertCircle size={12} />{err}</p>}
              <button type="submit" className="w-full py-3.5 text-sm font-mono font-semibold rounded-[3px] transition-all hover:opacity-90"
                style={{ background: "linear-gradient(135deg, #CE1126 0%, #8B0A1A 100%)", color: "white" }}>
                Générer mon bon de versement
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Contact Modal ─────────────────────────────────────────────────────────────

const CONTACT_EMAIL = "ritsguinee@gmail.com";
const CONTACT_PHONE = "+224 626 001 110";

function ContactModal({ onClose }: { onClose: () => void }) {
  const [form, setForm] = useState({ nom: "", commune: "", email: "", tel: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.nom || !form.email || !form.message) return;
    setLoading(true);
    const subject = encodeURIComponent(`[PLATFORM SNRR] Demande Préfecture — ${form.commune || form.nom}`);
    const body = encodeURIComponent(
      `Nom : ${form.nom}\nOrganisation : ${form.commune}\nEmail : ${form.email}\nTéléphone : ${form.tel}\n\n${form.message}`
    );
    setTimeout(() => {
      window.open(`mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`, "_blank");
      setSent(true);
      setLoading(false);
    }, 600);
  };

  const inp = "w-full px-3.5 py-2.5 text-sm bg-white/5 border border-white/12 rounded-[3px] text-white placeholder:text-white/30 focus:outline-none focus:ring-1 focus:ring-[#1B3A6B]/50 font-mono transition-colors resize-none";

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-[#0A1628] border border-white/10 rounded-[4px] w-full max-w-lg shadow-2xl">
        <div className="h-[3px] flex rounded-t-[4px] overflow-hidden">
          <div className="flex-1 bg-[#CE1126]" /><div className="flex-1 bg-[#FCD116]" /><div className="flex-1 bg-[#009460]" />
        </div>
        <div className="p-7">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-white text-xl font-light mb-0.5" style={{ fontFamily: "'Crimson Pro', serif" }}>
                Forfait Préfecture
              </h2>
              <p className="text-white/40 text-[11px] font-mono">Contactez notre équipe pour un devis personnalisé</p>
            </div>
            <button onClick={onClose} className="text-white/30 hover:text-white transition-colors p-1"><X size={18} /></button>
          </div>

          {/* Contact info strip */}
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <a href={`mailto:${CONTACT_EMAIL}`}
              className="flex-1 flex items-center gap-2.5 px-3.5 py-2.5 bg-white/4 border border-white/10 rounded-[3px] hover:border-white/20 transition-colors group">
              <Mail size={13} className="text-[#009460] shrink-0" />
              <span className="text-white/60 text-[11px] font-mono group-hover:text-white transition-colors truncate">{CONTACT_EMAIL}</span>
            </a>
            <a href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`}
              className="flex-1 flex items-center gap-2.5 px-3.5 py-2.5 bg-white/4 border border-white/10 rounded-[3px] hover:border-white/20 transition-colors group">
              <Phone size={13} className="text-[#FCD116] shrink-0" />
              <span className="text-white/60 text-[11px] font-mono group-hover:text-white transition-colors">{CONTACT_PHONE}</span>
            </a>
          </div>

          {sent ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#009460]/15 border border-[#009460]/30 flex items-center justify-center mx-auto">
                <CheckCircle2 size={28} className="text-[#009460]" />
              </div>
              <div>
                <p className="text-white text-base font-medium" style={{ fontFamily: "'Crimson Pro', serif" }}>Message transmis !</p>
                <p className="text-white/40 text-[12px] font-mono mt-1">Votre client mail s{"'"}est ouvert avec le message pré-rempli.</p>
                <p className="text-white/30 text-[11px] font-mono mt-1">Notre équipe vous répondra dans les 24h.</p>
              </div>
              <div className="flex flex-col gap-2 mt-4">
                <p className="text-white/35 text-[11px] font-mono">Ou contactez-nous directement :</p>
                <a href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`}
                  className="inline-flex items-center justify-center gap-2 text-[#FCD116] text-[13px] font-mono font-semibold hover:underline">
                  <Phone size={12} /> {CONTACT_PHONE}
                </a>
              </div>
              <button onClick={onClose}
                className="mt-4 w-full py-3 text-[12px] font-mono border border-white/15 rounded-[3px] text-white/60 hover:text-white hover:bg-white/5 transition-all">
                Fermer
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[9px] font-mono uppercase tracking-widest text-white/40 mb-1.5">Nom complet *</label>
                  <input className={inp} value={form.nom} onChange={set("nom")} placeholder="Amadou Diallo" autoFocus required />
                </div>
                <div>
                  <label className="block text-[9px] font-mono uppercase tracking-widest text-white/40 mb-1.5">Préfecture / Commune</label>
                  <input className={inp} value={form.commune} onChange={set("commune")} placeholder="Préfecture de Kindia" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[9px] font-mono uppercase tracking-widest text-white/40 mb-1.5">Email *</label>
                  <input className={inp} type="email" value={form.email} onChange={set("email")} placeholder="direction@prefecture.gn" required />
                </div>
                <div>
                  <label className="block text-[9px] font-mono uppercase tracking-widest text-white/40 mb-1.5">Téléphone</label>
                  <input className={inp} type="tel" value={form.tel} onChange={set("tel")} placeholder="+224 6XX XXX XXX" />
                </div>
              </div>
              <div>
                <label className="block text-[9px] font-mono uppercase tracking-widest text-white/40 mb-1.5">Message *</label>
                <textarea className={`${inp} h-24`} value={form.message} onChange={set("message")}
                  placeholder="Décrivez vos besoins : nombre de communes, modules souhaités, délai de déploiement…"
                  required />
              </div>

              {/* Features reminder */}
              <div className="bg-[#1B3A6B]/12 border border-[#1B3A6B]/25 rounded-[3px] px-4 py-3">
                <p className="text-white/50 text-[10px] font-mono mb-2">Inclus dans le forfait Préfecture :</p>
                <div className="grid grid-cols-2 gap-1">
                  {["Multi-communes illimité", "Console centrale", "Rapports consolidés", "Accompagnement dédié"].map(f => (
                    <p key={f} className="text-[10px] font-mono text-white/40 flex items-center gap-1.5">
                      <Check size={9} className="text-[#009460] shrink-0" /> {f}
                    </p>
                  ))}
                </div>
              </div>

              <button type="submit" disabled={loading}
                className="w-full py-3.5 text-sm font-mono font-semibold rounded-[3px] flex items-center justify-center gap-2 transition-all hover:opacity-90 disabled:opacity-60"
                style={{ background: "linear-gradient(135deg, #1B3A6B 0%, #0E1F3D 100%)", color: "white" }}>
                {loading
                  ? <><span className="animate-spin w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full inline-block" /> Envoi en cours…</>
                  : <><Mail size={14} /> Envoyer la demande</>}
              </button>
              <p className="text-center text-[9px] font-mono text-white/20">
                Envoyé à {CONTACT_EMAIL} · Réponse sous 24h
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Pricing Section ───────────────────────────────────────────────────────────

const PAYMENT_ICONS: Record<string, React.ReactNode> = {
  visa: (
    <svg viewBox="0 0 48 30" className="w-10 h-6 fill-current opacity-70">
      <rect width="48" height="30" rx="4" fill="white" fillOpacity="0.08" />
      <text x="5" y="21" fontSize="13" fontWeight="700" fontFamily="Arial" fill="#FCD116">VISA</text>
    </svg>
  ),
  orange: (
    <svg viewBox="0 0 48 30" className="w-10 h-6">
      <rect width="48" height="30" rx="4" fill="#FF6900" fillOpacity="0.15" />
      <circle cx="24" cy="15" r="7" fill="#FF6900" fillOpacity="0.6" />
      <text x="24" y="26" fontSize="7" fontWeight="600" fontFamily="Arial" fill="white" textAnchor="middle">MONEY</text>
    </svg>
  ),
  bank: (
    <svg viewBox="0 0 48 30" className="w-10 h-6 fill-current opacity-70">
      <rect width="48" height="30" rx="4" fill="white" fillOpacity="0.06" />
      <rect x="8" y="18" width="32" height="3" rx="1" fill="white" fillOpacity="0.4" />
      <polygon points="24,6 8,14 40,14" fill="white" fillOpacity="0.4" />
      <rect x="11" y="14" width="3" height="4" fill="white" fillOpacity="0.3" />
      <rect x="19" y="14" width="3" height="4" fill="white" fillOpacity="0.3" />
      <rect x="26" y="14" width="3" height="4" fill="white" fillOpacity="0.3" />
      <rect x="34" y="14" width="3" height="4" fill="white" fillOpacity="0.3" />
    </svg>
  ),
  cash: (
    <svg viewBox="0 0 48 30" className="w-10 h-6 fill-current opacity-70">
      <rect width="48" height="30" rx="4" fill="white" fillOpacity="0.06" />
      <rect x="8" y="10" width="32" height="10" rx="2" fill="#009460" fillOpacity="0.3" stroke="#009460" strokeOpacity="0.4" strokeWidth="1" />
      <circle cx="24" cy="15" r="3" fill="#009460" fillOpacity="0.5" />
    </svg>
  ),
};

function PricingSection({ tr, onTrial, onPay }: { tr: typeof T.fr; onTrial: () => void; onPay: (annual: boolean) => void }) {
  const [annual, setAnnual] = useState(false);

  return (
    <section id="pricing" className="scroll-mt-24 py-20 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-[#CE1126] text-[10px] font-mono uppercase tracking-widest mb-3">Tarifs</p>
          <h2 className="text-4xl font-light text-[#111827] mb-4" style={{ fontFamily: "'Crimson Pro', serif" }}>{tr.pricing.title}</h2>
          <p className="text-[#111827]/60 text-base max-w-xl mx-auto font-light">{tr.pricing.sub}</p>

          {/* Monthly / Annual toggle */}
          <div className="inline-flex items-center gap-3 mt-8 bg-[#111827]/5 border border-[#111827]/12 rounded-full p-1">
            <button
              onClick={() => setAnnual(false)}
              className={`px-5 py-2 rounded-full text-[12px] font-mono transition-all ${!annual ? "bg-[#1B3A6B] text-white shadow" : "text-[#111827]/60 hover:text-[#111827]"}`}>
              {tr.pricing.toggleMonthly}
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`px-5 py-2 rounded-full text-[12px] font-mono transition-all flex items-center gap-2 ${annual ? "bg-[#009460] text-white shadow" : "text-[#111827]/60 hover:text-[#111827]"}`}>
              {tr.pricing.toggleAnnual}
              <span className="text-[9px] px-1.5 py-0.5 bg-[#7A5A00]/12 text-[#7A5A00] rounded-full font-semibold">{tr.pricing.saveBadge}</span>
            </button>
          </div>
          {annual && (
            <p className="text-[10px] font-mono text-[#006040] mt-2">
              ✓ {tr.pricing.annualNote} — total {annual ? "48 000 000" : ""} GNF/an
            </p>
          )}
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Trial */}
          <div className="bg-white/80 border border-[#111827]/10 rounded-[4px] p-7 flex flex-col shadow-sm">
            <div className="mb-6">
              <p className="text-[#111827]/55 text-[10px] font-mono uppercase tracking-widest mb-2">{tr.pricing.trial.name}</p>
              <div className="flex items-baseline gap-1.5">
                <span className="text-4xl font-bold text-[#111827]" style={{ fontFamily: "'Crimson Pro', serif" }}>{tr.pricing.trial.price}</span>
                <span className="text-[#111827]/50 text-sm font-mono">GNF</span>
              </div>
              <p className="text-[#7A5A00] text-[11px] font-mono mt-1">{tr.pricing.trial.period}</p>
              <p className="text-[#111827]/55 text-[11px] font-mono mt-2 leading-relaxed">{tr.pricing.trial.desc}</p>
            </div>
            <ul className="space-y-2.5 mb-7 flex-1">
              {tr.pricing.trial.features.map((f, i) => (
                <li key={i} className="flex items-center gap-2.5 text-[12px] font-mono text-[#111827]/70">
                  <Check size={11} className="text-[#009460] shrink-0" /> {f}
                </li>
              ))}
            </ul>
            <button onClick={onTrial} className="w-full py-3 text-sm font-mono font-semibold border border-[#111827]/20 rounded-[3px] text-[#111827] hover:bg-[#111827]/6 transition-all">
              {tr.pricing.trial.cta}
            </button>
          </div>

          {/* Pro — highlighted */}
          <div className="relative bg-[#0E1F3D] border border-[#1B3A6B]/60 rounded-[4px] p-7 flex flex-col shadow-lg">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#CE1126] text-white text-[10px] font-mono px-3 py-1 rounded-full whitespace-nowrap">
              Recommandé
            </div>
            {annual && (
              <div className="absolute -top-3 right-5 bg-[#009460] text-white text-[9px] font-mono px-2.5 py-1 rounded-full">
                –20%
              </div>
            )}
            <div className="mb-6">
              <p className="text-white/50 text-[10px] font-mono uppercase tracking-widest mb-2">{tr.pricing.pro.name}</p>
              <div className="flex items-baseline gap-1.5">
                <span className="text-4xl font-bold text-white" style={{ fontFamily: "'Crimson Pro', serif" }}>
                  {annual ? tr.pricing.pro.priceAnnual : tr.pricing.pro.priceMonthly}
                </span>
                <span className="text-white/40 text-sm font-mono">{tr.pricing.pro.currency}</span>
              </div>
              {annual && (
                <p className="text-white/25 text-[10px] font-mono line-through mt-0.5">{tr.pricing.pro.priceMonthly} GNF/mois</p>
              )}
              <p className="text-[#FCD116] text-[11px] font-mono mt-1">
                {annual ? tr.pricing.annualNote : tr.pricing.monthlyNote}
              </p>
              <p className="text-white/35 text-[11px] font-mono mt-2 leading-relaxed">{tr.pricing.pro.desc}</p>
            </div>
            <ul className="space-y-2.5 mb-7 flex-1">
              {tr.pricing.pro.features.map((f, i) => (
                <li key={i} className="flex items-center gap-2.5 text-[12px] font-mono text-white/70">
                  <Check size={11} className="text-[#FCD116] shrink-0" /> {f}
                </li>
              ))}
            </ul>
            <button onClick={() => onPay(annual)} className="w-full py-3 text-sm font-mono font-semibold rounded-[3px] transition-all hover:opacity-90"
              style={{ background: "linear-gradient(135deg, #CE1126 0%, #8B0A1A 100%)", color: "white" }}>
              {tr.pricing.pro.cta}
            </button>
          </div>

          {/* Enterprise */}
          <div className="bg-white/80 border border-[#111827]/10 rounded-[4px] p-7 flex flex-col shadow-sm">
            <div className="mb-6">
              <p className="text-[#111827]/55 text-[10px] font-mono uppercase tracking-widest mb-2">{tr.pricing.enterprise.name}</p>
              <div className="flex items-baseline gap-1.5">
                <span className="text-2xl font-bold text-[#111827]" style={{ fontFamily: "'Crimson Pro', serif" }}>{tr.pricing.enterprise.price}</span>
              </div>
              <p className="text-[#111827]/55 text-[11px] font-mono mt-3 leading-relaxed">{tr.pricing.enterprise.desc}</p>
            </div>
            <ul className="space-y-2.5 mb-7 flex-1">
              {tr.pricing.enterprise.features.map((f, i) => (
                <li key={i} className="flex items-center gap-2.5 text-[12px] font-mono text-[#111827]/70">
                  <Check size={11} className="text-[#4A6B8A] shrink-0" /> {f}
                </li>
              ))}
            </ul>
            <button onClick={() => setShowContact(true)} className="w-full py-3 text-sm font-mono font-semibold border border-[#1B3A6B]/50 rounded-[3px] text-[#1B3A6B] hover:bg-[#1B3A6B]/8 transition-all">
              {tr.pricing.enterprise.cta}
            </button>
          </div>
        </div>

        {/* Payment methods */}
        <div className="mt-12 bg-white/70 border border-[#111827]/10 rounded-[4px] p-6">
          <p className="text-[10px] font-mono uppercase tracking-widest text-[#111827]/50 mb-5 text-center">{tr.pricing.payments.title}</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {tr.pricing.payments.methods.map(m => (
              <div key={m.key} className="flex flex-col items-center gap-2.5 p-4 bg-white/80 border border-[#111827]/10 rounded-[3px] hover:border-[#111827]/20 transition-colors">
                {PAYMENT_ICONS[m.key]}
                <div className="text-center">
                  <p className="text-[11px] font-mono font-semibold text-[#111827]/80">{m.label}</p>
                  <p className="text-[9px] font-mono text-[#111827]/50 mt-0.5 leading-relaxed">{m.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Trust badges */}
        <div className="flex flex-wrap items-center justify-center gap-6 mt-8">
          {[
            { icon: Shield, l: "SSL & Chiffrement AES-256" },
            { icon: Clock, l: "SLA 99.9% garanti" },
            { icon: Zap, l: "Déploiement 48h" },
            { icon: Globe, l: "Hébergement africain" },
          ].map(b => (
            <div key={b.l} className="flex items-center gap-2 text-[11px] font-mono text-[#111827]/45">
              <b.icon size={12} className="text-[#111827]/35" /> {b.l}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Main Landing Page ─────────────────────────────────────────────────────────

export function SaasLanding({ onEnterApp, onSuperAdmin }: {
  onEnterApp: (tenant: TenantConfig) => void;
  onSuperAdmin: () => void;
}) {
  const [lang, setLang] = useState<Lang>("fr");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [showTrial, setShowTrial] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showContact, setShowContact] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [payAnnual, setPayAnnual] = useState(false);
  const tr = T[lang];
  const fr = lang === "fr";
  const links = [["features", tr.nav.features], ["ecosysteme", fr ? "Écosystème" : "Ecosystem"], ["pricing", tr.nav.pricing]];
  const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#08704e]";
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    setMobileMenu(false);
  };

  return (
    <div className="relative min-h-screen bg-[#f6f7ef] text-[#142921] [&_.font-serif]:[font-family:'Crimson_Pro',Georgia,serif]">
      {/* Modals */}
      {showTrial && <TrialModal t={tr} onClose={() => setShowTrial(false)} onSuccess={(t) => { setShowTrial(false); onEnterApp(t); }} />}
      {showLogin && <LoginModal t={tr} onClose={() => setShowLogin(false)} onSuccess={(t) => { setShowLogin(false); onEnterApp(t); }} onSuperAdmin={() => { setShowLogin(false); onSuperAdmin(); }} />}
      {showContact && <ContactModal onClose={() => setShowContact(false)} />}
      {showPayment && (
        <PaymentModal
          plan={tr.pricing.pro}
          annual={payAnnual}
          onClose={() => setShowPayment(false)}
          onSuccess={() => { setShowPayment(false); setShowTrial(true); }}
        />
      )}

      <header className="sticky top-0 z-40 border-b border-[#d6ddd2] bg-[#fbfcf7]">
        <nav aria-label={fr ? "Navigation principale" : "Main navigation"} className="mx-auto flex min-h-[72px] max-w-7xl items-center justify-between gap-3 px-5 sm:px-8">
          <a href="#accueil" aria-label={fr ? "SNRR, accueil" : "SNRR, home"} className={`inline-flex min-h-11 items-center ${focus}`}><PlatformLogo height={37} /></a>
          <div className="hidden items-center gap-5 lg:flex">
            {links.map(([id, label]) => <button key={id} onClick={() => scrollTo(id)} className={`min-h-11 text-sm font-semibold text-[#25453a] hover:underline ${focus}`}>{label}</button>)}
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <button onClick={() => setLang(fr ? "en" : "fr")} aria-label={fr ? "Afficher en anglais" : "Show in French"} className={`min-h-11 min-w-11 text-sm font-semibold ${focus}`}><Languages size={16} className="mr-1 inline" aria-hidden />{fr ? "EN" : "FR"}</button>
            <button onClick={() => setShowLogin(true)} className={`hidden min-h-11 rounded-xl bg-[#1B3A6B] px-4 text-sm font-semibold text-white hover:bg-[#142c52] sm:block ${focus}`}>{tr.nav.login}</button>
            <button onClick={() => setShowTrial(true)} className={`${landingButton} hidden lg:inline-flex`}>{tr.nav.trial}</button>
            <button onClick={() => setMobileMenu(!mobileMenu)} aria-label={fr ? "Menu de navigation" : "Navigation menu"} aria-controls="snrr-mobile-menu" aria-expanded={mobileMenu} className={`grid min-h-11 min-w-11 place-items-center lg:hidden ${focus}`}>{mobileMenu ? <X size={21} /> : <Menu size={21} />}</button>
          </div>
        </nav>
        <div id="snrr-mobile-menu" hidden={!mobileMenu} className="border-t border-[#d6ddd2] px-5 py-3 lg:hidden">
          {links.map(([id, label]) => <button key={id} onClick={() => scrollTo(id)} className={`block min-h-11 w-full text-left text-sm font-semibold ${focus}`}>{label}</button>)}
          <div className="flex flex-wrap gap-3">
            <button onClick={() => { setMobileMenu(false); setShowLogin(true); }} className={`min-h-11 rounded-xl bg-[#1B3A6B] px-3 text-sm font-semibold text-white hover:bg-[#142c52] ${focus}`}>{tr.nav.login}</button>
            <button onClick={() => { setMobileMenu(false); setShowTrial(true); }} className={landingButton}>{tr.nav.trial}</button>
          </div>
        </div>
      </header>

      <main>
        <LandingHero fr={fr} onTrial={() => setShowTrial(true)} onExplore={() => scrollTo("features")} />
        <LandingEcosystem fr={fr} />
        <section id="features" className="scroll-mt-24 px-5 py-16 sm:px-8 lg:py-20">
          <div className="mx-auto max-w-7xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[.15em] text-[#075338]">{fr ? "Modules SNRR" : "SNRR modules"}</p>
            <h2 className="mb-3 font-serif text-4xl tracking-tight sm:text-5xl">{tr.features.title}</h2>
            <p className="mb-9 max-w-2xl text-base leading-relaxed text-[#43544c]">{tr.features.sub}</p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {tr.features.items.map(({ icon: Icon, title, desc }, i) => (
                <article key={title} className="rounded-2xl border border-[#d6ddd2] bg-white p-6">
                  <div className="mb-5 flex items-center justify-between text-[#075338]"><span className="grid h-11 w-11 place-items-center rounded-xl bg-[#e9f2e9]"><Icon size={22} aria-hidden /></span><span className="font-mono text-sm">0{i + 1}</span></div>
                  <h3 className="mb-2 text-lg font-semibold">{title}</h3>
                  <p className="text-sm leading-relaxed text-[#43544c]">{Icon === CreditCard ? (fr ? "Suivez les règlements et retrouvez les reçus associés. L’encaissement en ligne dépend de la configuration de la collectivité." : "Track payments and find their receipts. Online collection depends on the municipality’s setup.") : desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="bg-[#103d30] px-5 py-14 text-white sm:px-8">
          <div className="mx-auto max-w-7xl">
            <h2 className="mb-7 font-serif text-4xl tracking-tight">{tr.how.title}</h2>
            <ol className="grid gap-5 md:grid-cols-3">
              {tr.how.steps.map(step => <li key={step.n} className="border-t border-[#789c8e] pt-4"><p className="mb-2 font-mono text-sm text-[#efcc73]">{step.n}</p><h3 className="mb-1 text-lg font-semibold">{step.t}</h3><p className="text-sm leading-relaxed text-[#d5e6dd]">{step.d}</p></li>)}
            </ol>
          </div>
        </section>
        <PricingSection tr={tr} onTrial={() => setShowTrial(true)} onPay={ann => { setPayAnnual(ann); setShowPayment(true); }} />
        <section className="border-t border-[#d6ddd2] bg-[#eaf1e7] px-5 py-12 sm:px-8">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6">
            <h2 className="font-serif text-4xl tracking-tight">{fr ? "Un espace pour votre collectivité." : "A workspace for your municipality."}</h2>
            <button className={landingButton} onClick={() => setShowContact(true)}>{tr.nav.contact} <ArrowRight size={16} aria-hidden /></button>
          </div>
        </section>
      </main>
      <footer className="border-t border-[#d6ddd2] bg-white px-5 py-7 text-sm sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5">
          <PlatformLogo height={34} />
          <p className="text-[#43544c]">© {new Date().getFullYear()} SNRR</p>
          <button className={`min-h-11 px-2 font-semibold text-[#25453a] ${focus}`} onClick={onSuperAdmin}>Super Admin</button>
        </div>
      </footer>
    </div>
  );
}
