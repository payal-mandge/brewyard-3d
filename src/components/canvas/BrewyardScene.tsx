"use client";

import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Float,
  Lightformer,
  useGLTF,
} from "@react-three/drei";
import * as THREE from "three";

const MODEL_PATH = "/models/coffee-cup.glb?v=6";

useGLTF.preload(MODEL_PATH);

function createLatteArtTexture(): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  const cx = size / 2;
  const cy = size / 2;
  const radius = size * 0.48;

  const cremaGrad = ctx.createRadialGradient(
    cx,
    cy,
    radius * 0.08,
    cx,
    cy,
    radius
  );
  cremaGrad.addColorStop(0, "#B87948");
  cremaGrad.addColorStop(0.65, "#8E542B");
  cremaGrad.addColorStop(1, "#5C3318");

  ctx.fillStyle = cremaGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#F4D5A6";
  ctx.lineWidth = 18;
  ctx.beginPath();
  ctx.arc(cx, cy, radius * 0.86, 0.25, Math.PI * 2 - 0.25);
  ctx.stroke();

  // Keep rosette centered on (cx, cy) so it stays balanced through every scroll rotation
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(0.84, 0.84);

  ctx.strokeStyle = "#F6DDB5";
  ctx.lineWidth = 15;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(0, radius * 0.42);
  ctx.quadraticCurveTo(0, 0, 0, -radius * 0.42);
  ctx.stroke();

  const leafPairs = 7;
  for (let i = 0; i < leafPairs; i++) {
    const t = i / (leafPairs - 1);
    const yPos = radius * (0.34 - t * 0.68);
    const spreadX = radius * (0.52 * (1 - t * 0.56));
    const liftY = radius * 0.13;

    ctx.fillStyle = "#F6DDB5";
    ctx.beginPath();
    ctx.moveTo(0, yPos);
    ctx.quadraticCurveTo(
      -spreadX * 0.65,
      yPos - liftY * 1.35,
      -spreadX,
      yPos - liftY * 0.45
    );
    ctx.quadraticCurveTo(
      -spreadX * 0.55,
      yPos + liftY * 0.35,
      0,
      yPos - 10
    );
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(0, yPos);
    ctx.quadraticCurveTo(
      spreadX * 0.65,
      yPos - liftY * 1.35,
      spreadX,
      yPos - liftY * 0.45
    );
    ctx.quadraticCurveTo(
      spreadX * 0.55,
      yPos + liftY * 0.35,
      0,
      yPos - 10
    );
    ctx.fill();
  }

  ctx.fillStyle = "#F7E2C0";
  ctx.beginPath();
  ctx.arc(-12, -radius * 0.46, 18, 0, Math.PI * 2);
  ctx.arc(12, -radius * 0.46, 18, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.center.set(0.5, 0.5);
  texture.offset.set(0, 0);
  texture.rotation = -Math.PI * 0.24;
  texture.needsUpdate = true;
  return texture;
}

function createRibBumpTexture(): THREE.CanvasTexture {
  const width = 256;
  const height = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;

  const imageData = ctx.createImageData(width, height);
  const data = imageData.data;
  const ribCount = 36;

  for (let y = 0; y < height; y++) {
    const v = y / height;
    const wave = 0.5 + 0.5 * Math.cos(v * Math.PI * 2 * ribCount);
    const ridge = Math.pow(wave, 0.65);
    const val = Math.round(ridge * 255);

    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4;
      data[idx] = val;
      data[idx + 1] = val;
      data[idx + 2] = val;
      data[idx + 3] = 255;
    }
  }

  ctx.putImageData(imageData, 0, 0);

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 2);
  texture.needsUpdate = true;
  return texture;
}

