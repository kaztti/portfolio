type Sprite = { rows: readonly string[]; palette: Record<string, string> };

const items = {
  grass: {
    rows: ["GGGGGGGG", "GgGGGgGG", "gdgGdgdg", "dddDdddD", "dDdddDdd", "ddddDddd", "dDddddDd", "dddDdddd"],
    palette: { G: "#6aaa3a", g: "#4f8a2b", d: "#8b5a3c", D: "#6b4429" },
  },
  book: {
    rows: ["........", ".DDDDDD.", ".DPPPPDW", ".DPMPPDW", ".DPPMPDW", ".DPPPPDW", ".DDDDDD.", "........"],
    palette: { D: "#4a2a6b", P: "#8e4ec6", M: "#e2b5ff", W: "#f2efe4" },
  },
  diamond: {
    rows: ["........", ".111111.", "12222221", "12333321", ".123321.", "..1221..", "...11...", "........"],
    palette: { "1": "#0f5e5a", "2": "#2bd9c8", "3": "#a8fff3" },
  },
  chest: {
    rows: ["11111111", "12222221", "12222221", "11133111", "12233221", "12222221", "12222221", "11111111"],
    palette: { "1": "#4b2f12", "2": "#a46c2a", "3": "#d8d8d8" },
  },
  feather: {
    rows: ["......11", ".....121", "....121.", "...121..", "..121...", ".121....", ".3......", "3......."],
    palette: { "1": "#bdbdbd", "2": "#ffffff", "3": "#7a6a55" },
  },
  clock: {
    rows: ["..YYYY..", ".YssssY.", "YsssSssY", "YssssssY", "YnnnnnnY", "YnnMnnnY", ".YnnnnY.", "..YYYY.."],
    palette: { Y: "#c9a227", s: "#5fb3ff", S: "#fff26b", n: "#1b1f4b", M: "#e8e8e8" },
  },
  redstone: {
    rows: ["........", "...1....", "..121.1.", ".12321..", "..1211..", ".1.121..", "...1....", "........"],
    palette: { "1": "#6e0000", "2": "#c40000", "3": "#ff4b4b" },
  },
  compass: {
    rows: ["..GGGG..", ".GwwwwG.", "GwwwwrwG", "GwwwrwwG", "GwwKwwwG", "GwKwwwwG", ".GwwwwG.", "..GGGG.."],
    palette: { G: "#7d7d7d", w: "#e6e6e6", r: "#d02020", K: "#404040" },
  },
  pickaxe: {
    rows: [".DDDDD..", "D..SDDD.", "...S.DD.", "..S...D.", ".S......", "S.......", "........", "........"],
    palette: { D: "#2bd9c8", S: "#7a5a33" },
  },
  head: {
    rows: ["WBWWWWBW", "BWWWWWWB", "WWWWWWWW", "WBWWWWBW", "WWWWWWWW", "WWWWWWWW", "WWWBWWWW", "WWWWWWWW"],
    palette: { W: "#f4f4f4", B: "#4a2e14" },
  },
  painting: {
    rows: ["11111111", "1sssssy1", "1ssssyy1", "1sssssy1", "1gsggss1", "1gggggg1", "1gggggg1", "11111111"],
    palette: { "1": "#8b5a2b", s: "#7ec8f0", y: "#ffe066", g: "#4f9a35" },
  },
  bell: {
    rows: ["...11...", "..1221..", "..1221..", ".122221.", ".122221.", "12222221", "11111111", "...33..."],
    palette: { "1": "#8a6a10", "2": "#f2c230", "3": "#6b5a3a" },
  },
  command: {
    rows: ["11111111", "12222221", "12311121", "12131121", "12311121", "12111121", "12222221", "11111111"],
    palette: { "1": "#5a3a22", "2": "#c97b45", "3": "#f0f0f0" },
  },
  spyglass: {
    rows: ["......11", ".....121", "....121.", "...313..", "..313...", ".333....", "333.....", ".3......"],
    palette: { "1": "#a8d8f0", "2": "#ffffff", "3": "#c27c3a" },
  },
  map: {
    rows: ["11111111", "1ggbbgg1", "1gggbgg1", "1ggrgbb1", "1bggggb1", "1bbggbg1", "1gbbggg1", "11111111"],
    palette: { "1": "#d8c9a0", g: "#6aaa3a", b: "#3b7dd8", r: "#d02020" },
  },
} satisfies Record<string, Sprite>;

export type ItemIcon = keyof typeof items;

function SpriteSvg({ sprite, size, className }: { sprite: Sprite; size: number; className?: string }) {
  const width = sprite.rows[0].length;
  return (
    <svg
      viewBox={`0 0 ${width} ${sprite.rows.length}`}
      width={size}
      height={size}
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      {sprite.rows.flatMap((row, y) =>
        [...row].map((char, x) =>
          sprite.palette[char] ? (
            <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={sprite.palette[char]} />
          ) : null,
        ),
      )}
    </svg>
  );
}

export function ItemSprite({ icon, size = 32, className }: { icon: ItemIcon; size?: number; className?: string }) {
  return <SpriteSvg sprite={items[icon]} size={size} className={className} />;
}

