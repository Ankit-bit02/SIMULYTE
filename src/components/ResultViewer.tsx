"use client";

import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useReducedMotion } from "framer-motion";
import { useSimResults, type SimResults } from "@/lib/results";
import { buildingMesh, modeRange, plateMesh, type ResultMode } from "@/lib/meshes";
import type { Vec3 } from "@/lib/fem";
import { ColorLegend } from "./ColorLegend";

export type ViewerScene =
  | { kind: "building"; mode: ResultMode; deform?: number; ghost?: boolean; nodes?: boolean; supports?: boolean; loads?: boolean; meshLines?: boolean }
  | { kind: "compare" }
  | { kind: "plate"; field: "stress" | "deflection" };

interface Props {
  scene: ViewerScene;
  label: string;          // accessible description
  yaw?: number;           // radians around the vertical axis
  pitch?: number;         // radians above horizontal
  distance?: number;      // multiple of model size
  fov?: number;
  autoRotate?: boolean;
  interactive?: boolean;
  legend?: boolean;
  className?: string;
  theme?: "dark" | "light";
}

const LEGEND_TITLE: Record<string, [string, string]> = {
  stress: ["Combined stress", "MPa"], disp: ["Displacement |u|", "mm"], axial: ["Axial stress", "MPa"],
};

/* ---------- three.js pieces ---------- */

function useGeometry(positions: Float32Array, colors?: Float32Array) {
  const g = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    if (colors) {
      geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
      geo.computeVertexNormals();
    }
    return geo;
  }, [positions, colors]);
  useEffect(() => () => g.dispose(), [g]);
  return g;
}

function Surface({ positions, colors }: { positions: Float32Array; colors: Float32Array }) {
  const g = useGeometry(positions, colors);
  return (
    <mesh geometry={g}>
      <meshLambertMaterial vertexColors side={THREE.DoubleSide} polygonOffset polygonOffsetFactor={1} polygonOffsetUnits={1} />
    </mesh>
  );
}

function Lines({ positions, color, opacity }: { positions: Float32Array; color: string; opacity: number }) {
  const g = useGeometry(positions);
  return (
    <lineSegments geometry={g}>
      <lineBasicMaterial color={color} transparent opacity={opacity} />
    </lineSegments>
  );
}

function Instances({ points, kind }: { points: Vec3[]; kind: "node" | "support" }) {
  const obj = useMemo(() => {
    const geo = kind === "node" ? new THREE.SphereGeometry(0.13, 10, 8) : new THREE.BoxGeometry(0.9, 0.18, 0.9);
    const mat = new THREE.MeshLambertMaterial(
      kind === "node" ? { color: "#e6fbff", emissive: "#2a7f9a" } : { color: "#22d3ee", emissive: "#0b3b46" },
    );
    const im = new THREE.InstancedMesh(geo, mat, points.length);
    const m4 = new THREE.Matrix4();
    points.forEach((p, i) => { m4.makeTranslation(p[0], p[1], p[2]); im.setMatrixAt(i, m4); });
    return im;
  }, [points, kind]);
  useEffect(() => () => { obj.geometry.dispose(); (obj.material as THREE.Material).dispose(); }, [obj]);
  return <primitive object={obj} />;
}

function LoadArrows({ origins }: { origins: Vec3[] }) {
  const group = useMemo(() => {
    const g = new THREE.Group();
    origins.forEach((o) => g.add(new THREE.ArrowHelper(new THREE.Vector3(1, 0, 0), new THREE.Vector3(...o), 2.3, 0xfacc15, 0.6, 0.35)));
    return g;
  }, [origins]);
  return <primitive object={group} />;
}

