import { Link } from "react-router";
import { useSession } from "./session";

/** Served from frontend/public, so the server-rendered pages can use it too. */
export const AVOURLABS_LOGO = "/avourlabs-logo.svg";
export const AVOURLABS_URL = "https://avourlabs.com";

/**
 * The footer on every page of the React app. The server-rendered pages repeat
 * it in templates/public/layout.html; keep the two looking alike.
 */
export function SiteFooter({ compact = false }: { compact?: boolean }) {
  const { session } = useSession();
  const viewer = session.status === "signed-in";
  return (
    <footer
      className={`flex shrink-0 items-center justify-between gap-4 border-t border-line-soft bg-panel px-4 py-3 text-xs ${compact ? "" : "sm:px-7"}`}
    >
      {/* Server-rendered pages, so plain links rather than client-side routes. */}
      <nav className="flex items-center gap-4">
        <a href="/" className="text-gold hover:text-gold-light">
          {compact ? "About" : "About Think or Drink Poetry"}
        </a>
        <a href="/poets" className="text-gold hover:text-gold-light">
          All poets
        </a>
      </nav>
      <div className="flex items-center gap-4">
        {viewer && (
          <Link
            to="/contact"
            className="border border-line-strong px-3 py-2 uppercase tracking-wider text-parchment hover:border-gold hover:text-gold-light"
          >
            Contact Me
          </Link>
        )}
        <a
          href={AVOURLABS_URL}
          className="opacity-80 transition-opacity hover:opacity-100"
        >
          <img src={AVOURLABS_LOGO} alt="AvourLabs" className="h-6 w-auto" />
        </a>
      </div>
    </footer>
  );
}