function GlbCoffeeModel({
  fadeRef,
}: {
  fadeRef: React.MutableRefObject<number>;
}) {
  const { scene } = useGLTF(MODEL_PATH);

  const {
    clonedScene,
    normalizedScale,
    centerOffset,
    latteTexture,
    ribBumpTexture,
    coffeeCeramic,
    latteMaterial,
  } = useMemo(() => {
    const clone = scene.clone(true);
    const tex = createLatteArtTexture();
    // Anchor rotation/scale around center and adjust offset/repeat if the GLB's UVs are shifted
    tex.center.set(0.5, 0.5);
    tex.offset.set(-0.00, 0.002);
    tex.repeat.set(-1, -1);
    tex.needsUpdate = true;

    const bumpTex = createRibBumpTexture();

   const ceramicMat = new THREE.MeshStandardMaterial({
      color: "#84827f",
      bumpMap: bumpTex,
      bumpScale: 0.025,
      roughness: 0.34,
      metalness: 0.06,
      transparent: true,
      opacity: 1,
    });

    const coffeeMat = new THREE.MeshStandardMaterial({
      map: tex,
      roughness: 0.22,
      metalness: 0.04,
      transparent: true,
      opacity: 1,
    });

    const meshes: THREE.Mesh[] = [];
    clone.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        meshes.push(mesh);
      }
    });

    let coffeeMesh: THREE.Mesh | null = null;
    let smallestVolume = Infinity;

    for (const m of meshes) {
      const box = new THREE.Box3().setFromObject(m);
      const size = new THREE.Vector3();
      box.getSize(size);
      const volume =
        Math.max(size.x, 0.0001) *
        Math.max(size.y, 0.0001) *
        Math.max(size.z, 0.0001);
      if (volume < smallestVolume) {
        smallestVolume = volume;
        coffeeMesh = m;
      }
    }

    for (const m of meshes) {
      m.material = m === coffeeMesh ? coffeeMat : ceramicMat;
    }

    const box = new THREE.Box3().setFromObject(clone);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const scale = 1.75 / maxDim;

    return {
      clonedScene: clone,
      normalizedScale: scale,
      centerOffset: center,
      latteTexture: tex,
      ribBumpTexture: bumpTex,
      coffeeCeramic: ceramicMat,
      latteMaterial: coffeeMat,
    };
  }, [scene]);

  useEffect(() => {
    return () => {
      latteTexture.dispose();
      ribBumpTexture.dispose();
      coffeeCeramic.dispose();
      latteMaterial.dispose();
    };
  }, [latteTexture, ribBumpTexture, coffeeCeramic, latteMaterial]);

  useFrame(() => {
    const v = fadeRef.current;
    coffeeCeramic.opacity = v;
    latteMaterial.opacity = v;
    const isHidden = v < 0.01;
    coffeeCeramic.visible = !isHidden;
    latteMaterial.visible = !isHidden;
  });

  return (
    <primitive
      object={clonedScene}
      scale={normalizedScale}
      position={[
        -centerOffset.x * normalizedScale,
        -centerOffset.y * normalizedScale,
        -centerOffset.z * normalizedScale,
      ]}
    />
  );
}

const WAYPOINTS = [
  { pos: [0.85, -0.08, 0], rot: [0.34, -0.45, 0], scale: 1.05 }, // 0.00: Hero
  { pos: [-1.75, -0.05, 0.15], rot: [0.22, 1.35, 0], scale: 1.02 }, // 0.35: About (Further left)
  { pos: [0.0, 1.15, -1.2], rot: [0.42, 3.1, 0], scale: 0.36 }, // 0.68: Menu
  { pos: [1.65, -0.1, 0.12], rot: [0.55 , 5.4, 0], scale: 1.02 }, // 1.00: Visit (Right)
];

