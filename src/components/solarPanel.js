import * as THREE from "three";

export const PANEL_REFERENCE = "/images/panel/slr-reference.webp";
export const PANEL_FRONT = "/images/panel/slr-front.webp";
export const PANEL_SPEC = Object.freeze({ columns: 6, rows: 22, cells: 132, width: 1134, height: 2382, depth: 30 });

// The face is the perspective-rectified photograph, not a generated grid.
// Dimensions are taken from the existing product specification.
export function createSolarPanel(height = 3.58, onLoad = () => {}) {
  const width = height * PANEL_SPEC.width / PANEL_SPEC.height;
  const depth = height * PANEL_SPEC.depth / PANEL_SPEC.height;
  const group = new THREE.Group();
  group.userData = { ...PANEL_SPEC, source: PANEL_REFERENCE };
  const texture = new THREE.TextureLoader().load(PANEL_FRONT, onLoad);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  const edge = new THREE.MeshStandardMaterial({ color: 0xb5b5b5, metalness: 0.48, roughness: 0.36 });
  // Rear appearance is not supplied: neutral unbranded surface only.
  const back = new THREE.MeshStandardMaterial({ color: 0x202020, roughness: 0.65 });
  const front = new THREE.MeshBasicMaterial({ map: texture, toneMapped: false });
  const body = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), [edge,edge,edge,edge,front,back]);
  group.add(body);
  // A very thin clear glass layer allows subtle lighting without changing the photographed cells.
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(width * .967, height * .983),
    new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: .045, roughness: .12, metalness: .12, clearcoat: 1, depthWrite: false }));
  glass.position.z = depth/2 + .0005;
  group.add(glass);
  return group;
}

export function disposeScene(scene) {
  const geometries = new Set(), materials = new Set(), textures = new Set();
  scene.traverse(o => {
    if(o.geometry) geometries.add(o.geometry);
    if(o.material) for(const m of [].concat(o.material)) materials.add(m);
  });
  materials.forEach(m => { if(m.map) textures.add(m.map); m.dispose(); });
  textures.forEach(t => t.dispose());
  geometries.forEach(g => g.dispose());
}

export function rendererOptions() {
  return { alpha:true, antialias: !matchMedia("(max-width: 700px)").matches, powerPreference:"low-power" };
}
export function renderPixelRatio() {
  return Math.min(devicePixelRatio || 1, matchMedia("(max-width: 700px)").matches ? 1.25 : 1.75);
}
