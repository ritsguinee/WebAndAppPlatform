export type Localite = { commune: string; district: string; secteur: string };
export const LOCALITES_KEY = "snrr-referentiel-localites-v1";

export function cleLocale(value: string) {
  return value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function cleCommune(value: string) {
  return cleLocale(value).replace(/^(?:commune urbaine|commune rurale|commune)(?: de| du| des| d)? /, "");
}

// Public, partial lists: no sector is inferred from a quartier name.
const quartiersPublics: Record<string, string[]> = {
  // https://fr.wikipedia.org/wiki/Kaloum#Quartiers
  kaloum: ["Almamya I", "Almamya II", "Boulbinet", "Coronthie I", "Coronthie II", "Kassa", "Koulewondy", "Manquepas", "Sandervalia", "Sans Fil", "Tamara", "Téminetaye", "Tombo"],
  // https://fr.wikipedia.org/wiki/Matam_(Guin%C3%A9e)
  matam: ["Bonfi", "Bonfi Marché", "Bonfi Routière", "Boussoura", "Carrière Centre", "Carrière Cité", "Coléah Centre", "Coléah Cité", "Coléah Domino", "Coléah Imprimerie", "Hermakonon Mosquée", "Hermakonon Permanence", "Lanseboundji", "Madina Centre", "Madina Cité (SIG)", "Madina Marché", "Madina Mosquée", "Madina École", "Mafanco", "Mafanco Centre", "Matam", "Matam Centre", "Matam Lido", "Touguiwondy"],
  // https://fr.wikipedia.org/wiki/Ratoma#Quartiers (post-2024 list)
  ratoma: ["Taouyah", "Ratoma Dispensaire", "Ratoma Centre", "Kaporo Rails", "Hamdallaye 1", "Hamdallaye 2", "Koloma", "Soloprimo", "Kipé", "Kaporo Centre", "Bambéto", "Nassouroulaye"],
  // https://fr.wikipedia.org/wiki/Kindia
  kindia: ["Gangan", "Sambaya", "Koliady I", "Kenendé", "Kindia-Gare", "Sinaniya", "Condetta III"],
  // https://fr.wikipedia.org/wiki/Lab%C3%A9
  labe: ["Daka 1", "Daka 2", "Dongora", "Dow Saré", "Konkola", "Kouroula", "Mairie", "Madina", "Mosquée", "Pounthioun", "Tata 1", "Tata 2"],
};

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
    for (const nom of quartiersPublics[cleCommune(commune)] ?? []) districts.set(cleLocale(nom), { nom, secteurs: new Map() });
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
