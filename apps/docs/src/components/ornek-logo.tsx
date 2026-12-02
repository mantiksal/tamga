/**
 * Örnek logo: uydurma bir şirketin kelime işareti, satır içi SVG. Dokümandaki logo sırası gerçek
 * bir markanın işaretini taşımasın diye var; şekil bir karo ve ad, hepsi `currentColor`.
 */
export function OrnekLogo({ ad, renk, sekil = "kare" }: { ad: string; renk: string; sekil?: "kare" | "daire-degil" | "ucgen" }) {
  const genislik = 34 + ad.length * 13;
  return (
    <svg viewBox={`0 0 ${genislik} 28`} width={genislik} height={28} role="img" aria-label={ad}>
      {sekil === "kare" ? <rect x="1" y="1" width="26" height="26" rx="6" fill={renk} /> : null}
      {sekil === "daire-degil" ? <rect x="1" y="1" width="26" height="26" rx="13" ry="7" fill={renk} /> : null}
      {sekil === "ucgen" ? <path d="M14 1 27 27H1Z" fill={renk} /> : null}
      <text x="34" y="21" fontFamily="var(--font-display)" fontWeight="800" fontSize="20" letterSpacing="-0.5" fill="currentColor">
        {ad}
      </text>
    </svg>
  );
}
