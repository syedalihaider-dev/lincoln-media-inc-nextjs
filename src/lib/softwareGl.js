"use client";
/**
 * true when this browser's WebGL runs in software — no usable GPU: SwiftShader / llvmpipe (blocklisted
 * drivers, virtual machines, remote desktops, headless test labs such as PageSpeed's). There every
 * WebGL frame is drawn on the CPU and stalls the main thread for tens of milliseconds, so scenes there
 * are paced (Common/SceneKit SoftwarePacer). The same test as the intro engine's (public/app.js).
 * Measured once per page with a throwaway context, which is released straight away.
 */
let cached;
export function isSoftwareGL() {
  if (cached !== undefined) return cached;
  if (typeof document === "undefined") return false;
  try {
    const c = document.createElement("canvas");
    const gl = c.getContext("webgl2") || c.getContext("webgl");
    if (!gl) return (cached = false); // no WebGL: the scenes' own error boundary takes over
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = String(ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER));
    cached = /swiftshader|llvmpipe|softpipe|software|basic render/i.test(renderer);
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  } catch {
    cached = false;
  }
  return cached;
}
