"use client";

import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

/**
 * Hero light field.
 *
 * A single full-screen fragment shader draws slow ribbons of teal and blue
 * light. It is written against raw WebGL so the whole effect costs a few
 * kilobytes instead of a 3D library, and it is careful with the GPU:
 *  - device pixel ratio is capped,
 *  - rendering pauses when the hero is off screen or the tab is hidden,
 *  - reduced-motion visitors get one still frame,
 *  - if WebGL is unavailable the CSS gradient underneath remains.
 */

const VERT = `
attribute vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uPointer;

const vec3 INK = vec3(0.035, 0.043, 0.063);
const vec3 TEAL = vec3(0.055, 0.455, 0.565);
const vec3 BLUE = vec3(0.118, 0.369, 1.0);
const vec3 AQUA = vec3(0.36, 0.80, 0.88);

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float aspect = uRes.x / uRes.y;
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);
  float t = uTime * 0.14;

  vec3 col = INK;

  // Ambient depth: two wide pools of colour.
  col += TEAL * 0.34 * exp(-2.6 * length(p - vec2(0.30 * aspect, -0.18)));
  col += BLUE * 0.26 * exp(-3.0 * length(p - vec2(0.42 * aspect, 0.34)));
  col += TEAL * 0.10 * exp(-4.0 * length(p - vec2(-0.45 * aspect, -0.42)));

  // Keep the copy side calm, let the light gather to the right.
  float focus = mix(0.22, 1.0, smoothstep(-0.50 * aspect, 0.22 * aspect, p.x));
  focus = mix(focus, 0.8, step(aspect, 0.9) * 0.6);

  for (int i = 0; i < 7; i++) {
    float fi = float(i);
    float ph = fi * 1.618;
    float sx = p.x * (1.05 + 0.07 * fi) + uPointer.x * 0.05;
    float center = -0.20 + 0.28 * p.x
      + 0.17 * sin(sx * 1.7 + t * (0.9 + 0.07 * fi) + ph)
      + 0.06 * sin(sx * 3.9 - t * 1.3 + ph * 2.3)
      + (fi - 3.0) * 0.05 + uPointer.y * 0.025;
    float d = p.y - center;

    // The ribbon twists: its visible width swells and pinches along its length.
    float tw = 0.5 + 0.5 * sin(sx * 1.25 + t * 0.7 + ph * 1.4);
    float w = mix(0.004, 0.085, tw * tw);
    float body = smoothstep(w, 0.0, abs(d));
    float side = clamp(d / w * 0.5 + 0.5, 0.0, 1.0);

    vec3 c = mix(TEAL, BLUE, 0.5 + 0.5 * sin(ph + sx * 0.9 + t));
    c = mix(c, AQUA, side * 0.4);

    float core = exp(-abs(d) * 520.0);
    col += c * body * (0.07 + 0.2 * side) * focus;
    col += mix(AQUA, vec3(0.78, 0.86, 1.0), tw) * core * 0.5 * focus * (0.3 + 0.7 * (1.0 - tw));
  }

  // Vignette and a trace of static grain to avoid banding.
  vec2 q = p * vec2(0.55, 1.0);
  col *= 1.0 - 0.42 * dot(q, q);
  col += (hash(gl_FragCoord.xy) - 0.5) * 0.014;

  gl_FragColor = vec4(max(col, 0.0), 1.0);
}`;

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function LightField({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      antialias: false,
      alpha: false,
      depth: false,
      stencil: false,
      powerPreference: "low-power",
      preserveDrawingBuffer: false,
    });
    if (!gl) return;

    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    const program = gl.createProgram();
    if (!vs || !fs || !program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(program, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, "uRes");
    const uTime = gl.getUniformLocation(program, "uTime");
    const uPointer = gl.getUniformLocation(program, "uPointer");

    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let raf = 0;
    let visible = true;
    let elapsed = 18;
    let last = performance.now();
    let disposed = false;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const height = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
    };

    const draw = () => {
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uPointer, pointer.x, pointer.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const frame = (now: number) => {
      if (disposed) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      elapsed += dt;
      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;
      draw();
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      if (disposed) return;
      if (reduceQuery.matches) {
        draw();
        return;
      }
      if (!visible || document.hidden) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    const resizeObserver = new ResizeObserver(() => {
      resize();
      draw();
    });
    resizeObserver.observe(canvas);

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    intersection.observe(canvas);

    const onVisibility = () => start();
    const onContextLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(raf);
      canvas.dataset.ready = "false";
    };

    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pointermove", onPointer, { passive: true });
    reduceQuery.addEventListener("change", start);
    canvas.addEventListener("webglcontextlost", onContextLost);

    resize();
    draw();
    canvas.dataset.ready = "true";
    start();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      intersection.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onPointer);
      reduceQuery.removeEventListener("change", start);
      canvas.removeEventListener("webglcontextlost", onContextLost);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={cn(
        "absolute inset-0 size-full opacity-0 transition-opacity duration-[1400ms] ease-out data-[ready=true]:opacity-[0.16]",
        className,
      )}
    />
  );
}
