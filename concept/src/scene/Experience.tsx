import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import {
  makeAlertTexture,
  makeFacadeTexture,
  makeFeedTexture,
  makeLabelTexture,
  type FeedKind,
} from "./feeds";

type ProgressRef = { current: number };

const KEYS: { t: number; pos: [number, number, number]; look: [number, number, number] }[] = [
  { t: 0, pos: [16, 12, 18], look: [0.2, 2.2, 0] },
  { t: 0.14, pos: [11, 9.4, 12.4], look: [2.2, 2.6, -0.6] },
  { t: 0.24, pos: [6.2, 5.4, 5.4], look: [3.2, 3.0, -1.2] },
  { t: 0.34, pos: [3.2, 2.55, 4.45], look: [3.2, 2.45, -0.7] },
  { t: 0.5, pos: [3.2, 2.55, 4.45], look: [3.2, 2.45, -0.7] },
  { t: 0.58, pos: [3.35, 2.05, -0.4], look: [3.15, 1.35, -6.4] },
  { t: 0.68, pos: [0, 2.7, 13.2], look: [0, 2.35, 2.2] },
  { t: 0.78, pos: [0, 2.7, 13.2], look: [0, 2.35, 2.2] },
  { t: 0.86, pos: [2.0, 3.35, 11.4], look: [2.1, 2.55, 4.5] },
  { t: 1, pos: [2.0, 3.35, 11.4], look: [2.1, 2.55, 4.5] },
];

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function smooth(t: number) {
  return t * t * (3 - 2 * t);
}

function sampleCamera(progress: number, mobile: boolean) {
  const p = THREE.MathUtils.clamp(progress, 0, 1);
  let i = 0;
  while (i < KEYS.length - 2 && KEYS[i + 1].t < p) i += 1;
  const a = KEYS[i];
  const b = KEYS[i + 1];
  const local = smooth((p - a.t) / Math.max(0.0001, b.t - a.t));
  const pos: [number, number, number] = [
    lerp(a.pos[0], b.pos[0], local),
    lerp(a.pos[1], b.pos[1], local),
    lerp(a.pos[2], b.pos[2], local),
  ];
  const look: [number, number, number] = [
    lerp(a.look[0], b.look[0], local),
    lerp(a.look[1], b.look[1], local),
    lerp(a.look[2], b.look[2], local),
  ];
  if (mobile && p < 0.28) {
    pos[1] += 1.4;
    pos[2] += 2.2;
  }
  if (mobile && p >= 0.32 && p < 0.52) {
    pos[2] += 2.8;
    pos[1] += 0.15;
  }
  if (mobile && p >= 0.52 && p < 0.68) {
    pos[2] += 3.4;
    pos[1] += 0.55;
  }
  if (mobile && p >= 0.68 && p < 0.8) {
    pos[0] = 0;
    pos[1] = 3.55;
    pos[2] = 13.1;
    look[0] = 0;
    look[1] = 3.2;
  }
  if (mobile && p >= 0.8) {
    pos[0] = 0;
    pos[1] = 3.55;
    pos[2] = 12.2;
    look[0] = 0;
    look[1] = 3.25;
  }
  return { pos, look };
}

function range(progress: number, start: number, end: number) {
  return THREE.MathUtils.clamp((progress - start) / (end - start), 0, 1);
}

const BUILDINGS: [number, number, number, number, number][] = [
  [-8, -6, 4.2, 3.2, 4.6],
  [-3.2, -7.4, 3.4, 2.6, 6.4],
  [2.4, -8.2, 5.2, 3.1, 3.8],
  [8.2, -5.5, 3.6, 4.2, 5.6],
  [-9.2, 1.2, 3.2, 4.4, 3.6],
  [8.6, 2.4, 4.4, 3.2, 4.8],
  [-6.4, 6.2, 5, 2.8, 3.2],
  [-11.2, 9.6, 3.6, 2.4, 4.2],
  [10.4, 7.4, 2.8, 2.6, 5.8],
  [-1.5, -3.2, 2.2, 2.2, 2.2],
];

