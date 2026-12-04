import { useEffect, useState } from "react";
import Icon from "../ui/Icon";

export default function Header({ navLinks, brandName, initial }) {
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  // Barre de progression de lecture
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  // Surlignage du lien de la section visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    document
      .querySelectorAll("main section[id]")
      .forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Menu mobile : se ferme avec Échap, au défilement et au clic hors du header.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const startY = window.scrollY;
    const close = () => setMenuOpen(false);
    const onKey = (event) => event.key === "Escape" && close();
    const onScroll = () => Math.abs(window.scrollY - startY) > 40 && close();
    const onPointer = (event) => !event.target.closest("header") && close();
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [menuOpen]);

  // Rangées de navigation : 32 de haut, 4 d'écart, une seule ligne.
  const linkClass = (href) =>
    `inline-flex h-8 items-center rounded-control px-3 font-mono text-xs transition-colors ${
      activeId && `#${activeId}` === href
        ? "bg-white/[0.07] text-ink shadow-[inset_0_1px_0_rgba(233,237,244,0.12)]"
        : "text-muted hover:bg-white/[0.04] hover:text-ink"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-night/[0.72] backdrop-blur-[14px]">
      <div className="h-[2px] bg-white/[0.05]">
        <div
          className="h-full origin-left bg-bright"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {/* Barre 56 de haut : 12 au-dessus et au-dessous d'un contrôle de 32. */}
      <div className="mx-auto flex h-14 w-[min(1180px,92vw)] items-center justify-between gap-6">
        <a href="#top" className="flex items-center gap-3 text-ink">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-control border border-hairline bg-white/[0.06] font-display text-[15px] font-medium text-ink">
            {initial}
          </span>
          <span className="hidden font-display text-[15px] font-medium min-[560px]:block">
            {brandName}
          </span>
        </a>

        <nav
          className="hidden items-center gap-1 min-[860px]:flex"
          aria-label="Navigation principale"
        >
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className={linkClass(link.href)}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="inline-flex h-8 items-center whitespace-nowrap rounded-control bg-bright px-4 font-display text-[13px] font-medium text-night transition-colors hover:bg-white"
          >
            Me contacter
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-control border border-control text-body transition-colors hover:bg-white/[0.04] hover:text-ink min-[860px]:hidden"
          >
            <Icon name={menuOpen ? "close" : "menu"} />
          </button>
        </div>
      </div>

      {/* Panneau 18 de rayon, 8 de marge intérieure : les rangées tombent à 10. */}
      {menuOpen && (
        <nav
          className="mx-auto mb-3 flex w-[min(1180px,92vw)] flex-col gap-1 rounded-panel border border-hairline bg-panel p-2 min-[860px]:hidden"
          aria-label="Navigation mobile"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={linkClass(link.href)}
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
