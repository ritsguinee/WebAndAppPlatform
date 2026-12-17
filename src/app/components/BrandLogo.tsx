export const SNRR_LOGO_URL = `${import.meta.env.BASE_URL}snrr-logo.png`;
export const SNRR_MARK_URL = `${import.meta.env.BASE_URL}snrr-mark.png`;
export const SNRR_LOGO_RATIO = 1248 / 363;

export function PlatformLogoMark({ size = 32 }: { size?: number }) {
  return <img src={SNRR_MARK_URL} width={size} height={size} alt="SNRR" className="shrink-0 object-contain" />;
}

export function PlatformLogo({ height = 36, onDark = false }: { height?: number; onDark?: boolean }) {
  return (
    <img
      src={SNRR_LOGO_URL}
      width={Math.round(height * SNRR_LOGO_RATIO)}
      height={height}
      alt="SNRR — Gestion des recettes locales"
      className={onDark ? "shrink-0 rounded-sm bg-white p-1 object-contain text-slate-900 [box-sizing:content-box]" : "shrink-0 object-contain"}
    />
  );
}