const POLES: [number, number][] = [
  [-7, -2],
  [-4, 3],
  [0, -5],
  [6, -1],
  [5, 4],
  [-2, 6],
  [3.2, -1.5],
  [-8, 4],
  [8, -7],
  [-5, -8],
  [1.5, 2.5],
  [-3.5, -5.5],
];

function Building({
  x,
  z,
  w,
  d,
  h,
  seed,
}: {
  x: number;
  z: number;
  w: number;
  d: number;
  h: number;
  seed: number;
}) {
  const texture = useMemo(() => makeFacadeTexture(seed), [seed]);
  useEffect(() => () => texture.dispose(), [texture]);
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, h / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[w, h, d]} />
        <meshStandardMaterial map={texture} emissiveMap={texture} emissive="#ffffff" emissiveIntensity={0.42} roughness={0.72} />
      </mesh>
      <mesh position={[0, h + 0.08, 0]} castShadow>
        <boxGeometry args={[w + 0.16, 0.16, d + 0.16]} />
        <meshStandardMaterial color="#1c2733" roughness={0.6} />
      </mesh>
    </group>
  );
}

function CameraPole({
  x,
  z,
  hero,
  progress,
}: {
  x: number;
  z: number;
  hero: boolean;
  progress: ProgressRef;
}) {
  const group = useRef<THREE.Group>(null);
  useFrame(() => {
    if (!group.current || !hero) return;
    group.current.visible = progress.current < 0.34 || progress.current > 0.9;
  });
  return (
    <group ref={group} position={[x, 0, z]}>
      <mesh position={[0, 1.7, 0]} castShadow>
        <cylinderGeometry args={[0.07, 0.11, 3.4, 10]} />
        <meshStandardMaterial color="#d5dbe3" metalness={0.45} roughness={0.32} />
      </mesh>
      <mesh position={[0, 3.48, 0.16]} rotation={[0.42, 0, 0]} castShadow>
        <boxGeometry args={[0.58, 0.34, 0.82]} />
        <meshStandardMaterial color={hero ? "#f5c518" : "#f2f4f7"} metalness={0.25} roughness={0.28} />
      </mesh>
      <mesh position={[0, 3.4, 0.52]}>
        <sphereGeometry args={[0.09, 12, 12]} />
        <meshStandardMaterial color="#0b1220" emissive={hero ? "#f5c518" : "#c5d0dc"} emissiveIntensity={hero ? 1.8 : 0.7} />
      </mesh>
      <mesh position={[0, 2.15, 1.55]} rotation={[1.05, 0, 0]}>
        <coneGeometry args={[hero ? 1.7 : 1.25, hero ? 3.1 : 2.5, 18, 1, true]} />
        <meshBasicMaterial
          color={hero ? "#f5c518" : "#d7e2ee"}
          transparent
          opacity={hero ? 0.16 : 0.05}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

function Facility({ mobile, progress }: { mobile: boolean; progress: ProgressRef }) {
  const group = useRef<THREE.Group>(null);
  const buildings = mobile ? BUILDINGS.slice(0, 7) : BUILDINGS;
  const poles = mobile ? POLES.slice(0, 8) : POLES;
  useFrame(() => {
    if (!group.current) return;
    const p = progress.current;
    group.current.visible = p < 0.33 || (p >= 0.44 && p < 0.66);
  });
  return (
    <group ref={group}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[56, 56]} />
        <meshStandardMaterial color="#2a3542" roughness={0.9} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} receiveShadow>
        <planeGeometry args={[4.2, 42]} />
        <meshStandardMaterial color="#3a4654" roughness={0.84} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, Math.PI / 2]} position={[0, 0.025, 0.4]} receiveShadow>
        <planeGeometry args={[3.4, 36]} />
        <meshStandardMaterial color="#3a4654" roughness={0.84} />
      </mesh>
      <gridHelper args={[56, 28, "#4a5a6c", "#33404e"]} position={[0, 0.03, 0]} />
      {buildings.map(([x, z, w, d, h], index) => (
        <Building key={index} x={x} z={z} w={w} d={d} h={h} seed={index + 1} />
      ))}
      {poles.map(([x, z], index) => (
        <CameraPole key={index} x={x} z={z} hero={x === 3.2 && z === -1.5} progress={progress} />
      ))}
      <Person position={[3.15, 0, -6.4]} accent />
      <Person position={[-2.2, 0, -1.4]} />
      <Person position={[1.4, 0, 2.2]} />
      <Person position={[-5.4, 0, 1.6]} />
      <mesh position={[3.2, 0.04, -4.4]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.7, 1.86, 48]} />
        <meshBasicMaterial color="#f5c518" transparent opacity={0.7} />
      </mesh>
    </group>
  );
}