function BuildingObject({ sim, scene, light }: { sim: SimResults; scene: Extract<ViewerScene, { kind: "building" }>; light?: boolean }) {
  const data = useMemo(
    () => buildingMesh(sim.main, { mode: scene.mode, deform: scene.deform, meshLines: scene.meshLines || scene.mode === "mesh" }),
    [sim, scene.mode, scene.deform, scene.meshLines],
  );
  const mesh = scene.mode === "mesh";
  const meshColor = light ? "#5b6b80" : "#9fb3c8";
  return (
    <>
      <Surface positions={data.positions} colors={data.colors} />
      <Lines positions={data.lines} color={mesh ? meshColor : "#05080d"} opacity={mesh ? 0.55 : 0.32} />
      {scene.ghost && <Lines positions={data.ghost} color={light ? "#0b0d12" : "#ffffff"} opacity={0.18} />}
      {scene.nodes && <Instances points={data.nodes} kind="node" />}
      {scene.supports && <Instances points={data.supports} kind="support" />}
      {scene.loads && <LoadArrows origins={data.loadOrigins} />}
    </>
  );
}

function CompareObject({ sim }: { sim: SimResults }) {
  const { a, b } = useMemo(() => {
    const range: [number, number] = [0, Math.max(sim.main.maxStress, sim.slender.maxStress)];
    const maxDispRef = Math.max(sim.main.maxDisp, sim.slender.maxDisp);
    const off = sim.main.config.length * 0.8;
    return {
      a: buildingMesh(sim.main, { mode: "stress", deform: 1, range, maxDispRef, offsetX: -off }),
      b: buildingMesh(sim.slender, { mode: "stress", deform: 1, range, maxDispRef, offsetX: off }),
    };
  }, [sim]);
  return (
    <>
      <Surface positions={a.positions} colors={a.colors} />
      <Lines positions={a.lines} color="#05080d" opacity={0.32} />
      <Surface positions={b.positions} colors={b.colors} />
      <Lines positions={b.lines} color="#05080d" opacity={0.32} />
    </>
  );
}

function PlateObject({ sim, field }: { sim: SimResults; field: "stress" | "deflection" }) {
  const data = useMemo(() => plateMesh(sim.plate, field, field === "deflection" ? 1.3 : 1), [sim, field]);
  const { a, b } = sim.plate;
  const edges: [number, number, number, number, number][] = [
    [a + 0.08, 0.06, 0.04, 0, -b / 2 - 0.02], [a + 0.08, 0.06, 0.04, 0, b / 2 + 0.02],
    [0.04, 0.06, b, -a / 2 - 0.02, 0], [0.04, 0.06, b, a / 2 + 0.02, 0],
  ];
  return (
    <>
      <Surface positions={data.positions} colors={data.colors} />
      <Lines positions={data.lines} color="#05080d" opacity={0.35} />
      {edges.map(([w, h, d, x, z], i) => (
        <mesh key={i} position={[x, -0.03, z]}>
          <boxGeometry args={[w, h, d]} />
          <meshLambertMaterial color="#2a3546" />
        </mesh>
      ))}
    </>
  );
}

/* ---------- light legend ---------- */

const JET = ["#0A1E9C", "#00B4F0", "#5EE38A", "#F5D300", "#FF5A00", "#B4000E"];

function LightLegend({ title, unit, range }: { title: string; unit: string; range: [number, number] }) {
  const f = (v: number) => (Math.abs(v) >= 100 ? v.toFixed(0) : Math.abs(v) >= 10 ? v.toFixed(1) : v.toFixed(2));
  return (
    <div className="pointer-events-none absolute right-4 top-4 rounded-lg border border-rule bg-white/95 px-3 py-2.5 text-[11px] text-body">
      <div className="mb-2 font-medium text-fg">
        {title} <span className="font-normal text-soft">{unit}</span>
      </div>
      <div className="h-1.5 w-36 rounded-full" style={{ background: `linear-gradient(90deg, ${JET.join(",")})` }} />
      <div className="mt-1 flex justify-between font-mono">
        <span>{f(range[0])}</span>
        <span>{f((range[0] + range[1]) / 2)}</span>
        <span>{f(range[1])}</span>
      </div>
    </div>
  );
}

/* ---------- viewer ---------- */

