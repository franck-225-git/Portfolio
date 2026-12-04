/**
 * Une seule trame technique, très faible, qui appartient au monde du câblage.
 * Les lavis radiaux ont été retirés : ils n'informaient rien.
 */
export default function BackgroundDecor() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 opacity-40 [background-image:linear-gradient(rgba(233,237,244,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(233,237,244,0.02)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_100%_80%_at_50%_0%,#000_40%,transparent_100%)]"
    />
  );
}
