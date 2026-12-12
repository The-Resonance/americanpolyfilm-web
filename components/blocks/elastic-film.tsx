"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The hero film: a translucent TPU sheet you can push. A damped wave field
 * runs on the CPU (the film's elasticity: it dents under the pointer and
 * springs back), its normals are packed into a texture, and a fragment shader
 * shades it as film: navy to electric blue, a moving sheen and a little
 * thin film iridescence where it bends. Raw WebGL, no library.
 *
 * It sleeps when off screen or in a hidden tab. With reduced motion or no
 * WebGL it renders the still poster instead.
 */

const VERT = `
attribute vec2 p;
varying vec2 uv;
void main(){ uv = p * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }
`;

const FRAG = `
precision mediump float;
varying vec2 uv;
uniform sampler2D field;
uniform sampler2D image;
uniform vec2 res;
uniform vec2 imgSize;

vec3 iri(float x){ return 0.5 + 0.5 * cos(6.2831 * (x + vec3(0.0, 0.33, 0.67))); }

void main(){
  vec4 f = texture2D(field, vec2(uv.x, 1.0 - uv.y));
  vec2 dn = (f.xy - 0.5) * 2.0;
  float h = (f.z - 0.5) * 2.0;

  // cover crop the film render into the frame
  float ra = res.x / max(res.y, 1.0);
  float ia = imgSize.x / max(imgSize.y, 1.0);
  vec2 s = ra > ia ? vec2(1.0, ia / ra) : vec2(ra / ia, 1.0);
  vec2 iuv = (vec2(uv.x, 1.0 - uv.y) - 0.5) * s + 0.5;

  // the dent refracts the render underneath, like pressing a real sheet
  vec2 off = dn * 0.045 + vec2(0.0, h * 0.02);
  vec3 col = texture2D(image, iuv + off).rgb;

  vec3 n = normalize(vec3(dn * 1.4, 1.0));
  vec3 L = normalize(vec3(-0.35, 0.65, 0.68));
  vec3 H = normalize(L + vec3(0.0, 0.0, 1.0));
  float spec = pow(clamp(dot(n, H), 0.0, 1.0), 160.0);
  float rim = pow(1.0 - clamp(n.z, 0.0, 1.0), 1.2);
  float shade = clamp(dot(n, L) * 0.5 + 0.5, 0.0, 1.0);

  vec3 film = vec3(0.388, 0.769, 0.957);
  vec3 ice  = vec3(0.863, 0.925, 0.965);
  col *= mix(1.0, 0.55 + shade * 0.7, clamp(length(dn) * 2.5, 0.0, 1.0));
  col += ice * spec * clamp(length(dn) * 6.0, 0.0, 1.0);
  vec3 cool = mix(film, iri(h * 1.6 + rim * 0.6 + 0.55), 0.3);
  col += (cool - 0.45) * rim * 0.28;
  gl_FragColor = vec4(col, 1.0);
}
`;

const GW = 176;
const GH = 99;

