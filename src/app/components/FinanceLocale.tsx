import { useState } from "react";
import { currencyGNF } from "../utils/fiscal";

const kinds = ["Budget voté", "Recette", "Dépense", "Transfert de l’État"] as const;
type Entry = { id: string; kind: typeof kinds[number]; date: string; ref: string; label: string; amount: number; received: boolean };
const control = "min-h-11 w-full rounded-sm border border-border bg-background px-3 text-sm focus-visible:ring-2 focus-visible:ring-primary";

export function FinanceLocale({ year, entries, onChange }: { year: string; entries: Entry[]; onChange: (entries: Entry[]) => boolean }) {
  const [kind, setKind] = useState<Entry["kind"]>("Budget voté");
  const [error, setError] = useState("");
  const [editing, setEditing] = useState<Entry | null>(null);
  const [filter, setFilter] = useState("Tous");
  const total = (kind: Entry["kind"], received?: boolean) => entries.filter(e => e.kind === kind && (received === undefined || e.received === received)).reduce((sum, e) => sum + e.amount, 0);
  const available = total("Recette") + total("Transfert de l’État", true) - total("Dépense");
  const rows = entries.filter(e => filter === "Tous" || e.kind === filter).sort((a, b) => b.date.localeCompare(a.date));

  return <section className="space-y-4 rounded-sm border border-border bg-card p-4 sm:p-5">
    <div>
      <h3 className="text-lg font-semibold">Finances de la collectivité · {year}</h3>
      <p className="text-sm text-muted-foreground">Budget, registre comptable simplifié et transferts de l’État. Données locales : elles ne sont ni partagées ni synchronisées.</p>
    </div>
    <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
      {([["Budget voté", total("Budget voté")], ["Recettes propres", total("Recette")], ["Dépenses", total("Dépense")], ["Transferts attendus", total("Transfert de l’État", false)], ["Transferts reçus", total("Transfert de l’État", true)], ["Solde des mouvements saisis", available]] as const).map(([label, amount]) =>
        <div key={label} className="rounded-sm border border-border bg-background p-3"><p className="text-sm text-muted-foreground">{label}</p><p className="font-semibold">{currencyGNF(amount)}</p></div>)}
    </div>
    <form key={editing?.id ?? "new"} className="grid items-end gap-3 border-y border-border py-4 sm:grid-cols-2 lg:grid-cols-3" onSubmit={e => {
      e.preventDefault();
      const form = e.currentTarget;
      const data = new FormData(form);
      const entry: Entry = { id: editing?.id ?? crypto.randomUUID(), kind, date: String(data.get("date")), ref: String(data.get("ref")).trim(), label: String(data.get("label")).trim(), amount: Number(data.get("amount")), received: data.get("status") === "received" };
      if (!entry.label || !entry.ref || !entry.date.startsWith(`${year}-`) || !Number.isSafeInteger(entry.amount) || entry.amount < 1) {
        setError("Vérifiez la référence, le libellé, la date de l’exercice et le montant."); return;
      }
      const next = editing ? entries.map(item => item.id === entry.id ? entry : item) : [...entries, entry];
      if (!onChange(next)) { setError("Stockage local indisponible : l’écriture n’a pas été enregistrée."); return; }
      setError(""); setEditing(null); form.reset();
    }}>
      <label className="space-y-1 text-sm">Type<select className={control} value={kind} onChange={e => setKind(e.target.value as Entry["kind"])}>{kinds.map(k => <option key={k}>{k}</option>)}</select></label>
      <label className="space-y-1 text-sm">Date<input name="date" type="date" required min={`${year}-01-01`} max={`${year}-12-31`} defaultValue={editing?.date} className={control} /></label>
      <label className="space-y-1 text-sm">Référence<input name="ref" required maxLength={80} defaultValue={editing?.ref} className={control} /></label>
      <label className="space-y-1 text-sm">Libellé<input name="label" required maxLength={160} defaultValue={editing?.label} className={control} /></label>
      <label className="space-y-1 text-sm">Montant (GNF)<input name="amount" type="number" min="1" step="1" required defaultValue={editing?.amount} className={control} /></label>
      {kind === "Transfert de l’État" && <label className="space-y-1 text-sm">Statut du transfert<select name="status" className={control} defaultValue={editing?.received ? "received" : "pending"}><option value="pending">Attendu</option><option value="received">Reçu</option></select></label>}
      <div className="flex flex-wrap gap-2"><button className="min-h-11 rounded-sm bg-primary px-4 text-sm text-primary-foreground">{editing ? "Enregistrer la modification" : "Ajouter une écriture"}</button>
        {editing && <button className="min-h-11 px-3 text-sm" type="button" onClick={() => setEditing(null)}>Annuler</button>}</div>
      {error && <p role="alert" className="text-sm text-red-800">{error}</p>}
    </form>
    <label className="block max-w-xs space-y-1 text-sm">Filtrer les écritures<select className={control} value={filter} onChange={e => setFilter(e.target.value)}>{["Tous", ...kinds].map(k => <option key={k}>{k}</option>)}</select></label>
    {rows.length ? <ul className="divide-y divide-border">{rows.map(entry => <li key={entry.id} className="flex flex-wrap items-center justify-between gap-x-4 py-2 text-sm">
      <div><p className="font-semibold">{entry.label} — {currencyGNF(entry.amount)}</p><p className="text-muted-foreground">{entry.date} · {entry.ref} · {entry.kind}{entry.kind === "Transfert de l’État" ? entry.received ? " · Reçu" : " · Attendu" : ""}</p></div>
      <div className="flex gap-2"><button type="button" className="min-h-11 px-2 underline" onClick={() => { setEditing(entry); setKind(entry.kind); setError(""); }}>Modifier</button>
      <button type="button" className="min-h-11 px-2 text-red-800 underline" onClick={() => { if (window.confirm(`Supprimer l’écriture ${entry.ref} ?`)) { if (onChange(entries.filter(e => e.id !== entry.id))) { setError(""); if (editing?.id === entry.id) setEditing(null); } else setError("Suppression impossible : stockage local indisponible."); } }}>Supprimer</button></div>
    </li>)}</ul> : <p className="text-sm text-muted-foreground">Aucune écriture pour ce filtre et cet exercice.</p>}
  </section>;
}
export type { Entry as FinanceEntry };
