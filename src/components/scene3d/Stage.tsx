"use client";

import { Environment, Lightformer } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Bloom, BrightnessContrast, EffectComposer, HueSaturation, ToneMapping, Vignette } from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";
import { useRef, type ReactNode, type RefObject } from "react";
import * as THREE from "three";
import type { Vec } from "./kit";

export type View = { camera: Vec; target: Vec; fov?: number };

/** Colour grade for a time of day or place. */
export type Grade = { saturation?: number; contrast?: number; brightness?: number; hue?: number; sky: string; fog?: [number, number] };

/** A camera that drifts gently and can be dragged to look around. */
function Rig({ view, drag }: { view: View; drag: RefObject<number> }) {
  const angle = useRef(0);
  useFrame(({ camera, clock, size }, delta) => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = still ? 0 : clock.elapsedTime;
    angle.current = THREE.MathUtils.damp(angle.current, drag.current, 6, delta);
    const [tx, ty, tz] = view.target;
    const dx = view.camera[0] - tx;
    const dz = view.camera[2] - tz;
    // step back on narrow screens so nothing is cut off at the sides
    const back = Math.max(1, 1.6 / (size.width / size.height));
    const a = angle.current + Math.sin(t * 0.23) * 0.015;
    camera.position.set(
      tx + (dx * Math.cos(a) + dz * Math.sin(a)) * back,
      view.camera[1] + Math.sin(t * 0.31) * 0.015,
      tz + (dz * Math.cos(a) - dx * Math.sin(a)) * back,
    );
    camera.lookAt(tx, ty, tz);
  });
  return null;
}

export function Stage({ view, grade, children }: { view: View; grade: Grade; children: ReactNode }) {
  const drag = useRef(0);
  const from = useRef<number>(null);

  return (
    <div
      className="size-full cursor-grab touch-pan-y active:cursor-grabbing"
      onPointerDown={(e) => (from.current = e.clientX)}
      onPointerUp={() => (from.current = null)}
      onPointerLeave={() => (from.current = null)}
      onPointerMove={(e) => {
        if (from.current === null) return;
        drag.current = THREE.MathUtils.clamp(drag.current - (e.clientX - from.current) * 0.004, -0.45, 0.45);
        from.current = e.clientX;
      }}
    >
      <Canvas shadows="percentage" dpr={[1, 1.75]} camera={{ position: view.camera, fov: view.fov ?? 40 }} gl={{ antialias: false, powerPreference: "high-performance" }}>
        <color attach="background" args={[grade.sky]} />
        {grade.fog && <fog attach="fog" args={[grade.sky, ...grade.fog]} />}
        {/* image-based lighting from a few soft panels, for reflections on glass and metal */}
        <Environment resolution={128} frames={1}>
          <Lightformer intensity={2.2} color="#fff1dc" position={[0, 4, 2]} rotation-x={Math.PI / 2} scale={[8, 4, 1]} />
          <Lightformer intensity={1.3} color="#9ec5ff" position={[-5, 2, 1]} rotation-y={Math.PI / 2} scale={[5, 2, 1]} />
          <Lightformer intensity={1.1} color="#ffb980" position={[5, 1.5, 0]} rotation-y={-Math.PI / 2} scale={[5, 2, 1]} />
        </Environment>
        {children}
        <Rig view={view} drag={drag} />
        <EffectComposer multisampling={4}>
          <Bloom mipmapBlur intensity={0.75} luminanceThreshold={1} luminanceSmoothing={0.2} />
          <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
          <HueSaturation hue={grade.hue ?? 0} saturation={grade.saturation ?? 0.1} />
          <BrightnessContrast brightness={grade.brightness ?? 0} contrast={grade.contrast ?? 0.08} />
          <Vignette offset={0.28} darkness={0.55} />
        </EffectComposer>
      </Canvas>
    </div>
  );
}

/** The main shadow-casting light. */
export function Sun({ position = [3, 5, 4] as Vec, intensity = 1.6, color = "#fff2dd" }) {
  return (
    <directionalLight
      position={position}
      intensity={intensity}
      color={color}
      castShadow
      shadow-mapSize={[1024, 1024]}
      shadow-camera-left={-7}
      shadow-camera-right={7}
      shadow-camera-top={7}
      shadow-camera-bottom={-7}
      shadow-bias={-0.0004}
      shadow-normalBias={0.02}
    />
  );
}
