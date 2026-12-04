import { useState } from "react";
import FlowMap from "../ui/FlowMap";

// Un seul moment orchestré : le hero se pose au chargement, 60ms d'écart.
const step = (i) => ({ animationDelay: `${i * 60}ms` });

export default function HeroSection({ profile, stats, flowMap }) {
  const [imageBroken, setImageBroken] = useState(false);

  return (
    <section className="pb-20 pt-16">
      <p className="enter mb-8 font-mono text-xs text-muted" style={step(0)}>
        {profile.location}
      </p>

      <div className="grid grid-cols-1 items-center gap-12 min-[940px]:grid-cols-[1.4fr_0.8fr]">
        <div>
          <h1
            className="enter font-display text-[clamp(36px,4.8vw,56px)] font-medium leading-[1.06] tracking-[-0.02em] text-ink"
            style={step(1)}
          >
            {profile.heroTitleLines[0]}
            <br />
            {profile.heroTitleLines[1]}
          </h1>

          <p
            className="enter mt-6 max-w-[56ch] text-[17px] leading-[1.6] text-body"
            style={step(2)}
          >
            {profile.heroDescription}
          </p>

          <div className="enter mt-10 flex flex-wrap gap-3" style={step(3)}>
            <a
              href="#projets"
              className="inline-flex h-11 items-center rounded-control bg-bright px-5 font-display text-[15px] font-medium text-night transition-colors hover:bg-white"
            >
              Voir les projets
            </a>
            <a
              href="#contact"
              className="inline-flex h-11 items-center rounded-control border border-control px-5 font-display text-[15px] font-medium text-ink transition-colors hover:bg-white/[0.04]"
            >
              Me contacter
            </a>
          </div>
        </div>

        <div className="enter order-first flex flex-col gap-4 min-[940px]:order-none" style={step(2)}>
          <div className="relative overflow-hidden rounded-card border border-hairline bg-[#10151e]">
            {imageBroken ? (
              <div className="flex h-[360px] items-center justify-center">
                <span className="font-display text-[17px] text-muted">
                  Photo de profil
                </span>
              </div>
            ) : (
              <>
                <img
                  src={profile.profileImage}
                  alt={profile.name}
                  width="440"
                  height="360"
                  decoding="async"
                  fetchPriority="high"
                  onError={() => setImageBroken(true)}
                  className="block h-[360px] w-full object-cover object-center grayscale brightness-[0.82] contrast-[1.04] transition-[filter] duration-300 ease-smooth hover:grayscale-0 hover:brightness-100"
                />
                {/* Fond studio très clair : on le fond dans la page pour que
                    le titre reste l'élément dominant. */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night via-night/25 to-transparent"
                />
              </>
            )}
          </div>

          <div className="rounded-card border border-hairline bg-panel p-5">
            <h2 className="font-display text-[17px] font-medium leading-[1.35] text-ink">
              {profile.role}
            </h2>
            {/* Le point ambre : l'accent hors des lignes de flux, une seule fois. */}
            <p className="mt-3 flex items-center gap-2 text-[13px] text-body">
              <span className="h-2 w-2 shrink-0 rounded-full bg-signal" />
              {profile.availability}
            </p>
          </div>
        </div>
      </div>

      <dl
        className="enter mt-16 grid grid-cols-1 gap-x-10 gap-y-8 border-y border-hairline py-8 min-[620px]:grid-cols-3"
        style={step(4)}
      >
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col items-center text-center min-[620px]:items-start min-[620px]:text-left"
          >
            <dt className="order-2 mt-3 max-w-[24ch] text-[13px] leading-[1.5] text-muted">
              {stat.label}
            </dt>
            <dd className="order-1 m-0 font-display text-[40px] font-semibold leading-none tabular-nums text-ink">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>

      {/* Le moment de la page : ce que font les flux, en un seul coup d'œil.
          Il commence bas dans le premier écran pour appeler le défilement. */}
      <div className="enter mt-16" style={step(5)}>
        <FlowMap
          sources={flowMap.sources}
          targets={flowMap.targets}
          layer={flowMap.layer}
        />
      </div>
    </section>
  );
}
