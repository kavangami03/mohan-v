"use client";

import { useEffect, useRef } from "react";
import type { WebGLRenderer } from "three";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { air, joinAir } from "@/lib/wind";

type Petal = {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  rx: number;
  ry: number;
  rz: number;
  wx: number;
  wy: number;
  wz: number;
  s: number;
  rest: number;
};

const COLORS = [0xf29d1b, 0xe0671c, 0xf8c544, 0xc62f2d, 0xe58a78, 0xa51c2a];
const rnd = (a: number, b = -a) => a + Math.random() * (b - a);

/**
 * 3D petals (Three.js) with simple aerodynamics: a petal falling flat meets far more air than one
 * falling edge-on, so each one flutters, slides and tumbles on its own. Pointer and scroll stir the air.
 */
export function Petals() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || prefersReducedMotion()) return;
    let dispose = () => {};
    let cancelled = false;
    let pending = 0;
    const queueBurst = () => void pending++;
    window.addEventListener("invite:burst", queueBurst);

    // load Three.js only once the guest is past the loader
    const start = () => {
      window.removeEventListener("invite:enter", start);
      window.removeEventListener("invite:open", start);
      void import("three").then((THREE) => {
        if (cancelled) return;
        window.removeEventListener("invite:burst", queueBurst);
        const phone = window.innerWidth < 768;
        const MAX = phone ? 56 : 150;
        let renderer: WebGLRenderer;
        try {
          renderer = new THREE.WebGLRenderer({
            canvas,
            alpha: true,
            antialias: !phone,
            powerPreference: "low-power",
          });
        } catch {
          return;
        }
        renderer.setPixelRatio(1); // soft, fast-moving petals: 1 pixel per CSS pixel is plenty
        const scene = new THREE.Scene();
        const camera = new THREE.OrthographicCamera(0, 1, 1, 0, -600, 600);
        scene.add(new THREE.HemisphereLight(0xfff2d8, 0xb4604a, 2.2));
        const sun = new THREE.DirectionalLight(0xfff0cf, 2.1);
        sun.position.set(-0.5, 0.8, 0.9);
        scene.add(sun);

        // a cupped petal: pointed at the base, curled at the rim
        const geo = new THREE.PlaneGeometry(1, 1.35, 4, 5);
        const pos = geo.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          const u = pos.getX(i) * 2;
          const v = pos.getY(i) / 1.35 + 0.5;
          const width = Math.sin(Math.PI * Math.min(1, v * 0.86 + 0.08)) ** 0.7;
          pos.setX(i, u * 0.5 * width);
          pos.setZ(i, 0.26 * u * u * width + 0.22 * (v - 0.4) ** 2);
        }
        geo.computeVertexNormals();
        const mat = new THREE.MeshLambertMaterial({
          side: THREE.DoubleSide,
        });
        const mesh = new THREE.InstancedMesh(geo, mat, MAX);
        mesh.frustumCulled = false;
        const color = new THREE.Color();
        for (let i = 0; i < MAX; i++)
          mesh.setColorAt(i, color.setHex(COLORS[i % COLORS.length]).offsetHSL(0, 0, rnd(0.04)));
        scene.add(mesh);

        let w = 0;
        let h = 0;
        const resize = () => {
          w = window.innerWidth;
          h = window.innerHeight;
          renderer.setSize(w, h, false);
          camera.right = w;
          camera.top = h;
          camera.updateProjectionMatrix();
        };
        resize();

        const petals: Petal[] = [];
        const add = (x: number, y: number, vx: number, vy: number) => {
          if (petals.length >= MAX) return;
          petals.push({
            x,
            y,
            z: rnd(120),
            vx,
            vy,
            vz: rnd(1),
            rx: rnd(6),
            ry: rnd(6),
            rz: rnd(6),
            wx: rnd(0.09),
            wy: rnd(0.09),
            wz: rnd(0.05),
            s: rnd(13, phone ? 22 : 26),
            rest: 0,
          });
        };

        const M = new THREE.Matrix4();
        const Q = new THREE.Quaternion();
        const E = new THREE.Euler();
        const N = new THREE.Vector3();
        const P = new THREE.Vector3();
        const S = new THREE.Vector3();
        const ambient = !phone;
        let nearTop = window.scrollY < h * 0.35;
        let awake = false;
        let spawn = 0;

        const move = (p: Petal, k: number) => {
          N.set(0, 0, 1).applyEuler(E.set(p.rx, p.ry, p.rz));
          // velocity relative to the moving air
          const rvx = p.vx - air.gust * 0.9;
          const rvy = p.vy + air.scroll * 0.55;
          const face = N.x * rvx + N.y * rvy + N.z * p.vz;
          const drag = 0.014 * Math.hypot(rvx, rvy, p.vz);
          const press = 0.05 * Math.abs(face); // pressure on the flat side pushes along the normal
          p.vx += (-rvx * drag - N.x * face * press) * k;
          p.vy += (0.085 - rvy * drag - N.y * face * press) * k;
          p.vz += (-p.vz * drag - N.z * face * press) * k;
          // the pressure centre is off middle, so the petal is turned as it falls
          p.wx = (p.wx + (N.y * face * 0.0016 + rnd(0.0012)) * k) * (1 - 0.018 * k);
          p.wy = (p.wy + (-N.x * face * 0.0016 + rnd(0.0012)) * k) * (1 - 0.018 * k);
          p.wz *= 1 - 0.01 * k;
          const dx = p.x - air.px;
          const dy = p.y - air.py;
          const d2 = dx * dx + dy * dy;
          if (d2 < 14400) {
            const f = 1 - Math.sqrt(d2) / 120;
            p.vx += air.pvx * 0.09 * f;
            p.vy += air.pvy * 0.09 * f;
            p.wz += air.pvx * 0.002 * f;
          }
          p.x += p.vx * k;
          p.y += p.vy * k;
          p.z = Math.max(-200, Math.min(200, p.z + p.vz * k));
          p.rx += p.wx * k;
          p.ry += p.wy * k;
          p.rz += p.wz * k;
        };

        const tick = (_time: number, delta: number) => {
          const k = Math.min(delta / 16.7, 2);
          spawn += k;
          if (
            ambient &&
            nearTop &&
            spawn > 26 &&
            petals.length < 22 &&
            document.documentElement.dataset.gate === undefined
          ) {
            spawn = 0;
            add(rnd(-40, w + 40), -30, rnd(0.6), 0.6);
          }
          for (let i = petals.length - 1; i >= 0; i--) {
            const p = petals[i];
            if (p.rest) {
              p.rest += k;
              if (p.rest > 260) petals.splice(i, 1);
              continue;
            }
            move(p, k);
            // some land on the palace floor and lie there for a moment
            if (nearTop && p.y > h - 16 && p.vy > 0) {
              p.rest = 1;
              p.rx = 1.15;
              p.ry *= 0.2;
              p.y = h - rnd(4, 12);
            } else if (p.y > h + 60 || p.y < -260 || p.x < -90 || p.x > w + 90) petals.splice(i, 1);
          }
          if (!petals.length && !(ambient && nearTop)) return sleep();
          mesh.count = petals.length;
          petals.forEach((p, i) => {
            const fade = p.rest > 200 ? Math.max(0, 1 - (p.rest - 200) / 60) : 1;
            const size = (1 + p.z / 700) * p.s * fade;
            mesh.setMatrixAt(
              i,
              M.compose(
                P.set(p.x, h - p.y, p.z),
                Q.setFromEuler(E.set(p.rx, p.ry, p.rz)),
                S.set(size, size, size),
              ),
            );
          });
          mesh.instanceMatrix.needsUpdate = true;
          renderer.render(scene, camera);
        };
        const wake = () => {
          if (awake) return;
          awake = true;
          canvas.hidden = false;
          gsap.ticker.add(tick);
        };
        const sleep = () => {
          awake = false;
          canvas.hidden = true;
          gsap.ticker.remove(tick);
        };
        const burst = () => {
          const n = phone ? 50 : 130;
          for (let i = 0; i < n; i++) {
            const a = Math.random() * Math.PI * 2;
            const v = rnd(3, 16);
            add(w / 2, h * 0.42, Math.cos(a) * v, Math.sin(a) * v - 3);
          }
          wake();
        };
        const onScroll = () => {
          nearTop = window.scrollY < h * 0.6;
          if (ambient && nearTop) wake();
        };
        const release = joinAir();
        window.addEventListener("invite:burst", burst);
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", resize);
        if (pending) burst();
        else if (ambient) wake();
        else canvas.hidden = true;
        dispose = () => {
          sleep();
          release();
          window.removeEventListener("invite:burst", burst);
          window.removeEventListener("scroll", onScroll);
          window.removeEventListener("resize", resize);
          geo.dispose();
          mat.dispose();
          renderer.dispose();
        };
      });
    };
    window.addEventListener("invite:enter", start);
    window.addEventListener("invite:open", start);

    return () => {
      cancelled = true;
      window.removeEventListener("invite:enter", start);
      window.removeEventListener("invite:open", start);
      window.removeEventListener("invite:burst", queueBurst);
      dispose();
    };
  }, []);

  return <canvas ref={ref} className="petals" aria-hidden="true" />;
}
