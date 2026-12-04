"use client";

import { useEffect, useRef } from "react";

const VERT = `
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`;

// Twisting glass ribbons. Width oscillates through zero, which reads as the band turning in 3D.
const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform float uHover;
uniform float uLight;
uniform float uIntensity;
uniform float uOffset;

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float aspect = uRes.x / uRes.y;
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
  p.y -= uOffset;

  vec3 deep = mix(vec3(0.02, 0.12, 0.65), vec3(0.10, 0.36, 1.00), uLight);
  vec3 mid  = mix(vec3(0.10, 0.45, 1.00), vec3(0.18, 0.52, 1.00), uLight);
  vec3 cyan = mix(vec3(0.35, 0.85, 1.00), vec3(0.30, 0.70, 1.00), uLight);
  vec3 rimC = mix(vec3(0.85, 0.95, 1.00), vec3(0.20, 0.50, 1.00), uLight);

  vec3 col = vec3(0.0);
  float alpha = 0.0;

  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    float t = uTime * (0.10 + 0.035 * fi);
    float y = 0.17 * sin(p.x * (1.05 + 0.28 * fi) + t * 2.0 + fi * 1.9)
            + 0.07 * sin(p.x * (2.4 - 0.25 * fi) - t * 1.4 + fi * 0.7);
    y += (fi - 1.5) * 0.085;
    // Ribbons lean toward the cursor.
    float pull = exp(-pow((p.x - uMouse.x) * 1.6, 2.0));
    y += (uMouse.y - y) * 0.35 * pull * uHover;

    float w = 0.012 + 0.085 * abs(sin(p.x * (0.8 + 0.15 * fi) + t * 1.3 + fi * 2.3));
    float s = (p.y - y) / w;
    float d = abs(p.y - y);

    float body = smoothstep(1.0, 0.55, abs(s));
    float shade = 0.35 + 0.65 * smoothstep(-1.0, 1.0, s);
    float rim = exp(-pow((d - w) / 0.0045, 2.0)) + 0.6 * exp(-pow(s * 3.0, 2.0)) * (1.0 - smoothstep(0.0, 0.04, w));
    float glow = exp(-d * 7.0) * 0.35;

    vec3 c = mix(deep, mix(mid, cyan, shade), shade);
    float k = (0.55 + 0.45 * fi / 3.0);
    col += (c * body * 0.8 + c * glow + rimC * rim * 0.55) * k;
    alpha += (body * 0.75 + glow * 0.8 + rim * 0.5) * k;
  }

  // Soft light where the cursor is.
  float cursor = exp(-length(p - uMouse) * 3.2) * 0.35 * uHover;
  col += mid * cursor;
  alpha += cursor;

  // Fade out toward the canvas edges so it blends into the page.
  float fade = smoothstep(0.0, 0.18, uv.x) * smoothstep(1.0, 0.82, uv.x)
             * smoothstep(0.0, 0.22, uv.y) * smoothstep(1.0, 0.7, uv.y);
  alpha = clamp(alpha * fade * uIntensity, 0.0, 1.0);
  col = min(col * fade * uIntensity, vec3(1.0));

  gl_FragColor = vec4(col, alpha);
}
`;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    console.error(gl.getShaderInfoLog(s));
    gl.deleteShader(s);
    return null;
  }
  return s;
}

export function RibbonCanvas({
  className = "",
  intensity = 1,
  offset = 0,
}: {
  className?: string;
  intensity?: number;
  offset?: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false });
    if (!gl) return;

    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;
    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "a");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    const u = (n: string) => gl.getUniformLocation(prog, n);
    const uRes = u("uRes"), uTime = u("uTime"), uMouse = u("uMouse"), uHover = u("uHover");
    const uLight = u("uLight"), uIntensity = u("uIntensity"), uOffset = u("uOffset");
    gl.uniform1f(uIntensity, intensity);
    gl.uniform1f(uOffset, offset);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    let light = root.dataset.theme === "light" ? 1 : 0;
    const themeObserver = new MutationObserver(() => {
      light = root.dataset.theme === "light" ? 1 : 0;
      if (!running) draw(performance.now());
    });
    themeObserver.observe(root, { attributes: true, attributeFilter: ["data-theme"] });

    // Rendering at reduced resolution is fine for soft glowing shapes and saves a lot of GPU time.
    const scale = Math.min(window.devicePixelRatio || 1, 1.5) * 0.6;
    const resize = () => {
      const { width, height } = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.round(width * scale));
      canvas.height = Math.max(1, Math.round(height * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const target = { x: 0.25, y: -0.05, hover: 0 };
    const cur = { x: 0.25, y: -0.05, hover: 0 };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const aspect = r.width / r.height;
      target.x = ((e.clientX - r.left) / r.width - 0.5) * aspect;
      target.y = 0.5 - (e.clientY - r.top) / r.height - offset;
      target.hover = e.clientY > r.top - 200 && e.clientY < r.bottom + 200 ? 1 : 0;
    };
    if (!reduce) window.addEventListener("pointermove", onMove, { passive: true });

    let raf = 0;
    let running = false;
    const start = performance.now();
    const draw = (now: number) => {
      const k = 0.06;
      cur.x += (target.x - cur.x) * k;
      cur.y += (target.y - cur.y) * k;
      cur.hover += (target.hover - cur.hover) * 0.04;
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(uTime, reduce ? 12 : (now - start) / 1000);
      gl.uniform2f(uMouse, cur.x, cur.y);
      gl.uniform1f(uHover, cur.hover);
      gl.uniform1f(uLight, light);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = (now: number) => {
      draw(now);
      raf = requestAnimationFrame(loop);
    };
    const play = () => {
      if (running || reduce) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };
    const pause = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    draw(performance.now());
    let visible = false;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !document.hidden) play();
      else pause();
    });
    io.observe(canvas);
    const onVis = () => (document.hidden || !visible ? pause() : play());
    document.addEventListener("visibilitychange", onVis);

    return () => {
      pause();
      io.disconnect();
      ro.disconnect();
      themeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onMove);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(buf);
    };
  }, [intensity, offset]);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none block h-full w-full ${className}`} />;
}
