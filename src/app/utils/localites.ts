export type Localite = { commune: string; district: string; secteur: string };
export const LOCALITES_KEY = "snrr-referentiel-localites-v1";

export function cleLocale(value: string) {
  return value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function cleCommune(value: string) {
  const name = cleLocale(value).replace(/^(?:commune urbaine|commune rurale|commune)(?: de| du| des| d)? /, "");
  return name === "sous prefecture de maneah" ? "maneah" : name;
}

const sourceConakry = "https://guineenews.org/2024/04/29/decentralisation-voici-le-nouveau-redecoupage-territorial-de-la-ville-de-conakry/";

// Public references; the absence of a sector does not imply the quartier has none.
const quartiersPublics: Record<string, string[]> = {
  // https://fr.wikipedia.org/wiki/Kaloum#Quartiers
  kaloum: ["Almamya I", "Almamya II", "Boulbinet", "Coronthie I", "Coronthie II", "Kassa", "Koulewondy", "Manquepas", "Sandervalia", "Sans Fil", "Tamara", "Téminetaye", "Tombo"],
  // https://fr.wikipedia.org/wiki/Matam_(Guin%C3%A9e)
  matam: ["Bonfi", "Bonfi Marché", "Bonfi Routière", "Boussoura", "Carrière Centre", "Carrière Cité", "Coléah Centre", "Coléah Cité", "Coléah Domino", "Coléah Imprimerie", "Hermakonon Mosquée", "Hermakonon Permanence", "Lanseboundji", "Madina Centre", "Madina Cité (SIG)", "Madina Marché", "Madina Mosquée", "Madina École", "Mafanco", "Mafanco Centre", "Matam", "Matam Centre", "Matam Lido", "Touguiwondy"],
  // Redécoupage du MATD relayé par Guinéenews, 29 avril 2024.
  ratoma: ["Taouyah", "Ratoma Dispensaire", "Ratoma Centre", "Kaporo Rails", "Hamdallaye 1", "Hamdallaye 2", "Koloma Soloprimo", "Kipé", "Kaporo Centre"],
  lambanyi: ["Nongo-centre", "Nongo Taady", "Lambanyi", "Yembeya", "Waréah", "Simbaya Gare", "Yattaya Centre", "Nassouroulaye", "Bantounka 1", "Bantounka 2", "Soumambossia", "Wanindara", "Wanindara Rails", "Kinifi"],
  sonfonia: ["Kobayah", "Yattaya Fossidet", "Yattaya Centre", "Sonfonia Gare 1", "Sonfonia Gare 2", "Sonfonia Centre 1", "Sonfonia Centre 2"],
  gbessia: ["Dabondy 1", "Dabondy 2", "Dabondy 3", "Dabondy École", "Dabondy Rails", "Gbessia Cité 1", "Gbessia Cité 2", "Gbessia Cité 3", "Gbessia École", "Gbessia Centre", "Gbessia Port 1", "Gbessia Port 2", "Dar-Es-Salam", "Cité de l’air", "Béhanzin", "Tanènè Marché", "Tanènè Mosquée", "Yimbaya École", "Yimbaya Permanence", "Yimbaya Port", "Hamdallaye Mosquée", "Yimbaya Tannerie", "Simbaya 1", "Koloma 1", "Koloma 2", "Nassouroulaye"],
  matoto: ["Matoto Centre", "Simbaya 2", "Simbaya École", "Matoto Marché", "Matoto Khabitaya", "Sangoyah Mosquée", "Sangoyah Marché", "Kissosso", "Kissosso Plateau", "Marché Enco 5", "Wanindara Dispensaire", "Wanindara Marché"],
  tombolia: ["Enta Marché", "Enta Fassa", "Tombolia", "Tombolia Plateau 1", "Dabompa Village", "Dabompa Plateau", "Lansanayah"],
  // https://fr.wikipedia.org/wiki/Man%C3%A9ah
  maneah: ["Hermakönö", "Bambayah", "Kassognah", "Kakulima", "Sömbè", "Tanènè I", "Tanènè II", "Bentourayah-Plateau", "Bentourayah-Village", "Friguiady-Nord", "Friguiady-Village", "Gomboyah-Nord", "Gomboyah village"],
  // https://fr.wikipedia.org/wiki/Fria
  fria: ["Centre Alpha Yaya", "Aviation I", "Aviation II", "Fatala", "Katourou I École", "Katourou I Mosquée", "Katourou II", "Katourou III", "Kolonfikhè", "Kondekhouré", "Kounsi", "Kimbelly", "Sabendè I", "Sabendè II", "Tabossy I", "Tabossy II", "Tigué I Mosquée", "Tigué Lako"],
  // https://fr.wikipedia.org/wiki/Kindia
  kindia: ["Gangan", "Sambaya", "Koliady I", "Kenendé", "Kindia-Gare", "Sinaniya", "Condetta III"],
  // https://fr.wikipedia.org/wiki/Lab%C3%A9
  labe: ["Daka 1", "Daka 2", "Dongora", "Dow Saré", "Konkola", "Kouroula", "Mairie", "Madina", "Mosquée", "Pounthioun", "Tata 1", "Tata 2"],
};

const secteursPublics: Record<string, Record<string, { noms: string[]; source: string }>> = {
  kaloum: { "coronthie ii": {
    noms: ["Sinkoun Kaba"],
    source: "https://guineenews.org/2024/08/14/inondation-a-coronthie-leau-est-montee-jusqua-150m-nous-navons-pas-ou-dormir-chef-de-secteur/",
  } },
  matoto: { "matoto centre": {
    noms: ["Imam Yaya Sylla"],
    source: "https://guineenews.org/2024/09/08/urgent-lecroulement-dune-cloture-fait-des-victimes-a-matoto/",
  } },
  tombolia: { "tombolia plateau 1": {
    noms: ["Industrie", "Rails", "Samourayah"],
    source: "https://guineenews.org/2026/07/22/tombolia-plateau-1-le-groupe-sonoco-remet-un-bureau-de-quartier-et-du-materiel-dassainissement/",
  } },
};

export function sourceLocalites(commune: string, district: string, catalogue: Localite[]) {
  if (catalogue.some(row => cleLocale(row.commune) === cleLocale(commune))) return undefined;
  const key = cleCommune(commune);
  const sourceSecteur = secteursPublics[key]?.[cleLocale(district)]?.source;
  if (sourceSecteur) return sourceSecteur;
  if (["ratoma", "lambanyi", "sonfonia", "gbessia", "matoto", "tombolia"].includes(key)) return sourceConakry;
  return undefined;
}

export function localitesCommune(commune: string, catalogue: Localite[]) {
  const rows = catalogue.filter(row => cleLocale(row.commune) === cleLocale(commune));
  const districts = new Map<string, { nom: string; secteurs: Map<string, string> }>();
  for (const row of rows) {
    const key = cleLocale(row.district);
    const district = districts.get(key) ?? { nom: row.district, secteurs: new Map<string, string>() };
    if (row.secteur) district.secteurs.set(cleLocale(row.secteur), row.secteur);
    districts.set(key, district);
  }
  if (!rows.length) {
    const communeKey = cleCommune(commune);
    for (const nom of quartiersPublics[communeKey] ?? []) {
      const districtKey = cleLocale(nom);
      const secteurs = secteursPublics[communeKey]?.[districtKey]?.noms ?? [];
      districts.set(districtKey, { nom, secteurs: new Map(secteurs.map(s => [cleLocale(s), s])) });
    }
  }
  const sort = (a: string, b: string) => a.localeCompare(b, "fr", { numeric: true });
  return [...districts.values()].sort((a, b) => sort(a.nom, b.nom))
    .map(d => ({ nom: d.nom, secteurs: [...d.secteurs.values()].sort(sort) }));
}

export function lireLocalites(rows: unknown[][]): Localite[] {
  const [head = [], ...data] = rows;
  const headers = head.map(cell => cleLocale(String(cell ?? "")));
  const c = headers.indexOf("commune");
  const d = headers.findIndex(h => ["district", "quartier", "district quartier", "quartier district"].includes(h));
  const s = headers.indexOf("secteur");
  if (c < 0 || d < 0 || s < 0) throw new Error("Colonnes requises : commune, district (ou quartier), secteur.");
  const entries = new Map<string, Localite>();
  for (const [i, row] of data.entries()) {
    const [commune, district, secteur] = [c, d, s].map(col => String(row[col] ?? "").trim());
    if (!commune && !district && !secteur) continue;
    if (!commune || !district) throw new Error(`Ligne ${i + 2} : renseignez la commune et le district ou quartier.`);
    entries.set([commune, district, secteur].map(cleLocale).join("|"), { commune, district, secteur });
  }
  if (!entries.size) throw new Error("Le fichier ne contient aucune localité.");
  return [...entries.values()];
}
