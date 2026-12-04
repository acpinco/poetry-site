import { Link } from "react-router";
import { useSession } from "./session";

/** The shared brand asset (repo acpinco/avourlabs-brand); this site is always dark. */
export const AVOURLABS_LOGO =
  "https://branding.avourlabs.com/logo/logo-dark.svg";
export const AVOURLABS_URL = "https://avourlabs.com";
/** The Avour Labs support form, with this site already chosen. */
export const SUPPORT_URL = "https://avourlabs.com/support/?app=poetry";

/**
 * The footer on every page of the React app. The server-rendered pages repeat
 * it in templates/public/layout.html; keep the two looking alike.
 */
export function SiteFooter({ compact = false }: { compact?: boolean }) {
  const { session } = useSession();
  const viewer = session.status === "signed-in";
  return (
    <footer
      className={`flex shrink-0 items-center gap-4 border-t border-line-soft bg-panel px-4 py-3 text-xs ${compact ? "" : "sm:px-7"}`}
    >
      <a
        href={AVOURLABS_URL}
        target="_blank"
        rel="noopener"
        className="shrink-0 opacity-80 transition-opacity hover:opacity-100"
      >
        <img src={AVOURLABS_LOGO} alt="Avour Labs" className="h-6 w-auto" />
      </a>
      {/* Server-rendered pages, so plain links rather than client-side routes. */}
      <nav className="flex flex-wrap items-center gap-x-4 gap-y-1">
        <a href="/" className="text-gold hover:text-gold-light">
          {compact ? "About" : "About Think or Drink Poetry"}
        </a>
        <a href="/poets" className="text-gold hover:text-gold-light">
          All poets
        </a>
        <a
          href={SUPPORT_URL}
          target="_blank"
          rel="noopener"
          className="text-gold hover:text-gold-light"
        >
          Support
        </a>
      </nav>
      {viewer && (
        <Link
          to="/contact"
          className="border border-line-strong px-3 py-2 uppercase tracking-wider text-parchment hover:border-gold hover:text-gold-light"
        >
          Contact Me
        </Link>
      )}
    </footer>
  );
}
