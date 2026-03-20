export function AmbientBackdrop() {
  const noiseSvg = encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="3" stitchTiles="stitch"/></filter><rect width="120" height="120" filter="url(#n)" opacity=".35"/></svg>`,
  );

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-black" />
      <div className="absolute inset-0 bg-gold-radial opacity-80" />
      <div className="absolute inset-0 bg-cinema-vignette opacity-80" />
      <div
        className="absolute inset-0 opacity-[0.065] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,${noiseSvg}")`,
        }}
      />
    </div>
  );
}

