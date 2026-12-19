import shp from "shapefile";
import { topology } from "topojson-server";
import { feature, merge } from "topojson-client";
import { presimplify, simplify } from "topojson-simplify";
import { writeFileSync } from "node:fs";
const raw = await shp.read(
  process.argv[2] ?? ".local/COUNTY_MOI_1140318.shp",
  undefined,
  { encoding: "utf-8" },
);
// Simplify shared arcs together, retaining every ring even on small islands.
const t = presimplify(topology({ counties: raw }, 1e7));
for (const arc of t.arcs)
  if (arc.length >= 4) {
    const biggest = arc.slice(1, -1).sort((a, b) => b[2] - a[2]);
    biggest[0][2] = biggest[1][2] = Infinity;
  }
const map = simplify(t, 0.000009);
const project = ([x, y]) => [(x - 120) * 200, (25.3 - y) * 218];
const inset = ["09007", "09020", "10016"];
function path(g, code) {
  const points = g.coordinates.flat(g.type === "Polygon" ? 1 : 2);
  const axis = (i) => points.map((p) => p[i]);
  const box = [0, 1].map((i) => [Math.min(...axis(i)), Math.max(...axis(i))]);
  const scale =
    88 / Math.max(...box.map(([a, b], i) => (b - a) * (i ? 1.09 : 1)));
  function xy(p) {
    return (
      inset.includes(code)
        ? p.map(
            (v, i) =>
              50 + (v - (box[i][0] + box[i][1]) / 2) * scale * (i ? -1.09 : 1),
          )
        : project(p)
    )
      .map((n) => +n.toFixed(2))
      .join(",");
  }
  if (code)
    console.log(
      code,
      xy(box.map(([a, b]) => (a + b) / 2)),
      box.map(([a, b]) => [+a.toFixed(2), +b.toFixed(2)]),
    );
  return (g.type === "Polygon" ? [g.coordinates] : g.coordinates)
    .flatMap((poly) =>
      poly.map((r) => "M" + r.slice(0, -1).map(xy).join(" ") + "Z"),
    )
    .join("");
}
const parts = map.objects.counties.geometries;
const data = Object.fromEntries(
  parts.map((g) => [
    g.properties.COUNTYCODE,
    path(feature(map, g).geometry, g.properties.COUNTYCODE),
  ]),
);
data.coast = path(
  merge(
    map,
    parts.filter((g) => !inset.includes(g.properties.COUNTYCODE)),
  ),
);
writeFileSync("src/content/map.json", JSON.stringify(data));
