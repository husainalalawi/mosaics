"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { geoGraticule10, geoOrthographic, geoPath, type GeoPermissibleObjects } from "d3-geo";
import type { FeatureCollection, Geometry } from "geojson";
import type { Drop } from "@/content/types";
import { Bottle } from "./Bottle";
import { formatPrice } from "@/lib/format";

/*
 * The landing journey: one continuous, scroll-controlled camera move.
 * Scroll progress p (0 → 1) drives everything, so the visitor controls the flight.
 *
 *   0.00 – 0.12  Scene 1  The world (drag to spin the globe)
 *   0.12 – 0.42  Scene 2  Rotate to the destination and zoom to the region
 *   0.42 – 0.60  Scene 2  Final approach to the island
 *   0.58 – 0.82  Scene 3  Destination title, story and landmarks
 *   0.82 – 1.00  Scene 4  The bottle reveal
 *
 * Every number about the destination comes from the drop's data, so Drop 002 reuses this unchanged.
 */

type Geo = {
  dots: Float32Array; // lon, lat pairs
  land: FeatureCollection<Geometry>;
  region: FeatureCollection<Geometry, { id: string; name: string }>;
};

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const range = (a: number, b: number, v: number) => clamp((v - a) / (b - a));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerpAngle = (a: number, b: number, t: number) => {
  const d = ((((b - a) % 360) + 540) % 360) - 180;
  return a + d * t;
};
const RAD = Math.PI / 180;

function camera(p: number, time: number, drop: Drop, drag: { lon: number; lat: number }, still: boolean) {
  const [tLon, tLat] = drop.coordinates;
  const drift = still ? 0 : 22 * Math.sin(time * 0.07);
  const startLon = tLon - 40 + drift + drag.lon;
  const startLat = 8 + drag.lat;
  const a = ease(range(0.1, 0.42, p));
  const lon = lerpAngle(startLon, tLon, a);
  const lat = lerp(startLat, tLat, a);
  const regionZoom = 9;
  let k =
    p < 0.42
      ? Math.exp(lerp(0, Math.log(regionZoom), ease(range(0.14, 0.42, p))))
      : Math.exp(lerp(Math.log(regionZoom), Math.log(drop.islandZoom), ease(range(0.42, 0.6, p))));
  k *= 1 + 0.18 * ease(range(0.8, 1, p)); // gentle push-in as the bottle arrives
  return { lon, lat, k };
}

