import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { createSolarPanel, disposeScene, PANEL_REFERENCE, rendererOptions, renderPixelRatio } from "./solarPanel.js";

/** Shared reference-based product viewer, starts only near the viewport. */
export default function Product3D({ className = "" }) {
  const hostRef = useRef(null);
  const [fallback, setFallback] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const observer = new IntersectionObserver(entries => { if (entries.some(e => e.isIntersecting)) { setReady(true); observer.disconnect(); } }, {rootMargin: "200px"});
    observer.observe(host);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || fallback || !ready) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(37, 1, 0.1, 100);
    camera.position.set(0, 0, 7.9);
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer(rendererOptions());
    } catch {
      setFallback(true);
      return;
    }
    renderer.setPixelRatio(renderPixelRatio());
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0, 0);
    host.appendChild(renderer.domElement);
    const contextLost = e => { e.preventDefault(); setFallback(true); };
    renderer.domElement.addEventListener("webglcontextlost", contextLost);

    scene.add(new THREE.AmbientLight(0xffffff, 2.5));
    const light = new THREE.DirectionalLight(0xeafcff, 3.2);
    light.position.set(-3, 4, 5); scene.add(light);
    const rimLight = new THREE.PointLight(0x53ecaf, 15, 13);
    rimLight.position.set(3, -1, 3); scene.add(rimLight);

    let disposed = false;
    const module = createSolarPanel(3.58, () => { if (!disposed) renderer.render(scene, camera); });
    scene.add(module);
    module.rotation.set(-0.13, -0.36, 0.12);

    const size = () => {
      const width = host.clientWidth || 1;
      const height = host.clientHeight || 1;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      renderer.render(scene, camera);
    };
    const resize = new ResizeObserver(size);
    resize.observe(host); size();
    const aim = { x: -0.36, y: -0.13 };
    let active = false;
    let frame = null;
    let grabbing = false;
    let previous = { x: 0, y: 0 };
    const pointerDown = e => { grabbing = true; previous = {x:e.clientX,y:e.clientY}; host.setPointerCapture?.(e.pointerId); };
    const pointerMove = e => {
      if (!grabbing) return;
      aim.x += (e.clientX - previous.x) * 0.006;
      aim.y += (e.clientY - previous.y) * 0.003;
      aim.y = THREE.MathUtils.clamp(aim.y, -0.5, 0.5);
      previous = {x:e.clientX,y:e.clientY};
      if (reduce) { module.rotation.set(aim.y, aim.x, .12); renderer.render(scene, camera); }
    };
    const pointerUp = () => { grabbing = false; };
    const onKey = e => {
      if (!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home"].includes(e.key)) return;
      e.preventDefault();
      if(e.key==="Home") { aim.x=-.36; aim.y=-.13; }
      if(e.key==="ArrowLeft") aim.x-=.2;
      if(e.key==="ArrowRight") aim.x+=.2;
      if(e.key==="ArrowUp") aim.y=Math.max(-.5,aim.y-.1);
      if(e.key==="ArrowDown") aim.y=Math.min(.5,aim.y+.1);
      if(reduce) {module.rotation.set(aim.y,aim.x,.12); renderer.render(scene,camera);}
    };
    host.addEventListener("keydown", onKey);
    host.addEventListener("pointerdown", pointerDown);
    host.addEventListener("pointermove", pointerMove);
    host.addEventListener("pointerup", pointerUp);
    host.addEventListener("pointercancel", pointerUp);
    host.addEventListener("lostpointercapture", pointerUp);
    const visibility = new IntersectionObserver(entries => {
      active = entries[0]?.isIntersecting ?? true;
      if (active && !frame) frame = requestAnimationFrame(render);
      if (!active && frame) { cancelAnimationFrame(frame); frame = null; }
    });
    visibility.observe(host);
    const render = (now = 0) => {
      frame = null;
      if (!active || disposed) return;
      if (!reduce || grabbing) frame = requestAnimationFrame(render);
      const seconds = now * 0.001;
      module.rotation.y += ((aim.x + (reduce ? 0 : Math.sin(seconds * 0.25) * 0.07)) - module.rotation.y) * 0.05;
      module.rotation.x += (aim.y - module.rotation.x) * 0.05;
      module.position.y = reduce ? 0 : Math.sin(seconds * 0.8) * 0.09;
      renderer.render(scene, camera);
    };
    return () => {
      disposed = true;
      cancelAnimationFrame(frame); visibility.disconnect(); resize.disconnect();
      host.removeEventListener("keydown", onKey);
      host.removeEventListener("pointerdown", pointerDown);
      host.removeEventListener("pointermove", pointerMove);
      host.removeEventListener("pointerup", pointerUp);
      host.removeEventListener("pointercancel", pointerUp);
      host.removeEventListener("lostpointercapture", pointerUp);
      disposeScene(scene);
      renderer.domElement.removeEventListener("webglcontextlost", contextLost);
      renderer.dispose();
      if (host.contains(renderer.domElement)) host.removeChild(renderer.domElement);
    };
  }, [fallback, ready]);

  return (
    <div className={`neo-3d-stage ${className}`}>
      <div className="neo-3d-halo" aria-hidden="true" />
      <div className="neo-3d-rings" aria-hidden="true" />
      {fallback ? (
        <img className="neo-3d-fallback" src={PANEL_REFERENCE} alt="SLR KiranVolt 132 half-cut cell solar module" />
      ) : (
        <div ref={hostRef} className="neo-3d-canvas" role="region" tabIndex={0} aria-label="Interactive SLR solar module. Drag or use arrow keys to rotate; Home resets." />
      )}
      {!fallback && <span className="neo-3d-hint">DRAG TO EXPLORE <span aria-hidden="true">↔</span></span>}
    </div>
  );
}
