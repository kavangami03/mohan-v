"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/gsap";
import { sprite, joinAir, whileVisible, air } from "@/lib/wind";

/** Shared with the hero's scroll timeline, so the reflection grows with the palace */
export const lake = { scale: 1 };

const FRAG = /* glsl */ `
precision mediump float;
uniform sampler2D tex;
uniform float time, aspect, texAspect, width, gust;
varying vec2 uv;

float hash(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
float waves(vec2 p){ return noise(p + vec2(time*.5, time*.22))*.5 + noise(p*2.3 - vec2(time*.62, -time*.3))*.3 + noise(p*5.1 + vec2(time*.4, time*.8))*.2; }

void main(){
  float d = 1.0 - uv.y;                       // 0 at the far shore, 1 near the viewer
  vec2 p = vec2((uv.x - .5) * aspect, 0.0);
  float persp = 1.0 / (0.10 + d);             // ripples shrink towards the shore
  vec2 q = vec2(p.x * persp * 2.6, persp * 7.0);
  float h = waves(q);
  float hx = waves(q + vec2(.09, 0.0)) - h;
  float hy = waves(q + vec2(0.0, .12)) - h;
  float amp = mix(.012, .10, d) * (1.0 + abs(gust) * .35);

  // mirrored palace, broken up by the slope of the waves
  vec2 r;
  r.x = (p.x + hx * amp * 2.2) / width + .5;
  r.y = (d * 1.55 + hy * amp * 1.5) * texAspect / width / aspect * 1.0;
  r.y = d * .62 / (width * .52) + hy * amp * 1.6 + .075;
  vec4 c = vec4(0.0);
  if (r.x > 0.0 && r.x < 1.0 && r.y < 1.0) c = texture2D(tex, vec2(r.x, r.y));

  vec3 sky = mix(vec3(.99, .80, .55), vec3(.93, .55, .33), smoothstep(0.0, .9, d));
  vec3 deep = mix(vec3(.10, .47, .50), vec3(.01, .20, .25), smoothstep(0.0, 1.0, d));
  float fres = mix(.62, .16, pow(d, .6));     // glancing far away, see-through near
  vec3 col = mix(deep, mix(sky, c.rgb * vec3(.92, .84, .80), c.a * .86), fres);
  col += (h - .5) * .30 * vec3(.70, .95, 1.0);
  col += clamp(hy * 1.6, -.12, .25) * vec3(1.0, .82, .6);

  // the sun's glitter path
  float path = exp(-pow(p.x / (.10 + d * .34), 2.0));
  float spark = smoothstep(.60, .90, waves(q * 1.7 + 7.0) + hx * 2.2);
  col += spark * path * vec3(1.0, .86, .52) * 1.25;
  col += smoothstep(.75, .95, h) * .16;
  gl_FragColor = vec4(col, 1.0);
}`;
const VERT = `attribute vec2 p; varying vec2 uv; void main(){ uv = p * .5 + .5; gl_Position = vec4(p, 0.0, 1.0); }`;

/** The lake: a small fragment shader with waves, a broken reflection and sun glitter */
export function Lake() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl", {
      alpha: false,
      antialias: false,
      powerPreference: "low-power",
    });
    if (!canvas || !gl) return;
    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return; // the CSS gradient lake stays
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(prog, n);
    const U = {
      time: u("time"),
      aspect: u("aspect"),
      texAspect: u("texAspect"),
      width: u("width"),
      gust: u("gust"),
    };

    let cssW = 0;
    let cssH = 0;
    const resize = () => {
      cssW = canvas.clientWidth;
      cssH = canvas.clientHeight;
      const res = window.innerWidth < 768 ? 0.7 : 0.6; // soft water does not need retina pixels
      canvas.width = Math.max(2, Math.round(cssW * res));
      canvas.height = Math.max(2, Math.round(cssH * res));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    let alive = true;
    let stop = () => {};
    const still = prefersReducedMotion();

    void sprite(window.innerWidth < 768 ? "hero-palace-sm" : "hero-palace").then((img) => {
      if (!alive) return;
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 1);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      resize();
      let palaceW = 1;
      const measure = () => {
        const p = document.querySelector<HTMLElement>(".hero-palace");
        palaceW = p ? p.offsetWidth : cssW;
      };
      measure();
      const render = (time: number) => {
        gl.uniform1f(U.time, time);
        gl.uniform1f(U.aspect, cssW / cssH);
        gl.uniform1f(U.texAspect, img.naturalHeight / img.naturalWidth);
        gl.uniform1f(U.width, (palaceW * lake.scale) / cssH);
        gl.uniform1f(U.gust, air.gust);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      };
      render(1);
      const onResize = () => {
        resize();
        measure();
        render(1);
      };
      window.addEventListener("resize", onResize);
      let off = () => {};
      let release = () => {};
      if (!still) {
        release = joinAir();
        let tick = 0;
        off = whileVisible(canvas, (time) => {
          if (document.documentElement.dataset.gate === "closed") return;
          // phones: water at 30 fps is still fluid and halves the cost
          if (tick++ & 1) return; // slow ripples look the same at 30 fps, at half the cost
          render(time);
        });
      }
      stop = () => {
        off();
        release();
        window.removeEventListener("resize", onResize);
      };
    });
    return () => {
      alive = false;
      stop();
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);
  return <canvas ref={ref} className="hero-water-gl" aria-hidden="true" />;
}
