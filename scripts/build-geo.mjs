// Builds the small geo files the landing journey needs from Natural Earth (world-atlas, public domain),
// with Bahrain itself from OpenStreetMap (see step 3).
// Run with `npm run geo`. Output goes to public/geo/ and is committed.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { feature } from "topojson-client";
import { geoContains } from "d3-geo";

const require = createRequire(import.meta.url);
const read = (f) => JSON.parse(readFileSync(require.resolve(`world-atlas/${f}`), "utf8"));
mkdirSync("public/geo", { recursive: true });

const round = (n, d) => Math.round(n * 10 ** d) / 10 ** d;
const roundCoords = (c, d) => (typeof c[0] === "number" ? [round(c[0], d), round(c[1], d)] : c.map((x) => roundCoords(x, d)));

// 1. World land outline (110m) for the zoomed-out and mid-zoom views.
const land50 = feature(read("land-110m.json"), read("land-110m.json").objects.land);
const roundAll = (fc, d) => (fc.features || [fc]).forEach((f) => (f.geometry.coordinates = roundCoords(f.geometry.coordinates, d)));
roundAll(land50, 2);
writeFileSync("public/geo/land.json", JSON.stringify(land50));

// 2. Dot grid on land (110m is plenty for dots), evenly spaced on the sphere.
const land110 = feature(read("land-110m.json"), read("land-110m.json").objects.land);
const dots = [];
const step = 1.1;
for (let lat = -58; lat <= 82; lat += step) {
  const lonStep = step / Math.max(Math.cos((lat * Math.PI) / 180), 0.15);
  for (let lon = -180; lon < 180; lon += lonStep) {
    if (geoContains(land110, [lon, lat])) dots.push(Math.round(lon * 10), Math.round(lat * 10));
  }
}
writeFileSync("public/geo/dots.json", JSON.stringify(dots));

// 3. Gulf countries at 10m for the close approach, with Bahrain flagged.
const c10 = read("countries-10m.json");
const gulfIds = new Set(["048", "682", "634", "784", "414", "364", "368", "512"]);
const gulf = feature(c10, {
  type: "GeometryCollection",
  geometries: c10.objects.countries.geometries.filter((g) => gulfIds.has(g.id)),
});
gulf.features.forEach((f) => {
  f.geometry.coordinates = roundCoords(f.geometry.coordinates, 4);
  f.properties = { id: f.id, name: f.properties.name };
});
// Natural Earth simplifies Bahrain to a single island (no Muharraq, Sitra, Amwaj, Durrat Al Bahrain or Hawar),
// so Bahrain itself comes from OpenStreetMap's coastline instead: scripts/data/bahrain-osm.geojson.
// That file is OpenStreetMap data, (c) OpenStreetMap contributors, ODbL 1.0; the site credits it in the footer.
const bahrain = JSON.parse(readFileSync("scripts/data/bahrain-osm.geojson", "utf8"));
const bh = gulf.features.find((f) => f.properties.id === "048");
bh.geometry = bahrain.geometry;
writeFileSync("public/geo/gulf-10m.json", JSON.stringify(gulf));

console.log(`dots: ${dots.length / 2}, gulf features: ${gulf.features.length}`);