function sampleWaypoints(progress: number) {
  const stops = [0, 0.35, 0.68, 1];
  const clamped = THREE.MathUtils.clamp(progress, 0, 1);

  let idx = 0;
  while (idx < stops.length - 2 && clamped > stops[idx + 1]) {
    idx++;
  }

  const segStart = stops[idx];
  const segEnd = stops[idx + 1];
  const rawT = (clamped - segStart) / (segEnd - segStart || 1);
  const t = rawT * rawT * (3 - 2 * rawT);

  const a = WAYPOINTS[idx];
  const b = WAYPOINTS[idx + 1];

  return {
    x: THREE.MathUtils.lerp(a.pos[0], b.pos[0], t),
    y: THREE.MathUtils.lerp(a.pos[1], b.pos[1], t),
    z: THREE.MathUtils.lerp(a.pos[2], b.pos[2], t),
    rx: THREE.MathUtils.lerp(a.rot[0], b.rot[0], t),
    ry: THREE.MathUtils.lerp(a.rot[1], b.rot[1], t),
    scale: THREE.MathUtils.lerp(a.scale, b.scale, t),
  };
}

function createCoffeeBeanGeometry(): THREE.BufferGeometry {
  const geom = new THREE.SphereGeometry(1, 32, 24);
  const pos = geom.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    // Proportions of a roasted coffee bean: elongated oval, flat underside, domed top
    x *= 0.68;
    y *= 1.05;
    z *= 0.46;

    // Flatten the underside (z < 0) and carve the signature center crease
    if (z < 0) {
      z *= 0.35;
      const centerDist = Math.abs(x);
      const verticalMask = Math.max(0, 1 - y * y * 0.85);
      const sCurve = Math.sin(y * 2.6) * 0.055;
      const groove =
        Math.exp(-Math.pow((x - sCurve) / 0.11, 2)) * 0.24 * verticalMask;
      z += groove;

      // Slight lip puff right next to the crease
      if (centerDist > 0.06 && centerDist < 0.28) {
        z -= 0.03 * verticalMask;
      }
    }

    pos.setXYZ(i, x, y, z);
  }

  geom.computeVertexNormals();
  return geom;
}

interface BeanConfig {
  orbitRadius: number;
  orbitSpeed: number;
  phase: number;
  yBase: number;
  yAmp: number;
  zOffset: number;
  scale: number;
  rotSpeed: [number, number, number];
  shade: string;
}

const BEAN_CONFIGS: BeanConfig[] = [
  { orbitRadius: 1.35, orbitSpeed: 0.42, phase: 0.2, yBase: 0.72, yAmp: 0.14, zOffset: 0.35, scale: 0.145, rotSpeed: [1.1, 1.5, 0.8], shade: "#7A4929" },
  { orbitRadius: 1.55, orbitSpeed: -0.34, phase: 1.1, yBase: -0.52, yAmp: 0.16, zOffset: 0.48, scale: 0.135, rotSpeed: [-1.3, 0.9, 1.2], shade: "#663B1F" },
  { orbitRadius: 1.75, orbitSpeed: 0.28, phase: 2.0, yBase: 0.22, yAmp: 0.18, zOffset: -0.45, scale: 0.125, rotSpeed: [0.8, -1.4, 1.0], shade: "#8F5733" },
  { orbitRadius: 1.25, orbitSpeed: -0.48, phase: 2.9, yBase: -0.75, yAmp: 0.12, zOffset: 0.25, scale: 0.115, rotSpeed: [1.4, 1.1, -0.9], shade: "#734426" },
  { orbitRadius: 1.9, orbitSpeed: 0.24, phase: 3.7, yBase: 0.88, yAmp: 0.15, zOffset: -0.35, scale: 0.13, rotSpeed: [-0.9, 1.3, 1.1], shade: "#875230" },
  { orbitRadius: 1.48, orbitSpeed: 0.38, phase: 4.5, yBase: -0.15, yAmp: 0.17, zOffset: 0.55, scale: 0.12, rotSpeed: [1.2, -1.0, 1.4], shade: "#6E4023" },
  { orbitRadius: 2.05, orbitSpeed: -0.22, phase: 5.2, yBase: 0.45, yAmp: 0.2, zOffset: -0.6, scale: 0.14, rotSpeed: [0.7, 1.2, -1.1], shade: "#7E4C2C" },
  { orbitRadius: 1.3, orbitSpeed: 0.46, phase: 5.9, yBase: -0.88, yAmp: 0.11, zOffset: -0.2, scale: 0.11, rotSpeed: [-1.5, -0.8, 1.2], shade: "#6B3E21" },
  { orbitRadius: 1.82, orbitSpeed: -0.31, phase: 0.7, yBase: 1.02, yAmp: 0.13, zOffset: 0.18, scale: 0.115, rotSpeed: [1.0, 1.4, 0.7], shade: "#965C37" },
  { orbitRadius: 1.62, orbitSpeed: 0.35, phase: 1.6, yBase: -0.38, yAmp: 0.15, zOffset: -0.52, scale: 0.125, rotSpeed: [-1.1, 1.0, -1.3], shade: "#754527" },
  { orbitRadius: 2.15, orbitSpeed: 0.2, phase: 2.5, yBase: -0.65, yAmp: 0.19, zOffset: 0.4, scale: 0.105, rotSpeed: [0.9, -1.2, 0.9], shade: "#824F2E" },
  { orbitRadius: 1.42, orbitSpeed: -0.4, phase: 3.3, yBase: 0.35, yAmp: 0.14, zOffset: 0.62, scale: 0.13, rotSpeed: [1.3, 0.8, 1.1], shade: "#8C5532" },
];

