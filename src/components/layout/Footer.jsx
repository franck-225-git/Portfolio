import Icon from "../ui/Icon";

export default function Footer({ year, brandName, socialLinks }) {
  const linkClass =
    "inline-flex h-9 items-center gap-2 rounded-control border border-control px-4 font-mono text-xs text-body transition-colors hover:border-hairline hover:bg-white/[0.04] hover:text-ink";

  return (
    <footer className="relative z-10 border-t border-hairline">
      <div className="mx-auto flex w-[min(1180px,92vw)] flex-wrap items-center justify-between gap-8 py-10">
        <div>
          <p className="font-display text-[clamp(24px,4vw,44px)] font-medium leading-[1.05] tracking-[-0.02em] text-ink">
            {brandName}
          </p>
          <p className="mt-3 font-mono text-xs text-muted">
            © {year} — Abidjan, Côte d'Ivoire
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {/* Un lien sans URL réelle ("#") n'est pas affiché. */}
          {socialLinks.filter((link) => link.href !== "#").map((link) => {
            const external = link.href.startsWith("http");
            return (
              <a
                key={link.label}
                href={link.href}
                className={linkClass}
                {...(external
                  ? { target: "_blank", rel: "noreferrer noopener" }
                  : {})}
              >
                {link.label}
                {external && <Icon name="arrowUpRight" />}
              </a>
            );
          })}
          <a href="#top" className={linkClass}>
            Haut
            <Icon name="arrowUp" />
          </a>
        </div>
      </div>
    </footer>
  );
}
