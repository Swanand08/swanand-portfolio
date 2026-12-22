import { asset, type Entry } from "@/lib/content";

// Original dimensions followed by the visual centre as percentages.
// Only the cover portrait can be trimmed. Action, groups, evidence and
// new CMS uploads always keep the entire source inside the frame.
const catalogue: Record<string, [number, number, number, number]> = {
  6: [1280, 960, 55, 48],
  8: [1280, 960, 50, 42],
  10: [1350, 899, 47, 62],
  12: [1350, 899, 48, 69],
  14: [1280, 960, 50, 63],
  22: [781, 586, 50, 54],
  25: [797, 1280, 51, 49],
  26: [1125, 1500, 50, 64],
  29: [1280, 930, 50, 50],
  30: [1159, 800, 50, 50],
  31: [720, 1280, 54, 46],
  32: [960, 1280, 50, 55],
  35: [1800, 1350, 50, 50],
  39: [960, 1280, 50, 62],
  40: [720, 480, 55, 46],
  43: [960, 1280, 50, 46],
  45: [1140, 1600, 50, 50],
  48: [864, 1296, 49, 24],
  50: [1350, 1013, 50, 48],
  51: [1350, 759, 50, 50],
  52: [712, 686, 50, 50],
  53: [1254, 1254, 50, 50],
  54: [960, 1280, 51, 52],
  55: [960, 1280, 60, 46],
  56: [580, 568, 50, 50],
  57: [1280, 611, 50, 50],
  60: [853, 1280, 51, 59],
  62: [1280, 571, 50, 52],
  63: [1125, 1500, 52, 40],
  68: [800, 1132, 50, 50],
  69: [960, 1280, 75, 60],
  72: [1125, 1500, 65, 61],
  75: [960, 1280, 49, 39],
  77: [853, 1280, 51, 43],
  82: [960, 1280, 46, 63],
  83: [960, 1280, 47, 58],
  84: [1350, 1013, 68, 48],
  86: [444, 588, 57, 56],
  89: [1125, 1500, 53, 50],
};
function dimensions(item: Entry) {
  return item.source === "Owner archive #" + item.id
    ? catalogue[item.id]
    : undefined;
}
export function ratio(item: Entry) {
  const dims = dimensions(item);
  return dims ? dims[0] / dims[1] : 1;
}
export function Photo({
  item,
  view = "archive",
  priority = false,
}: {
  item: Entry;
  view?: "cover" | "archive" | "viewer" | "logo";
  priority?: boolean;
}) {
  const dims = dimensions(item);
  const cover = view === "cover" && item.id === "48" && dims;
  return (
    <img
      className="photo"
      data-view={view}
      data-format={ratio(item) < 0.9 ? "portrait" : "wide"}
      src={asset(item)}
      alt={item.title}
      width={dims?.[0]}
      height={dims?.[1]}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      style={{
        objectFit: cover ? "cover" : "contain",
        objectPosition:
          dims && view !== "viewer" ? dims[2] + "% " + dims[3] + "%" : "center",
      }}
    />
  );
}
