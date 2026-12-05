import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

/** Independently rendered interactive product model. Hero and SolarStats are untouched. */
export default function Product3D({ className = "" }) {
  const hostRef = useRef(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(37, 1, 0.1, 100);
    camera.position.set(0, 0, 7.9);
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
    } catch {
      setFallback(true);
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0, 0);
    host.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 2.5));
    const light = new THREE.DirectionalLight(0xeafcff, 3.2);
    light.position.set(-3, 4, 5); scene.add(light);
    const rimLight = new THREE.PointLight(0x53ecaf, 15, 13);
    rimLight.position.set(3, -1, 3); scene.add(rimLight);

    const module = new THREE.Group();
    scene.add(module);
    module.add(new THREE.Mesh(
      new THREE.BoxGeometry(2.25, 3.58, 0.11),
      new THREE.MeshStandardMaterial({ color: 0x151d23, metalness: 0.85, roughness: 0.3 })
    ));
    const front = new THREE.Mesh(
      new THREE.PlaneGeometry(2.15, 3.48),
      new THREE.MeshPhysicalMaterial({ color: 0x071019, metalness: 0.36, roughness: 0.21, clearcoat: 0.8, clearcoatRoughness: 0.09 })
    );
    front.position.z = 0.058;
    module.add(front);
    const instances = new THREE.InstancedMesh(
      new THREE.PlaneGeometry(0.328, 0.145),
      new THREE.MeshStandardMaterial({ color: 0x1a2b35, metalness: 0.63, roughness: 0.2 }),
      132
    );
    const cell = new THREE.Object3D();
    let index = 0;
    for (let row = 0; row < 22; row++) {
      for (let col = 0; col < 6; col++) {
        cell.position.set((col - 2.5) * 0.35, (row - 10.5) * 0.154, 0.068);
        cell.updateMatrix();
        instances.setMatrixAt(index++, cell.matrix);
      }
    }
    instances.instanceMatrix.needsUpdate = true;
    module.add(instances);
    const border = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(2.25, 3.58, 0.11)),
      new THREE.LineBasicMaterial({ color: 0xa1b4b4, transparent: true, opacity: 0.65 })
    );
    module.add(border);
    module.rotation.set(-0.13, -0.36, 0.12);

    const size = () => {
      const width = host.clientWidth || 1;
      const height = host.clientHeight || 1;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    const resize = new ResizeObserver(size);
    resize.observe(host); size();
    const aim = { x: -0.36, y: -0.13 };
    let active = true;
    let frame = null;
    let grabbing = false;
    let previous = { x: 0, y: 0 };
    const pointerDown = e => { grabbing = true; previous = {x:e.clientX,y:e.clientY}; host.setPointerCapture?.(e.pointerId); };
    const pointerMove = e => {
      if (!grabbing || reduce) return;
      aim.x += (e.clientX - previous.x) * 0.006;
      aim.y += (e.clientY - previous.y) * 0.003;
      aim.y = THREE.MathUtils.clamp(aim.y, -0.5, 0.5);
      previous = {x:e.clientX,y:e.clientY};
    };
    const pointerUp = () => { grabbing = false; };
    host.addEventListener("pointerdown", pointerDown);
    host.addEventListener("pointermove", pointerMove);
    host.addEventListener("pointerup", pointerUp);
    host.addEventListener("pointercancel", pointerUp);
    host.addEventListener("lostpointercapture", pointerUp);
    const visibility = new IntersectionObserver(entries => { active = entries[0]?.isIntersecting ?? true; });
    visibility.observe(host);
    const render = (now = 0) => {
      frame = requestAnimationFrame(render);
      if (!active) return;
      const seconds = now * 0.001;
      module.rotation.y += ((aim.x + (reduce ? 0 : Math.sin(seconds * 0.25) * 0.07)) - module.rotation.y) * 0.05;
      module.rotation.x += (aim.y - module.rotation.x) * 0.05;
      module.position.y = reduce ? 0 : Math.sin(seconds * 0.8) * 0.09;
      renderer.render(scene, camera);
    };
    frame = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(frame); visibility.disconnect(); resize.disconnect();
      host.removeEventListener("pointerdown", pointerDown);
      host.removeEventListener("pointermove", pointerMove);
      host.removeEventListener("pointerup", pointerUp);
      host.removeEventListener("pointercancel", pointerUp);
      host.removeEventListener("lostpointercapture", pointerUp);
      scene.traverse(o => {
        o.geometry?.dispose();
        if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => m.dispose());
      });
      renderer.dispose();
      if (host.contains(renderer.domElement)) host.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div className={`neo-3d-stage ${className}`}>
      <div className="neo-3d-halo" aria-hidden="true" />
      <div className="neo-3d-rings" aria-hidden="true" />
      {fallback ? (
        <img className="neo-3d-fallback" src="/images/solar-panel-3d.webp" alt="Black solar module" />
      ) : (
        <div ref={hostRef} className="neo-3d-canvas" role="img" aria-label="Interactive 3D black bifacial solar module; drag to rotate" />
      )}
      <span className="neo-3d-hint">DRAG TO EXPLORE <span aria-hidden="true">↔</span></span>
    </div>
  );
}