export function Journey({ drop }: { drop: Drop }) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const coordRef = useRef<HTMLSpanElement>(null);
  const altRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = sectionRef.current!;
    const stage = stageRef.current!;
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const overlays = Array.from(stage.querySelectorAll<HTMLElement>("[data-in]")).map((el) => ({
      el,
      inn: el.dataset.in!.split(",").map(Number),
      out: (el.dataset.out ?? "2,3").split(",").map(Number),
    }));

    const css = getComputedStyle(document.documentElement);
    const fonts = {
      serif: css.getPropertyValue("--font-serif").trim() || "serif",
      sans: css.getPropertyValue("--font-sans").trim() || "sans-serif",
    };
    let geo: Geo | null = null;
    let w = 0, h = 0, dpr = 1;
    let target = 0, p = 0;
    let visible = true;
    let raf = 0;
    const drag = { lon: 0, lat: 0 };
    const start = performance.now();

    Promise.all(["/geo/dots.json", "/geo/land.json", "/geo/gulf-10m.json"].map((u) => fetch(u).then((r) => r.json())))
      .then(([dots, land, region]) => {
        const arr = new Float32Array(dots.length);
        for (let i = 0; i < dots.length; i++) arr[i] = dots[i] / 10;
        geo = { dots: arr, land, region };
      })
      .catch(() => {});

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = stage.clientWidth;
      h = stage.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    };
    const readScroll = () => {
      const rect = section.getBoundingClientRect();
      target = clamp(-rect.top / Math.max(1, rect.height - window.innerHeight));
    };

    const draw = (time: number) => {
      const { lon, lat, k } = camera(p, time, drop, drag, still);
      const wide = w > 900;
      const compact = w < 600;
      // In the island scene, slide the island aside to make room for the story.
      const shift = ease(range(0.5, 0.62, p)) * (1 - ease(range(0.8, 0.92, p)));
      const cx = w / 2 + (wide ? w * 0.16 : 0) * shift;
      const cy = h / 2 - (wide ? 0 : h * 0.16) * shift;
      // Portrait screens get a closer island so it doesn't feel small.
      const portraitBoost = lerp(1, clamp(h / w, 1, 1.5), ease(range(0.42, 0.6, p)));
      const R = Math.min(w, h) * 0.4 * k * portraitBoost;
      const projection = geoOrthographic().rotate([-lon, -lat]).translate([cx, cy]).scale(R).clipAngle(90);
      const path = geoPath(projection, ctx);
      const accent = drop.theme.accent;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // Atmosphere and sphere
      const globeAlpha = 1 - range(3, 8, k);
      if (globeAlpha > 0) {
        const glow = ctx.createRadialGradient(cx, cy, R * 0.92, cx, cy, R * 1.35);
        glow.addColorStop(0, `rgba(201,162,102,${0.22 * globeAlpha})`);
        glow.addColorStop(1, "rgba(201,162,102,0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(cx, cy, R * 1.35, 0, Math.PI * 2);
        ctx.fill();
      }
      const sphere = ctx.createRadialGradient(cx - R * 0.4, cy - R * 0.5, R * 0.1, cx, cy, R);
      sphere.addColorStop(0, "#16232a");
      sphere.addColorStop(1, "#070b0e");
      ctx.fillStyle = sphere;
      ctx.beginPath();
      path({ type: "Sphere" });
      ctx.fill();

      // Graticule
      const gridAlpha = 0.07 * (1 - range(2, 6, k));
      if (gridAlpha > 0.002) {
        ctx.strokeStyle = `rgba(232,217,188,${gridAlpha})`;
        ctx.lineWidth = 0.6;
        ctx.beginPath();
        path(geoGraticule10());
        ctx.stroke();
      }

      if (geo) {
        // Dots: the world as a field of tiles, warming to gold near the destination
        const dotAlpha = 1 - range(2.5, 6, k);
        if (dotAlpha > 0.01) {
          const sinLat0 = Math.sin(lat * RAD), cosLat0 = Math.cos(lat * RAD);
          const [dLon, dLat] = drop.coordinates;
          const size = clamp(R * 0.0042, 0.9, 4);
          for (let i = 0; i < geo.dots.length; i += 2) {
            const dlon = geo.dots[i], dlat = geo.dots[i + 1];
            const cosC = sinLat0 * Math.sin(dlat * RAD) + cosLat0 * Math.cos(dlat * RAD) * Math.cos((dlon - lon) * RAD);
            if (cosC < 0.05) continue;
            const pt = projection([dlon, dlat]);
            if (!pt) continue;
            const near = Math.hypot((dlon - dLon) * Math.cos(dLat * RAD), dlat - dLat);
            const warm = 1 - range(4, 22, near);
            ctx.fillStyle = warm > 0
              ? `rgba(201,162,102,${dotAlpha * (0.35 + 0.65 * warm) * cosC})`
              : `rgba(232,217,188,${dotAlpha * 0.42 * cosC})`;
            ctx.fillRect(pt[0] - size / 2, pt[1] - size / 2, size, size);
          }
        }

        // Coastlines of the world as we descend
        const landAlpha = range(2, 5, k) * (1 - range(10, 18, k));
        if (landAlpha > 0.01) {
          ctx.beginPath();
          path(geo.land as GeoPermissibleObjects);
          ctx.fillStyle = `rgba(232,217,188,${0.07 * landAlpha})`;
          ctx.fill();
          ctx.strokeStyle = `rgba(232,217,188,${0.4 * landAlpha})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }

        // The region in detail, with the destination lit
        const regionAlpha = range(5, 12, k);
        if (regionAlpha > 0.01) {
          const islandAlpha = range(25, 80, k);
          const destination = geo.region.features.find((f) => f.properties.name === drop.destination);
          // Bathymetric rings around the destination's coast
          if (destination && islandAlpha > 0) {
            ctx.lineJoin = "round";
            for (let i = 6; i >= 1; i--) {
              ctx.beginPath();
              path(destination);
              ctx.strokeStyle = `rgba(80,150,160,${0.05 * islandAlpha})`;
              ctx.lineWidth = i * i * 3.2;
              ctx.stroke();
            }
          }
          for (const f of geo.region.features) {
            if (f === destination) continue;
            ctx.beginPath();
            path(f);
            ctx.fillStyle = `rgba(232,217,188,${0.06 * regionAlpha})`;
            ctx.fill();
            ctx.strokeStyle = `rgba(232,217,188,${0.32 * regionAlpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
          if (destination) {
            ctx.beginPath();
            path(destination);
            ctx.save();
            ctx.shadowColor = accent;
            ctx.shadowBlur = 24 * regionAlpha;
            ctx.fillStyle = hexA(accent, 0.25 + 0.35 * islandAlpha);
            ctx.fill();
            ctx.restore();
            ctx.strokeStyle = hexA(drop.theme.accentSoft, 0.9 * regionAlpha);
            ctx.lineWidth = 1.2;
            ctx.stroke();
          }
        }
      }

      // Destination marker
      const markerAlpha = range(0.04, 0.16, p) * (1 - range(0.48, 0.56, p));
      const here = projection(drop.coordinates);
      if (here && markerAlpha > 0.01) {
        const t = still ? 0.5 : (time % 2.2) / 2.2;
        ctx.strokeStyle = hexA(accent, markerAlpha * (1 - t));
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(here[0], here[1], 5 + 22 * t, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = hexA(drop.theme.accentSoft, markerAlpha);
        ctx.beginPath();
        ctx.arc(here[0], here[1], 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = `500 11px ${fonts.sans}`;
        ctx.letterSpacing = "2.5px";
        ctx.fillText(`${drop.number} · ${drop.destination.toUpperCase()}`, here[0] + 14, here[1] + 4);
      }

      // Landmarks on the island
      const lmBase = range(0.6, 0.68, p) * (1 - range(0.8, 0.86, p));
      if (lmBase > 0.01) {
        drop.landmarks.forEach((lm, i) => {
          const a = lmBase * range(0.6 + i * 0.015, 0.66 + i * 0.015, p);
          const pt = projection(lm.coords);
          if (!pt || a <= 0) return;
          const left = lm.label?.side === "left";
          const dy = lm.label?.dy ?? 0;
          const dir = left ? -1 : 1;
          const lx = pt[0] + dir * 30, ly = pt[1] + dy;
          ctx.fillStyle = hexA("#F4EFE4", a);
          ctx.beginPath();
          ctx.arc(pt[0], pt[1], 2.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = hexA("#F4EFE4", a * 0.5);
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(pt[0] + dir * 4, pt[1] + (dy ? Math.sign(dy) * 3 : 0));
          ctx.lineTo(lx, ly);
          ctx.stroke();
          ctx.textAlign = left ? "right" : "left";
          ctx.shadowColor = "rgba(0,0,0,.8)";
          ctx.shadowBlur = 8;
          ctx.letterSpacing = "0px";
          ctx.font = `italic ${compact ? 15 : 18}px ${fonts.serif}`;
          ctx.fillText(lm.name, lx + dir * 6, ly + 5);
          if (!compact) {
            ctx.font = `10px ${fonts.sans}`;
            ctx.letterSpacing = "1.5px";
            ctx.fillStyle = hexA("#F4EFE4", a * 0.6);
            ctx.fillText(lm.note.toUpperCase(), lx + dir * 6, ly + 20);
          }
          ctx.shadowBlur = 0;
          ctx.textAlign = "left";
        });
      }

      // HUD
      if (coordRef.current) coordRef.current.textContent = `${Math.abs(lat).toFixed(2)}° ${lat >= 0 ? "N" : "S"}  ${Math.abs(((lon + 540) % 360) - 180).toFixed(2)}° ${((lon + 540) % 360) - 180 >= 0 ? "E" : "W"}`;
      if (altRef.current) altRef.current.textContent = `${Math.round(19000 / k).toLocaleString("en-GB")} km`;
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      p = still ? target : p + (target - p) * 0.1;
      if (Math.abs(target - p) < 0.0001) p = target;
      canvas.style.opacity = String(1 - 0.7 * range(0.82, 0.92, p));
      for (const o of overlays) {
        const op = range(o.inn[0], o.inn[1], p) * (1 - range(o.out[0], o.out[1], p));
        o.el.style.opacity = op.toFixed(3);
        o.el.style.transform = `translate3d(0, ${((1 - op) * 24).toFixed(1)}px, 0)`;
        o.el.style.visibility = op < 0.01 ? "hidden" : "visible";
      }
      draw((now - start) / 1000);
    };

    // Drag to spin the globe in the opening scene
    let dragging: { x: number; y: number; lon: number; lat: number } | null = null;
    const onDown = (e: PointerEvent) => {
      if (p > 0.1) return;
      dragging = { x: e.clientX, y: e.clientY, lon: drag.lon, lat: drag.lat };
      canvas.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const s = 180 / (Math.min(w, h) * 0.9);
      drag.lon = dragging.lon - (e.clientX - dragging.x) * s;
      drag.lat = clamp(dragging.lat + (e.clientY - dragging.y) * s, -40, 40);
    };
    const onUp = () => (dragging = null);

    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    io.observe(section);
    const ro = new ResizeObserver(resize);
    ro.observe(stage);
    resize();
    readScroll();
    p = target;
    window.addEventListener("scroll", readScroll, { passive: true });
    window.addEventListener("resize", readScroll);
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("scroll", readScroll);
      window.removeEventListener("resize", readScroll);
    };
  }, [drop]);

  const f = drop.fragrance;
  return (
    <section ref={sectionRef} className="journey" aria-label={`The journey to ${drop.destination}`}>
      <div ref={stageRef} className="journey__stage">
        <canvas ref={canvasRef} className="journey__canvas" aria-hidden="true" />

        <div className="journey__hud" aria-hidden="true">
          <span ref={coordRef} />
          <span ref={altRef} />
          <span>
            {drop.number} / {drop.chapterLine.toUpperCase()} / {drop.destination.toUpperCase()}
          </span>
        </div>

        <div className="scene scene--world" data-in="-1,0" data-out="0.07,0.12">
          <p className="eyebrow">Mosaics</p>
          <h1>
            The world is full of stories.
            <br />
            <em>Where will yours take you?</em>
          </h1>
        </div>
        <div className="scroll-hint" data-in="-1,0" data-out="0.01,0.04" aria-hidden="true">
          Scroll to begin <span />
        </div>

        <div className="scene scene--course" data-in="0.18,0.24" data-out="0.38,0.44">
          <p className="eyebrow">Setting a course</p>
          <p className="scene__line">
            {drop.number} · {drop.coordinates[1].toFixed(2)}° N, {drop.coordinates[0].toFixed(2)}° E
          </p>
        </div>

        <div className="scene scene--destination" data-in="0.58,0.64" data-out="0.78,0.83">
          <p className="eyebrow">{drop.chapterLine}</p>
          <h2>
            Drop {drop.number} <span>—</span> {drop.destination}
          </h2>
          <p className="scene__tagline">{drop.tagline}</p>
          <p>{drop.intro}</p>
        </div>

        <div className="scene scene--reveal" data-in="0.84,0.92">
          <Link href={`/drops/${drop.slug}`} className="reveal__bottle" aria-label={`Explore ${f.name}`}>
            <Bottle drop={drop} />
          </Link>
          <div className="reveal__copy">
            <p className="eyebrow">
              Drop {drop.number} · {drop.destination}
            </p>
            <h2>{f.name}</h2>
            <p>{f.shortDescription}</p>
            <p className="reveal__meta">
              Eau de parfum · {f.sizeMl} ml · {formatPrice(f.price.amount, f.price.currency)}
            </p>
            <Link href={`/drops/${drop.slug}`} className="button">
              Explore Drop {drop.number}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function hexA(hex: string, a: number) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${clamp(a)})`;
}
