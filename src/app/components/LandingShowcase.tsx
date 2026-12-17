import { ArrowDown, ArrowRight, Banknote, ClipboardList, MapPin, MoveUpRight } from "lucide-react";

const providers = [
  { name: "Orange", file: "orange.svg", url: "https://www.orange.com/", fr: "Paiement mobile · mode présenté", en: "Mobile payment · listed option" },
  { name: "Leaflet", file: "leaflet.png", url: "https://leafletjs.com/", fr: "Bibliothèque cartographique", en: "Mapping library" },
  { name: "OpenStreetMap", file: "osm.svg", url: "https://www.openstreetmap.org/copyright", fr: "Fond de carte et données", en: "Basemap and data" },
] as const;

const steps = [
  { icon: ClipboardList, fr: "Recensement", en: "Registration" },
  { icon: Banknote, fr: "Taxation", en: "Tax assessment" },
  { icon: MapPin, fr: "Suivi territorial", en: "Territorial monitoring" },
];

const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#08704e]";
export const landingButton = `inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#075338] px-5 py-3 text-sm font-semibold text-white hover:bg-[#06422e] ${focus}`;

export function LandingHero({ fr, onTrial, onExplore }: { fr: boolean; onTrial: () => void; onExplore: () => void }) {
  return (
    <section aria-labelledby="snrr-hero" id="accueil" className="mx-auto max-w-7xl px-5 pb-9 pt-10 sm:px-8 lg:pt-16">
      <div className="grid items-center gap-9 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
        <div>
          <p className="mb-6 flex items-center gap-2 text-sm font-semibold uppercase tracking-[.16em] text-[#075338]"><span className="h-2 w-2 rounded-full bg-[#b68013]" />{fr ? "Finances locales · Guinée" : "Local finance · Guinea"}</p>
          <h1 id="snrr-hero" className="font-serif text-[clamp(3rem,6.1vw,6.1rem)] leading-[.94] tracking-[-.055em] text-[#142921]">{fr ? "Les recettes locales," : "Local revenue,"}<br /><em className="font-normal text-[#08704e]">{fr ? "au clair." : "made clear."}</em></h1>
          <p className="mb-7 mt-6 max-w-md text-base leading-relaxed text-[#43544c] sm:text-lg">{fr ? "Recensez les contribuables, gérez les taxes communales et suivez les encaissements dans un même espace." : "Register taxpayers, manage municipal taxes and track collections in one workspace."}</p>
          <div className="flex flex-wrap gap-3">
            <button onClick={onTrial} className={landingButton}>{fr ? "Démarrer un essai" : "Start a trial"} <ArrowRight size={17} aria-hidden /></button>
            <button onClick={onExplore} className={`inline-flex min-h-12 items-center gap-2 rounded-xl border border-[#b7c6b9] px-4 text-sm font-semibold text-[#153d2d] hover:bg-[#e7eee5] ${focus}`}>{fr ? "Explorer les modules" : "Explore modules"} <ArrowDown size={15} aria-hidden /></button>
          </div>
        </div>
        <figure className="overflow-hidden rounded-[1.65rem] bg-[#103d30] text-white">
          <div className="relative aspect-[4/3] bg-[#173e32] sm:aspect-[6/4]">
            <p className="absolute inset-0 grid place-items-center p-6 text-center text-sm">{fr ? "Collectivités locales · Guinée" : "Local government · Guinea"}</p>
            <img width={1200} height={800} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" src={`${import.meta.env.BASE_URL}landing-conakry.webp`} alt={fr ? "Illustration d’un paysage urbain côtier inspiré de Conakry" : "Illustration of a coastal cityscape inspired by Conakry"} onError={event => { event.currentTarget.hidden = true; event.currentTarget.classList.add("!hidden"); }} />
          </div>
          <figcaption className="flex flex-wrap justify-between gap-2 px-5 py-4 text-sm sm:px-6"><span className="font-semibold">{fr ? "Collectivités locales" : "Local government"}</span><span className="text-[#d3e8dc]">{fr ? "Conakry, Guinée · Illustration" : "Conakry, Guinea · Illustration"}</span></figcaption>
        </figure>
      </div>
      <ul className="mt-9 grid gap-4 border-t border-[#d6ddd2] pt-5 sm:grid-cols-3">
        {steps.map(({ icon: Icon, fr: label, en }, i) => <li key={en} className="flex items-center gap-3 text-sm font-semibold text-[#173e32]"><span className="font-mono text-[#53685b]">0{i + 1}</span><Icon size={19} aria-hidden />{fr ? label : en}</li>)}
      </ul>
    </section>
  );
}

export function LandingEcosystem({ fr }: { fr: boolean }) {
  return (
    <section id="ecosysteme" className="scroll-mt-24 border-y border-[#d6ddd2] bg-white px-5 py-12 sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-7 lg:grid-cols-[.8fr_2fr] lg:items-center">
        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-[.15em] text-[#075338]">{fr ? "Écosystème" : "Ecosystem"}</p>
          <h2 className="font-serif text-4xl tracking-tight">{fr ? "Services et technologies" : "Services and technologies"}</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#43544c]">{fr ? "Marques citées à titre informatif, sans indication de partenariat officiel." : "Brands shown for information only, without implying an official partnership."}</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {providers.map(provider => (
            <a key={provider.name} href={provider.url} className={`relative flex min-w-0 flex-col justify-center gap-2 rounded-xl border border-[#d6ddd2] p-4 text-[#173e32] hover:bg-[#f0f5ed] ${focus}`}>
              <MoveUpRight size={14} aria-hidden className="absolute right-3 top-3" />
              <img src={`${import.meta.env.BASE_URL}landing-${provider.file}`} alt="" className={`mb-1 w-24 max-w-full object-contain object-left ${provider.name === "Leaflet" ? "h-9" : "h-10"}`} onError={event => { event.currentTarget.hidden = true; event.currentTarget.classList.add("!hidden"); }} />
              <span className="text-sm font-semibold">{provider.name}</span>
              <span className="text-sm text-[#43544c]">{fr ? provider.fr : provider.en}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
