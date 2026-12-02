"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/gsap";
import { air, sprite, joinAir, whileVisible } from "@/lib/wind";

/**
 * The bride's bandhani chunri as real cloth (Three.js + Verlet): pinned along the top like a canopy,
 * it billows in the wind, reacts to scrolling, and can be ruffled with a finger or the mouse.
 */
export function Chunri({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let cancelled = false;
    let dispose = () => {};

    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        void Promise.all([import("three"), sprite("pat-bandhani"), sprite("border-kairi")]).then(
          ([THREE, dots, border]) => {
            if (cancelled) return;
            const phone = window.innerWidth < 768;
            const NX = phone ? 22 : 56;
            const NY = phone ? 8 : 13;
            let renderer: import("three").WebGLRenderer;
            try {
              renderer = new THREE.WebGLRenderer({
                canvas,
                alpha: true,
                antialias: true,
                powerPreference: "low-power",
              });
            } catch {
              return;
            }
            const W = canvas.clientWidth;
            const H = canvas.clientHeight;
            renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, phone ? 1.5 : 1.6));
            renderer.setSize(W, H, false);
            const scene = new THREE.Scene();
            const camera = new THREE.OrthographicCamera(0, W, H, 0, -500, 500);
            scene.add(new THREE.HemisphereLight(0xffead0, 0x9a3038, 1.9));
            const key = new THREE.DirectionalLight(0xfff1d6, 2.6);
            key.position.set(-0.7, 0.75, 0.8);
            scene.add(key);

            // paint the fabric: bandhani field with a kairi border along the hem
            const tile = document.createElement("canvas");
            const TW = (tile.width = 1024);
            const TH = (tile.height = 512);
            const g = tile.getContext("2d")!;
            g.fillStyle = "#b4202c";
            g.fillRect(0, 0, TW, TH);
            for (let x = 0; x < TW; x += 128)
              for (let y = 0; y < TH - 100; y += 128) g.drawImage(dots, x, y, 128, 128);
            const bw = 256;
            for (let x = 0; x < TW; x += bw) g.drawImage(border, x, TH - 104, bw, 104);
            const map = new THREE.CanvasTexture(tile);
            map.wrapS = THREE.RepeatWrapping;
            map.repeat.set(Math.max(1, Math.round(W / 560)), 1);
            map.colorSpace = THREE.SRGBColorSpace;
            map.anisotropy = 4;

            const drop = H * 0.66;
            const geo = new THREE.PlaneGeometry(1, 1, NX, NY);
            const pos = geo.attributes.position as import("three").BufferAttribute;
            const COLS = NX + 1;
            const ROWS = NY + 1;
            const count = COLS * ROWS;
            const x = new Float32Array(count);
            const y = new Float32Array(count);
            const z = new Float32Array(count);
            const ox = new Float32Array(count);
            const oy = new Float32Array(count);
            const oz = new Float32Array(count);
            const pin = new Uint8Array(count);
            const swags = Math.max(2, Math.round(W / (phone ? 130 : 260)));
            const every = NX / swags;
            const over = 1.16; // more cloth than width, so it folds
            const dx = (W * over) / NX;
            const dy = drop / NY;
            for (let r = 0; r < ROWS; r++)
              for (let c = 0; c < COLS; c++) {
                const i = r * COLS + c;
                x[i] = ox[i] = (c / NX) * (W + 16) - 8;
                y[i] = oy[i] = r * dy - 4;
                z[i] = oz[i] = Math.sin(c * 0.9) * 10;
                pin[i] =
                  r === 0 &&
                  (c === 0 || c === NX || Math.abs(c / every - Math.round(c / every)) < 0.5 / every)
                    ? 1
                    : 0;
                (geo.attributes.uv as import("three").BufferAttribute).setXY(i, c / NX, 1 - r / NY);
              }
            const links: [number, number, number][] = [];
            for (let r = 0; r < ROWS; r++)
              for (let c = 0; c < COLS; c++) {
                const i = r * COLS + c;
                if (c < NX) links.push([i, i + 1, dx]);
                if (r < NY) links.push([i, i + COLS, dy]);
                if (c < NX && r < NY) {
                  links.push([i, i + COLS + 1, Math.hypot(dx, dy)]);
                  links.push([i + 1, i + COLS, Math.hypot(dx, dy)]);
                }
              }
            const mat = new THREE.MeshLambertMaterial({
              map,
              side: THREE.DoubleSide,
            });
            const mesh = new THREE.Mesh(geo, mat);
            mesh.frustumCulled = false;
            scene.add(mesh);

            let top = 0;
            const locate = () => (top = canvas.getBoundingClientRect().top);
            const step = (time: number, k: number) => {
              for (let i = 0; i < count; i++) {
                if (pin[i]) continue;
                const vx = (x[i] - ox[i]) * 0.975;
                const vy = (y[i] - oy[i]) * 0.975;
                const vz = (z[i] - oz[i]) * 0.965;
                ox[i] = x[i];
                oy[i] = y[i];
                oz[i] = z[i];
                const wave =
                  Math.sin(x[i] * 0.011 + time * 1.7) +
                  Math.sin(x[i] * 0.023 - time * 1.1 + y[i] * 0.02) * 0.6;
                x[i] += vx + air.gust * 0.03 * k;
                y[i] += vy + (0.3 - air.scroll * 0.05) * k;
                z[i] += vz + wave * (0.16 + Math.abs(air.gust) * 0.1) * k;
                const px = x[i] - air.px;
                const py = y[i] + top - air.py;
                const d2 = px * px + py * py;
                if (d2 < 8100) {
                  const f = 1 - Math.sqrt(d2) / 90;
                  x[i] += air.pvx * 0.12 * f;
                  y[i] += air.pvy * 0.12 * f;
                  z[i] -= 2.4 * f;
                }
              }
              for (let it = 0; it < 4; it++)
                for (const [a, b, len] of links) {
                  const ex = x[b] - x[a];
                  const ey = y[b] - y[a];
                  const ez = z[b] - z[a];
                  const d = Math.sqrt(ex * ex + ey * ey + ez * ez) || 0.001;
                  const diff = ((d - len) / d) * 0.5;
                  const wa = pin[a] ? 0 : pin[b] ? 2 : 1;
                  const wb = pin[b] ? 0 : pin[a] ? 2 : 1;
                  x[a] += ex * diff * wa;
                  y[a] += ey * diff * wa;
                  z[a] += ez * diff * wa;
                  x[b] -= ex * diff * wb;
                  y[b] -= ey * diff * wb;
                  z[b] -= ez * diff * wb;
                }
            };
            const render = () => {
              for (let i = 0; i < count; i++) pos.setXYZ(i, x[i], H - y[i], z[i]);
              pos.needsUpdate = true;
              geo.computeVertexNormals();
              renderer.render(scene, camera);
            };
            for (let i = 0; i < 160; i++) step(i / 60, 1);
            locate();
            render();
            canvas.dataset.ready = "true";
            let n = 0;
            let release = () => {};
            let stop = () => {};
            if (!prefersReducedMotion()) {
              release = joinAir();
              stop = whileVisible(canvas, (time, delta) => {
                if (phone && n % 2 === 1) {
                  n++;
                  return;
                }
                if (n++ % 12 === 0) locate();
                step(time, Math.min(delta / 16.7, phone ? 2.4 : 1.5));
                render();
              });
            }
            dispose = () => {
              stop();
              release();
              geo.dispose();
              mat.dispose();
              map.dispose();
              renderer.dispose();
            };
          },
        );
      },
      { rootMargin: "500px" },
    );
    io.observe(canvas);
    return () => {
      cancelled = true;
      io.disconnect();
      dispose();
    };
  }, []);

  return <canvas ref={ref} className={`chunri ${className}`} aria-hidden="true" />;
}