export function ResultViewer({
  scene, label, yaw = -0.72, pitch = 0.36, distance, fov = 32,
  autoRotate = false, interactive = false, legend = true, className = "", theme = "dark",
}: Props) {
  const sim = useSimResults();
  const reduced = useReducedMotion();
  const light = theme === "light";
  const bg = light ? "bg-[#FCFDFE]" : "bg-night";

  if (!sim) {
    return <div className={`relative ${bg} ${className}`} role="img" aria-label={label} />;
  }

  const isPlate = scene.kind === "plate";
  const S = isPlate ? 1 : sim.main.bounds.size;
  const H = isPlate ? 0 : sim.main.height;
  const ty = isPlate ? -0.05 : H * 0.48;
  const d = (distance ?? (isPlate ? 2.35 : scene.kind === "compare" ? 2.7 : 1.8)) * S;
  const camPos: Vec3 = [Math.sin(yaw) * Math.cos(pitch) * d, ty + Math.sin(pitch) * d, Math.cos(yaw) * Math.cos(pitch) * d];

  let leg: { title: string; unit: string; range: [number, number] } | null = null;
  if (legend) {
    if (scene.kind === "building" && LEGEND_TITLE[scene.mode]) {
      const [title, unit] = LEGEND_TITLE[scene.mode];
      leg = { title, unit, range: modeRange(sim.main, scene.mode) };
    } else if (scene.kind === "compare") {
      leg = { title: "Combined stress", unit: "MPa", range: [0, Math.max(sim.main.maxStress, sim.slender.maxStress)] };
    } else if (scene.kind === "plate") {
      leg = scene.field === "stress"
        ? { title: "von Mises stress", unit: "MPa", range: [0, sim.plate.maxStress] }
        : { title: "Deflection", unit: "mm", range: [0, sim.plate.maxW * 1000] };
    }
  }

  const rotate = autoRotate && !reduced;

  return (
    <div className={`relative overflow-hidden ${bg} ${className}`} role="img" aria-label={label}>
      <Canvas
        linear
        flat
        dpr={[1, 2]}
        frameloop={rotate || interactive ? "always" : "demand"}
        camera={{ fov, position: camPos, near: 0.05, far: 500 }}
        style={{ position: "absolute", inset: 0, cursor: interactive ? "grab" : "default" }}
      >
        {!light && <color attach="background" args={["#070b12"]} />}
        {!light && <fog attach="fog" args={["#070b12", isPlate ? 4 : S * 1.4, isPlate ? 9 : S * 3.6]} />}
        <hemisphereLight args={light ? ["#ffffff", "#c9d3e0", 2.2] : ["#dde8ff", "#0b1018", 2.4]} />
        <ambientLight intensity={light ? 1.1 : 0.9} />
        <directionalLight position={[25, 40, 30]} intensity={light ? 2 : 2.4} />
        <directionalLight position={[-30, 10, -20]} intensity={0.8} color="#8fb4ff" />
        {!isPlate && (
          <gridHelper
            args={light
              ? [scene.kind === "compare" ? 80 : 60, 40, "#D3DAE5", "#E9EDF3"]
              : [scene.kind === "compare" ? 80 : 60, 40, "#1d3a5c", "#101b2a"]}
            position={[0, -0.01, 0]}
          />
        )}

        {scene.kind === "building" && <BuildingObject sim={sim} scene={scene} light={light} />}
        {scene.kind === "compare" && <CompareObject sim={sim} />}
        {scene.kind === "plate" && <PlateObject sim={sim} field={scene.field} />}

        <OrbitControls
          target={[0, ty, 0]}
          enableZoom={false}
          enablePan={false}
          enableRotate={interactive}
          autoRotate={rotate}
          autoRotateSpeed={0.6}
          minPolarAngle={0.2}
          maxPolarAngle={Math.PI / 2 - 0.02}
        />
      </Canvas>

      {leg && (light ? <LightLegend {...leg} /> : <ColorLegend {...leg} />)}
      {scene.kind === "compare" && (
        <div className={`pointer-events-none absolute bottom-3 left-0 right-0 flex justify-around text-xs font-medium ${light ? "text-body" : "text-night-ink"}`}>
          <span>450 mm columns</span>
          <span>350 mm columns</span>
        </div>
      )}
    </div>
  );
}