function Person({ position, accent = false }: { position: [number, number, number]; accent?: boolean }) {
  return (
    <group position={position}>
      <mesh position={[0, 1.05, 0]} castShadow>
        <capsuleGeometry args={[0.22, 0.82, 4, 10]} />
        <meshStandardMaterial color={accent ? "#f7f1e6" : "#ddd6ca"} />
      </mesh>
      <mesh position={[0, 1.68, 0]}>
        <sphereGeometry args={[0.18, 14, 14]} />
        <meshStandardMaterial color="#f3eee6" />
      </mesh>
      {accent ? (
        <mesh position={[0.2, 1.16, -0.14]}>
          <boxGeometry args={[0.2, 0.34, 0.14]} />
          <meshStandardMaterial color="#8a5a2b" />
        </mesh>
      ) : null}
    </group>
  );
}

function Detection({ progress }: { progress: ProgressRef }) {
  const group = useRef<THREE.Group>(null);
  const label = useMemo(() => makeLabelTexture(["MAN WITH BACKPACK", "SIMULATED"], true), []);
  useEffect(() => () => label.dispose(), [label]);
  useFrame(() => {
    if (!group.current) return;
    const show = range(progress.current, 0.46, 0.54) * (1 - range(progress.current, 0.6, 0.64));
    group.current.visible = show > 0.02;
    group.current.scale.setScalar(0.9 + show * 0.1);
    group.current.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (!mesh.isMesh) return;
      const material = mesh.material as THREE.MeshBasicMaterial;
      material.transparent = true;
      material.opacity = show;
    });
  });
  return (
    <group ref={group} position={[3.15, 0, -6.4]} visible={false}>
      <mesh position={[0, 1.05, 0]}>
        <boxGeometry args={[0.85, 2.15, 0.7]} />
        <meshBasicMaterial color="#f5c518" wireframe transparent opacity={0} />
      </mesh>
      <mesh position={[0, 2.72, 0]}>
        <planeGeometry args={[3.4, 0.78]} />
        <meshBasicMaterial map={label} transparent opacity={0} toneMapped={false} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function FeedPlane({ progress, texture, mobile }: { progress: ProgressRef; texture: THREE.Texture; mobile: boolean }) {
  const mesh = useRef<THREE.Mesh>(null);
  const backing = useRef<THREE.Mesh>(null);
  useFrame(() => {
    const appear = range(progress.current, 0.26, 0.34);
    const peel = range(progress.current, 0.42, 0.52);
    const hide = range(progress.current, 0.52, 0.58);
    const scale = mobile ? 0.72 : 1;
    if (mesh.current) {
      mesh.current.visible = appear > 0.01 && hide < 0.98;
      const material = mesh.current.material as THREE.MeshBasicMaterial;
      material.opacity = appear * (1 - hide);
      mesh.current.rotation.x = -peel * 1.15;
      mesh.current.position.set(3.2, 2.45 + peel * 2.15, -0.7 + peel * 0.35);
      mesh.current.scale.setScalar(scale);
    }
    if (backing.current) {
      backing.current.visible = appear > 0.2 && peel < 0.08;
      const material = backing.current.material as THREE.MeshBasicMaterial;
      material.opacity = appear * (1 - range(progress.current, 0.42, 0.46));
      backing.current.scale.setScalar(scale);
    }
  });
  return (
    <group>
      <mesh ref={backing} position={[3.2, 2.45, -0.78]} visible={false} scale={mobile ? 0.72 : 1}>
        <planeGeometry args={[4.7, 3.05]} />
        <meshBasicMaterial color="#0b1016" transparent opacity={0} toneMapped={false} />
      </mesh>
      <mesh ref={mesh} position={[3.2, 2.45, -0.7]} visible={false} scale={mobile ? 0.72 : 1}>
        <planeGeometry args={[4.4, 2.75]} />
        <meshBasicMaterial map={texture} transparent opacity={0} side={THREE.DoubleSide} toneMapped={false} />
      </mesh>
    </group>
  );
}

const WALL: { kind: FeedKind; x: number; y: number; match?: boolean }[] = [
  { kind: "lane", x: -3.15, y: 3.35 },
  { kind: "desk", x: 0, y: 3.35 },
  { kind: "hall", x: 3.15, y: 3.35 },
  { kind: "yard", x: -3.15, y: 1.2 },
  { kind: "match", x: 0, y: 1.2, match: true },
  { kind: "gate", x: 3.15, y: 1.2 },
];

function FeedWall({ progress, mobile }: { progress: ProgressRef; mobile: boolean }) {
  const group = useRef<THREE.Group>(null);
  const textures = useMemo(() => WALL.map((feed) => makeFeedTexture(feed.kind)), []);
  useEffect(() => () => textures.forEach((texture) => texture.dispose()), [textures]);

  useFrame(() => {
    if (!group.current) return;
    const show = range(progress.current, 0.66, 0.72) * (1 - range(progress.current, 0.74, 0.78));
    group.current.visible = show > 0.02;
    group.current.position.z = 2.2 + (1 - show) * 1.6;
    group.current.children.forEach((child, index) => {
      const feed = WALL[index];
      const isolate = range(progress.current, 0.7, 0.76);
      const mesh = child as THREE.Mesh;
      const material = mesh.material as THREE.MeshBasicMaterial;
      material.opacity = show * (feed.match ? 1 : 1 - isolate * 0.78);
      const scale = feed.match ? 1 + isolate * (mobile ? 0.12 : 0.22) : 1 - isolate * 0.05;
      mesh.scale.setScalar(scale);
      mesh.position.z = feed.match ? isolate * 0.7 : 0;
    });
  });

  const spread = mobile ? 0.7 : 1;
  const size: [number, number] = mobile ? [1.58, 0.98] : [2.85, 1.78];

  return (
    <group ref={group} position={[0, mobile ? 0.2 : 0.55, 2.2]} visible={false}>
      {WALL.map((feed, index) => {
        const col = index % 2;
        const row = Math.floor(index / 2);
        const position: [number, number, number] = mobile
          ? [(col - 0.5) * 1.7, 4.05 - row * 1.1, 0]
          : [feed.x * spread, feed.y, 0];
        return (
          <mesh key={feed.kind + feed.x} position={position}>
            <planeGeometry args={size} />
            <meshBasicMaterial map={textures[index]} transparent opacity={0} toneMapped={false} />
          </mesh>
        );
      })}
    </group>
  );
}

function AlertProps({ progress, mobile }: { progress: ProgressRef; mobile: boolean }) {
  const group = useRef<THREE.Group>(null);
  const phone = useMemo(() => makeAlertTexture("phone"), []);
  const email = useMemo(() => makeAlertTexture("email"), []);
  useEffect(
    () => () => {
      phone.dispose();
      email.dispose();
    },
    [phone, email],
  );
  useFrame((state) => {
    if (!group.current) return;
    const show = range(progress.current, 0.78, 0.83);
    group.current.visible = show > 0.02;
    const baseY = mobile ? 1.05 : 1.72;
    group.current.position.y = baseY - (1 - show) * 0.8;
    group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.35) * 0.06;
    group.current.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (!mesh.isMesh) return;
      const material = mesh.material as THREE.MeshBasicMaterial | THREE.MeshStandardMaterial;
      material.transparent = true;
      material.opacity = show;
    });
  });
  const scale = mobile ? 0.76 : 1.02;
  return (
    <group ref={group} position={[0, mobile ? 1.05 : 1.72, 4.5]} visible={false} scale={scale}>
      <mesh position={mobile ? [0, 4.35, 0] : [1.15, 1.92, 0]} rotation={[0, mobile ? 0 : 0.08, 0]} scale={mobile ? 1 : 0.82}>
        <boxGeometry args={[1.45, 2.85, 0.1]} />
        <meshStandardMaterial color="#8b95a3" metalness={0.45} roughness={0.28} />
      </mesh>
      <mesh position={mobile ? [0, 4.35, 0.06] : [1.15, 1.92, 0.06]} rotation={[0, mobile ? 0 : 0.08, 0]} scale={mobile ? 1 : 0.82}>
        <planeGeometry args={[1.28, 2.62]} />
        <meshBasicMaterial map={phone} transparent toneMapped={false} />
      </mesh>
      <mesh position={mobile ? [0, 1.95, 0] : [3.55, 1.95, 0]} rotation={[0, mobile ? 0 : -0.1, 0]}>
        <boxGeometry args={[2.7, 1.74, 0.08]} />
        <meshStandardMaterial color="#f4f1ea" />
      </mesh>
      <mesh position={mobile ? [0, 1.95, 0.05] : [3.55, 1.95, 0.05]} rotation={[0, mobile ? 0 : -0.1, 0]}>
        <planeGeometry args={[2.48, 1.56]} />
        <meshBasicMaterial map={email} transparent toneMapped={false} />
      </mesh>
    </group>
  );
}