function CoffeeBeanSwarm({
  fadeRef,
  scrollRef,
}: {
  fadeRef: React.MutableRefObject<number>;
  scrollRef: React.MutableRefObject<number>;
}) {
  const beanGeometry = useMemo(() => createCoffeeBeanGeometry(), []);
  const meshRefs = useRef<(THREE.Mesh | null)[]>([]);
  const matRefs = useRef<(THREE.MeshStandardMaterial | null)[]>([]);
  const prevScrollRef = useRef(0);
  const scrollBoostRef = useRef(0);

  useEffect(() => {
    return () => {
      beanGeometry.dispose();
    };
  }, [beanGeometry]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const v = fadeRef.current;

    // Add kinetic spin boost whenever the user scrolls
    const scrollDelta = Math.abs(scrollRef.current - prevScrollRef.current);
    prevScrollRef.current = scrollRef.current;
    scrollBoostRef.current = THREE.MathUtils.lerp(
      scrollBoostRef.current,
      Math.min(scrollDelta * 35, 2.5),
      1 - Math.exp(-6 * delta)
    );

    const pointerX = state.pointer.x * 0.18;
    const pointerY = state.pointer.y * 0.14;

    BEAN_CONFIGS.forEach((cfg, idx) => {
      const mesh = meshRefs.current[idx];
      const mat = matRefs.current[idx];
      if (!mesh || !mat) return;

      mat.opacity = v;
      mat.visible = v > 0.01;

      const angle = cfg.phase + t * cfg.orbitSpeed + scrollRef.current * Math.PI * 1.6;
      const radialBreath = cfg.orbitRadius + Math.sin(t * 0.9 + cfg.phase) * 0.08;

      mesh.position.x = Math.cos(angle) * radialBreath + pointerX * (idx % 2 === 0 ? 1 : -0.7);
      mesh.position.y =
        cfg.yBase +
        Math.sin(t * 1.25 + cfg.phase) * cfg.yAmp +
        pointerY * (idx % 3 === 0 ? 1 : -0.8);
      mesh.position.z = Math.sin(angle) * 0.45 + cfg.zOffset;

      const spinMultiplier = 1 + scrollBoostRef.current;
      mesh.rotation.x += cfg.rotSpeed[0] * delta * spinMultiplier;
      mesh.rotation.y += cfg.rotSpeed[1] * delta * spinMultiplier;
      mesh.rotation.z += cfg.rotSpeed[2] * delta * spinMultiplier;
    });
  });

  return (
    <group>
      {BEAN_CONFIGS.map((cfg, idx) => (
        <mesh
          key={`coffee-bean-${idx}`}
          ref={(el) => {
            meshRefs.current[idx] = el;
          }}
          geometry={beanGeometry}
          scale={cfg.scale}
          castShadow
        >
          <meshStandardMaterial
            ref={(el) => {
              matRefs.current[idx] = el;
            }}
            color={cfg.shade}
            roughness={0.38}
            metalness={0.08}
            transparent
            opacity={1}
          />
        </mesh>
      ))}
    </group>
  );
}

