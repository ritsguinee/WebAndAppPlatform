import { useState } from "react";
import type { NoticeIdentity } from "../utils/fiscal";

type Officer = { id: string; prenom: string; nom: string };

export function IdentiteDocuments({ value, officers, canEdit, onSave }: {
  value: NoticeIdentity; officers: Officer[]; canEdit: boolean; onSave: (identity: NoticeIdentity) => boolean;
}) {
  const [draft, setDraft] = useState(value);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const upload = (field: "signature" | "stamp", file?: File) => {
    if (!file) return;
    if (!["image/png", "image/jpeg"].includes(file.type) || file.size > 512 * 1024) {
      setStatus("Choisissez une image PNG ou JPEG de 512 Ko maximum."); return;
    }
    const reader = new FileReader();
    setLoading(true);
    reader.onload = () => { setDraft(d => ({ ...d, [field]: String(reader.result) })); setStatus("Image prête à enregistrer."); setLoading(false); };
    reader.onerror = () => { setStatus("Impossible de lire cette image."); setLoading(false); };
    reader.readAsDataURL(file);
  };
  return <section className="max-w-2xl space-y-4 rounded-sm border border-border bg-card p-5">
    <h2 className="text-lg font-semibold">Receveur, signature et cachet</h2>
    <p className="text-sm text-muted-foreground">Images reproduites sur les avis de la commune, conservées uniquement dans ce navigateur. Ce ne sont pas des signatures électroniques certifiées.</p>
    <form className="space-y-4" onSubmit={e => { e.preventDefault(); if (canEdit) setStatus(onSave(draft) ? "Identité des avis enregistrée sur cet appareil." : "Enregistrement impossible : stockage local indisponible."); }}>
      <fieldset disabled={!canEdit || loading} className="space-y-4">
        <label className="block space-y-1 text-sm">Receveur municipal
          <select className="block min-h-11 w-full rounded-sm border border-border bg-background px-3 focus-visible:ring-2 focus-visible:ring-primary" value={draft.recipientId ?? ""} onChange={e => {
            const recipientId = e.target.value || undefined;
            setDraft(d => ({ ...d, recipientId, signature: undefined })); setStatus("");
          }}><option value="">Non désigné</option>{officers.map(o => <option key={o.id} value={o.id}>{o.prenom} {o.nom}</option>)}</select>
        </label>
        {!officers.length && <p className="text-sm text-muted-foreground">Créez d’abord un utilisateur avec le rôle Receveur municipal.</p>}
        <div className="grid gap-4 sm:grid-cols-2">
          {(["signature", "stamp"] as const).map(field => <div key={field} className="min-w-0 rounded-sm border border-border p-3">
            <label className="block space-y-1 text-sm">{field === "signature" ? "Image de la signature" : "Image du cachet"}
              <input type="file" className="block min-h-11 w-full text-sm" accept="image/png,image/jpeg" disabled={field === "signature" && !draft.recipientId} onChange={e => { upload(field, e.target.files?.[0]); e.target.value = ""; }} />
            </label>
            {draft[field] && <div className="flex flex-wrap items-center gap-2">
              <img src={draft[field]} alt={field === "signature" ? "Aperçu de la signature" : "Aperçu du cachet"} className="h-14 max-w-28 object-contain" />
              <button type="button" className="min-h-11 px-2 text-sm text-red-800 underline" onClick={() => setDraft(d => ({ ...d, [field]: undefined }))}>Retirer</button>
            </div>}
          </div>)}
        </div>
        <button className="min-h-11 rounded-sm bg-primary px-4 text-sm text-primary-foreground disabled:opacity-60">Enregistrer l’identité des avis</button>
      </fieldset>
      {status && <p role="status" className="text-sm">{status}</p>}
    </form>
  </section>;
}
