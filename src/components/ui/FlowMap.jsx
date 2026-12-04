import FlowLine from "./FlowLine";

const columnLabel = "font-mono text-xs text-muted";
const nodeLabel = "whitespace-nowrap font-mono text-[13px] text-ink";

function LayerCore({ layer }) {
  return (
    <>
      <p className="font-display text-[17px] font-medium leading-[1.35] text-ink">
        {layer.title}
      </p>
      <ul className="mt-3 flex flex-col gap-1.5">
        {layer.items.map((item) => (
          <li key={item} className="font-mono text-[13px] text-body">
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}

/**
 * Carte des flux : tous les systèmes reliés, et dans quel sens.
 * Les systèmes viennent des intégrations réelles — rien n'est saisi ici.
 * Le rail ambre vertical est le point de passage : tout y entre, tout en repart.
 */
export default function FlowMap({ sources, targets, layer }) {
  return (
    <figure className="m-0 overflow-hidden rounded-panel border border-hairline bg-panel">
      {/* Le schéma est décoratif pour un lecteur d'écran : une phrase le dit. */}
      <p className="sr-only">
        {sources.join(", ")} alimentent {layer.title.toLowerCase()} ({layer.items.join(", ")}),
        qui écrit dans {targets.join(" et ")}.
      </p>

      {/* ── Au-dessus de 820 : trois colonnes reliées par le rail ── */}
      <div
        aria-hidden
        className="hidden p-8 min-[820px]:grid min-[820px]:grid-cols-[1fr_auto_1fr] min-[820px]:grid-rows-[auto_1fr]"
      >
        <p className={`${columnLabel} mb-5`}>Systèmes source</p>
        {/* Le rail traverse les deux rangées : les câbles y arrivent, les sorties en repartent. */}
        <div className="row-span-2 flex flex-col justify-center self-stretch border-l border-signal px-8">
          <LayerCore layer={layer} />
        </div>
        <p className={`${columnLabel} mb-5 text-right`}>Systèmes cible</p>

        <div className="flex flex-col justify-center gap-2">
          {sources.map((name) => (
            <p key={name} className="flex h-6 items-center gap-4">
              <span className={nodeLabel}>{name}</span>
              <FlowLine />
            </p>
          ))}
        </div>

        <div className="flex flex-col justify-center gap-2">
          {targets.map((name) => (
            <p key={name} className="flex h-6 items-center gap-4">
              <FlowLine />
              <span className={nodeLabel}>{name}</span>
            </p>
          ))}
        </div>
      </div>

      {/* ── Sous 820 : la même chaîne, empilée dans le sens de lecture ── */}
      <div
        aria-hidden
        className="flex flex-col items-center p-6 text-center min-[820px]:hidden"
      >
        <p className={columnLabel}>Systèmes source</p>
        <ul className="mt-3 flex flex-col gap-1.5">
          {sources.map((name) => (
            <li key={name} className={nodeLabel}>
              {name}
            </li>
          ))}
        </ul>

        <FlowLine direction="down" />

        <LayerCore layer={layer} />

        <FlowLine direction="down" />

        <p className={columnLabel}>Systèmes cible</p>
        <ul className="mt-3 flex flex-col gap-1.5">
          {targets.map((name) => (
            <li key={name} className={nodeLabel}>
              {name}
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
}