function Rig({ progress, mobile }: { progress: ProgressRef; mobile: boolean }) {
  const { camera } = useThree();
  const look = useMemo(() => new THREE.Vector3(), []);
  const target = useMemo(() => new THREE.Vector3(), []);
  const aim = useMemo(() => new THREE.Vector3(), []);
  useFrame((_, delta) => {
    const sample = sampleCamera(progress.current, mobile);
    const follow = 1 - Math.exp(-delta * 20);
    target.set(...sample.pos);
    aim.set(...sample.look);
    camera.position.lerp(target, follow);
    look.lerp(aim, follow);
    camera.lookAt(look);
  });
  return null;
}

function World({ progress, mobile }: { progress: ProgressRef; mobile: boolean }) {
  const feed = useMemo(() => makeFeedTexture("gate"), []);
  useEffect(() => () => feed.dispose(), [feed]);
  return (
    <>
      <color attach="background" args={["#10161e"]} />
      <fog attach="fog" args={["#15202b", 26, 58]} />
      <hemisphereLight args={["#e7eef8", "#3a2c1c", 1.25]} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[10, 16, 8]} intensity={2.2} color="#fff1d2" castShadow={!mobile} />
      <directionalLight position={[-8, 6, -4]} intensity={0.55} color="#9eb6d4" />
      <pointLight position={[3.2, 4.2, -1.2]} intensity={18} color="#f5c518" distance={14} />
      <Facility mobile={mobile} progress={progress} />
      <Detection progress={progress} />
      <FeedPlane progress={progress} texture={feed} mobile={mobile} />
      <FeedWall progress={progress} mobile={mobile} />
      <AlertProps progress={progress} mobile={mobile} />
      <Rig progress={progress} mobile={mobile} />
    </>
  );
}

export function Experience({ progress, mobile }: { progress: ProgressRef; mobile: boolean }) {
  return (
    <Canvas
      dpr={mobile ? [1, 1.25] : [1, 1.6]}
      camera={{ position: [15, 11, 17], fov: mobile ? 52 : 42, near: 0.1, far: 90 }}
      gl={{ antialias: !mobile, powerPreference: "high-performance", alpha: false }}
      shadows={mobile ? false : "percentage"}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.28;
        gl.outputColorSpace = THREE.SRGBColorSpace;
      }}
    >
      <World progress={progress} mobile={mobile} />
    </Canvas>
  );
}
