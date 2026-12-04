/**
 * Le câble : un filet ambre terminé par une pointe.
 * Signature unique de la page, utilisée partout où une donnée change de système
 * — la carte des flux du hero et chaque ligne d'intégration — et nulle part ailleurs.
 */
export default function FlowLine({ direction = "right" }) {
  if (direction === "down") {
    return (
      <span
        aria-hidden
        className="relative my-5 block h-8 w-px shrink-0 bg-signal"
      >
        {/* Pointe de 8 de large, centrée sur un filet de 1 : −3.5 de décalage. */}
        <span className="absolute bottom-0 -left-[3.5px] border-x-4 border-t-8 border-x-transparent border-t-signal" />
      </span>
    );
  }

  return (
    <span aria-hidden className="relative h-px min-w-[24px] flex-1 bg-signal">
      <span className="absolute -top-[3.5px] right-0 border-y-4 border-l-8 border-y-transparent border-l-signal" />
    </span>
  );
}