export function ElasticFilm({ poster, video, className }: { poster: string; video: string; className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const cv = canvas.current;
    if (!cv) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gl = cv.getContext("webgl", { antialias: false, premultipliedAlpha: false });
    if (reduce || !gl) {
      setFallback(true);
      return;
    }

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
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      setFallback(true);
      return;
    }
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const uRes = gl.getUniformLocation(prog, "res");
    const uImgSize = gl.getUniformLocation(prog, "imgSize");
    gl.uniform1i(gl.getUniformLocation(prog, "field"), 0);
    gl.uniform1i(gl.getUniformLocation(prog, "image"), 1);

    // The film render underneath: the poster first, then the fold video once it plays
    const img = gl.createTexture();
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, img);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([2, 14, 29, 255]));
    gl.uniform2f(uImgSize, 16, 9);
    const still = new Image();
    still.onload = () => {
      if (vidReady) return;
      gl.activeTexture(gl.TEXTURE1);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, still);
      gl.uniform2f(uImgSize, still.naturalWidth, still.naturalHeight);
    };
    still.src = poster;
    let vidReady = false;
    const vid = document.createElement("video");
    vid.src = video;
    vid.muted = true;
    vid.loop = true;
    vid.playsInline = true;
    vid.crossOrigin = "anonymous";
    vid.addEventListener("playing", () => {
      vidReady = true;
      gl.uniform2f(uImgSize, vid.videoWidth, vid.videoHeight);
    });
    vid.play().catch(() => {});
    gl.activeTexture(gl.TEXTURE0);

    // The membrane: height and velocity on a coarse grid
    const h = new Float32Array(GW * GH);
    const v = new Float32Array(GW * GH);
    const px = new Uint8Array(GW * GH * 4);

    let pointer: { x: number; y: number; down: boolean; seen: number } = { x: 0.5, y: 0.5, down: false, seen: 0 };
    const press = (gx: number, gy: number, depth: number, radius: number) => {
      const r2 = radius * radius;
      const x0 = Math.max(1, Math.floor(gx - radius * 2));
      const x1 = Math.min(GW - 2, Math.ceil(gx + radius * 2));
      const y0 = Math.max(1, Math.floor(gy - radius * 2));
      const y1 = Math.min(GH - 2, Math.ceil(gy + radius * 2));
      for (let y = y0; y <= y1; y++)
        for (let x = x0; x <= x1; x++) {
          const d2 = (x - gx) ** 2 + (y - gy) ** 2;
          v[y * GW + x] -= depth * Math.exp(-d2 / r2);
        }
    };

    const step = () => {
      // elastic membrane: neighbours pull, the sheet pulls back to flat, energy bleeds off
      for (let y = 1; y < GH - 1; y++)
        for (let x = 1; x < GW - 1; x++) {
          const i = y * GW + x;
          const lap = h[i - 1] + h[i + 1] + h[i - GW] + h[i + GW] - 4 * h[i];
          v[i] += lap * 0.22 - h[i] * 0.012;
          v[i] *= 0.965;
        }
      for (let i = 0; i < h.length; i++) h[i] += v[i];
      for (let y = 0; y < GH; y++)
        for (let x = 0; x < GW; x++) {
          const i = y * GW + x;
          const dx = (h[y * GW + Math.min(GW - 1, x + 1)] - h[y * GW + Math.max(0, x - 1)]) * 0.5;
          const dy = (h[Math.min(GH - 1, y + 1) * GW + x] - h[Math.max(0, y - 1) * GW + x]) * 0.5;
          const o = i * 4;
          px[o] = Math.max(0, Math.min(255, (-dx * 6 * 0.5 + 0.5) * 255));
          px[o + 1] = Math.max(0, Math.min(255, (dy * 6 * 0.5 + 0.5) * 255));
          px[o + 2] = Math.max(0, Math.min(255, (h[i] * 0.35 + 0.5) * 255));
          px[o + 3] = 255;
        }
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, GW, GH, 0, gl.RGBA, gl.UNSIGNED_BYTE, px);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.round(cv.clientWidth * dpr));
      const hh = Math.max(1, Math.round(cv.clientHeight * dpr));
      if (cv.width !== w || cv.height !== hh) {
        cv.width = w;
        cv.height = hh;
        gl.viewport(0, 0, w, hh);
      }
      gl.uniform2f(uRes, w, hh);
    };

    const toGrid = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      return { x: ((e.clientX - r.left) / r.width) * GW, y: ((e.clientY - r.top) / r.height) * GH };
    };
    let last: { x: number; y: number } | null = null;
    const onMove = (e: PointerEvent) => {
      const g = toGrid(e);
      const speed = last ? Math.min(3, Math.hypot(g.x - last.x, g.y - last.y)) : 1;
      press(g.x, g.y, 0.03 + speed * 0.04, 4.5);
      last = g;
      pointer = { ...g, down: pointer.down, seen: performance.now() };
    };
    const onDown = (e: PointerEvent) => {
      const g = toGrid(e);
      press(g.x, g.y, 0.7, 7);
      pointer = { ...g, down: true, seen: performance.now() };
    };
    const onUp = () => {
      pointer.down = false;
      last = null;
    };
    const onLeave = () => {
      last = null;
    };
    cv.addEventListener("pointermove", onMove);
    cv.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    cv.addEventListener("pointerleave", onLeave);

    let raf = 0;
    let visible = true;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible || document.hidden) {
        if (!vid.paused) vid.pause();
        return;
      }
      if (vid.paused) vid.play().catch(() => {});
      resize();
      if (pointer.down) press(pointer.x, pointer.y, 0.1, 7);
      gl.activeTexture(gl.TEXTURE0);
      step();
      if (vidReady && vid.readyState >= 2) {
        gl.activeTexture(gl.TEXTURE1);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, vid);
      }
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
    raf = requestAnimationFrame(loop);

    const io = new IntersectionObserver(([en]) => (visible = en.isIntersecting), { threshold: 0 });
    io.observe(cv);

    return () => {
      cancelAnimationFrame(raf);
      vid.pause();
      vid.removeAttribute("src");
      io.disconnect();
      cv.removeEventListener("pointermove", onMove);
      cv.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      cv.removeEventListener("pointerleave", onLeave);
    };
  }, [poster, video]);

  if (fallback) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={poster} alt="" aria-hidden className={`${className ?? ""} object-cover`} />;
  }
  return <canvas ref={canvas} aria-hidden className={`${className ?? ""} touch-pan-y`} />;
}