function CoffeeHeroRig() {
  const groupRef = useRef<THREE.Group>(null);
  
  const scrollRef = useRef(0);
  const targetVisibilityRef = useRef(1);
  const currentVisibilityRef = useRef(1);

  useEffect(() => {
    const updateScrollAndMenuState = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      scrollRef.current = maxScroll > 0 ? window.scrollY / maxScroll : 0;

      const menuEl = document.getElementById("menu");
      if (!menuEl) {
        targetVisibilityRef.current = 1;
        return;
      }

      const rect = menuEl.getBoundingClientRect();
      const vh = window.innerHeight;
      const isInMenuView = rect.top < vh * 0.72 && rect.bottom > vh * 0.15;
      targetVisibilityRef.current = isInMenuView ? 0 : 1;
    };

    updateScrollAndMenuState();
    window.addEventListener("scroll", updateScrollAndMenuState, {
      passive: true,
    });
    window.addEventListener("resize", updateScrollAndMenuState);
    return () => {
      window.removeEventListener("scroll", updateScrollAndMenuState);
      window.removeEventListener("resize", updateScrollAndMenuState);
    };
  }, []);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const fadeLerp = 1 - Math.exp(-8 * delta);
    currentVisibilityRef.current = THREE.MathUtils.lerp(
      currentVisibilityRef.current,
      targetVisibilityRef.current,
      fadeLerp
    );

    

    const target = sampleWaypoints(scrollRef.current);
    const gentleFloatY = Math.sin(state.clock.elapsedTime * 1.4) * 0.03;
    const gentleSpinY = Math.sin(state.clock.elapsedTime * 0.5) * 0.08;

    const lerpFactor = 1 - Math.exp(-6 * delta);
    group.position.x = THREE.MathUtils.lerp(group.position.x, target.x, lerpFactor);
    group.position.y = THREE.MathUtils.lerp(
      group.position.y,
      target.y + gentleFloatY,
      lerpFactor
    );
    group.position.z = THREE.MathUtils.lerp(group.position.z, target.z, lerpFactor);
    group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, target.rx, lerpFactor);
    group.rotation.y = THREE.MathUtils.lerp(
      group.rotation.y,
      target.ry + gentleSpinY,
      lerpFactor
    );

    const nextScale = THREE.MathUtils.lerp(group.scale.x, target.scale, lerpFactor);
    group.scale.setScalar(nextScale);
  });

  return (
    <group ref={groupRef} position={[0.85, -0.08, 0]}>
      <Suspense fallback={null}>
        <GlbCoffeeModel fadeRef={currentVisibilityRef} />
      </Suspense>

      <ContactShadows
        position={[0, -0.62, 0]}
        opacity={0.28 * currentVisibilityRef.current}
        scale={3.6}
        blur={2.4}
        far={1.8}
        color="#392519"
      />

      <CoffeeBeanSwarm
        fadeRef={currentVisibilityRef}
        scrollRef={scrollRef}
      />
    </group>
  );
}

export default function BrewyardScene() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 h-screen w-full">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 0.55, 4.6], fov: 38 }}
        gl={{
          antialias: true,
          alpha: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 0.96,
        }}
      >
        <ambientLight intensity={0.42} color="#FFF4E4" />
        <directionalLight
          position={[4, 6, 4]}
          intensity={1.25}
          color="#FFD8A8"
          castShadow
        />

        <Environment resolution={256}>
          <Lightformer
            form="rect"
            intensity={1.35}
            color="#FFE8C2"
            position={[0, 5, 2]}
            scale={[8, 4, 1]}
          />
          <Lightformer
            form="circle"
            intensity={0.95}
            color="#C8E6C9"
            position={[-4, 2, -2]}
            scale={4}
          />
        </Environment>

        <CoffeeHeroRig />
      </Canvas>
    </div>
  );
}