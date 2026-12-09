
import { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./SolarStats.css";

gsap.registerPlugin(ScrollTrigger);

const metrics = [
  {
    number: "01",
    value: "G12R",
    unit: "",
    label: "Technology",
    desc: "Next-generation solar technology",
    icon: "◈",
  },
  {
    number: "02",
    value: "610–635",
    unit: "Wp",
    label: "Max Power",
    desc: "High-output solar modules",
    icon: "↗",
  },
  {
    number: "03",
    value: "23.5",
    unit: "%",
    prefix: "Up to",
    label: "Efficiency",
    desc: "Designed for energy performance",
    icon: "✳",
    count: 23.5,
    decimals: 1,
  },
  {
    number: "04",
    value: "30",
    unit: "Years",
    label: "Performance Warranty",
    desc: "Confidence in long-term performance",
    icon: "∞",
    count: 30,
    decimals: 0,
  },
];

export default function SolarStats() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const mount = canvasRef.current;
    if (!section || !mount) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Scroll entrance & counting animation
    const ctx = gsap.context(() => {
      if (reducedMotion) return;

      gsap.from(".slr-stat-card", {
        opacity: 0,
        y: 45,
        rotateX: 8,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".slr-stats-grid",
          start: "top 88%",
          once: true,
        },
      });

      section.querySelectorAll("[data-count]").forEach((el) => {
        const target = Number(el.dataset.count);
        const decimals = Number(el.dataset.decimals || 0);
        const state = { value: 0 };

        gsap.to(state, {
          value: target,
          duration: 2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = state.value.toFixed(decimals);
          },
        });
      });
    }, section);

    // Actual Three.js black solar module
    let renderer;
    let frameId;
    let observer;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      40,
      1,
      0.1,
      100
    );
    camera.position.set(0, 0, 7);

    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
    } catch {
      return () => ctx.revert();
    }

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, 2)
    );
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 2));

    const keyLight = new THREE.DirectionalLight(
      0xffffff,
      3.5
    );
    keyLight.position.set(-3, 5, 7);
    scene.add(keyLight);

    const accentLight = new THREE.PointLight(
      0x56e2a7,
      22,
      12
    );
    accentLight.position.set(3, -1, 4);
    scene.add(accentLight);

    const solarGroup = new THREE.Group();
    scene.add(solarGroup);

    // Black aluminum frame
    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(2.05, 3.12, 0.12),
      new THREE.MeshStandardMaterial({
        color: 0x121820,
        metalness: 0.78,
        roughness: 0.25,
      })
    );
    solarGroup.add(frame);

    // Solar glass
    const glass = new THREE.Mesh(
      new THREE.PlaneGeometry(1.91, 2.98),
      new THREE.MeshPhysicalMaterial({
        color: 0x080f17,
        metalness: 0.35,
        roughness: 0.17,
        clearcoat: 1,
        clearcoatRoughness: 0.12,
      })
    );
    glass.position.z = 0.067;
    solarGroup.add(glass);

    // 60 individual solar cells
    const cellGeometry = new THREE.PlaneGeometry(
      0.28,
      0.27
    );

    const cellMaterial = new THREE.MeshStandardMaterial({
      color: 0x172631,
      metalness: 0.55,
      roughness: 0.21,
      side: THREE.DoubleSide,
    });

    const cells = new THREE.InstancedMesh(
      cellGeometry,
      cellMaterial,
      60
    );

    const dummy = new THREE.Object3D();
    let index = 0;

    for (let row = 0; row < 10; row++) {
      for (let col = 0; col < 6; col++) {
        dummy.position.set(
          (col - 2.5) * 0.31,
          (row - 4.5) * 0.29,
          0.073
        );

        dummy.updateMatrix();
        cells.setMatrixAt(index++, dummy.matrix);
      }
    }

    cells.instanceMatrix.needsUpdate = true;
    solarGroup.add(cells);

    // Metallic border
    const edges = new THREE.LineSegments(
      new THREE.EdgesGeometry(
        new THREE.BoxGeometry(2.05, 3.12, 0.12)
      ),
      new THREE.LineBasicMaterial({
        color: 0x839a9e,
        transparent: true,
        opacity: 0.65,
      })
    );
    solarGroup.add(edges);

    // Animated orbit
    const orbit = new THREE.Mesh(
      new THREE.TorusGeometry(2.15, 0.012, 6, 110),
      new THREE.MeshBasicMaterial({
        color: 0x36bd86,
        transparent: true,
        opacity: 0.35,
      })
    );

    orbit.rotation.x = 1.1;
    scene.add(orbit);

    const pointer = { x: 0, y: 0 };

    const onMove = (event) => {
      if (reducedMotion) return;

      const rect = section.getBoundingClientRect();
      pointer.x =
        ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.y =
        ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const onLeave = () => {
      pointer.x = 0;
      pointer.y = 0;
    };

    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);

    const onResize = () => {
      const width = Math.max(mount.clientWidth, 1);
      const height = Math.max(mount.clientHeight, 1);

      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };

    observer = new ResizeObserver(onResize);
    observer.observe(mount);
    onResize();

    const animate = (time = 0) => {
      if (!reducedMotion) {
        frameId = requestAnimationFrame(animate);
      }

      const t = time * 0.001;

      solarGroup.rotation.x +=
        ((-0.12 + pointer.y * 0.1) -
          solarGroup.rotation.x) * 0.045;

      solarGroup.rotation.y +=
        ((-0.34 + pointer.x * 0.18) -
          solarGroup.rotation.y) * 0.045;

      solarGroup.rotation.z = reducedMotion
        ? 0.12
        : 0.12 + Math.sin(t * 0.7) * 0.035;

      solarGroup.position.y = reducedMotion
        ? 0
        : Math.sin(t * 1.1) * 0.09;

      orbit.rotation.z = t * 0.1;
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      ctx.revert();

      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);

      observer.disconnect();
      cancelAnimationFrame(frameId);

      scene.traverse((object) => {
        object.geometry?.dispose();

        if (object.material) {
          const materials = Array.isArray(object.material)
            ? object.material
            : [object.material];

          materials.forEach((material) => material.dispose());
        }
      });

      renderer.dispose();

      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <section className="slr-stats" ref={sectionRef}>
      <div className="slr-stats-shell">
        <div className="slr-stats-header">
          <div className="slr-stats-header-copy">
            <span className="slr-stats-eyebrow">
              <span className="slr-stats-pulse" />
              THE POWER OF INNOVATION
            </span>

            <h2>
              Technology that <em>performs.</em>
            </h2>

            <p>
              Advanced engineering. Reliable performance.
              Built for the future.
            </p>
          </div>

          <div
            className="slr-stats-3d"
            ref={canvasRef}
            aria-hidden="true"
          />
        </div>

        <div className="slr-stats-grid">
          {metrics.map((item) => (
            <article
              className="slr-stat-card"
              key={item.number}
            >
              <div className="slr-stat-card-top">
                <span className="slr-stat-icon">
                  {item.icon}
                </span>
                <span className="slr-stat-index">
                  {item.number} / 04
                </span>
              </div>

              <div className="slr-stat-value">
                {item.prefix && (
                  <span className="slr-stat-prefix">
                    {item.prefix}
                  </span>
                )}

                <span
                  {...(item.count != null
                    ? {
                        "data-count": item.count,
                        "data-decimals": item.decimals,
                      }
                    : {})}
                >
                  {item.value}
                </span>

                {item.unit && (
                  <span className="slr-stat-unit">
                    {item.unit}
                  </span>
                )}
              </div>

              <h3>{item.label}</h3>
              <p>{item.desc}</p>

              <div className="slr-stat-bottom-line" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
