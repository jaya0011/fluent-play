"use client";

import dynamic from "next/dynamic";
import { Component, type ReactNode } from "react";
import type { SceneProps } from "../scene3d/Scene3D";

export type { SceneName } from "../scene3d/Scene3D";

const Loading = () => <p className="grid size-full place-items-center font-bold text-violet-200">Loading the scene…</p>;

// WebGL only exists in the browser, and three.js is large, so it loads on demand.
const Scene3D = dynamic(() => import("../scene3d/Scene3D"), { ssr: false, loading: Loading });

/** Keeps the mission playable on a device that cannot draw 3D. */
class Fallback extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <p className="grid size-full place-items-center p-4 text-center text-violet-100">
        The 3D scene cannot run on this device. You can still play the mission.
      </p>
    ) : (
      this.props.children
    );
  }
}

export function Scene(props: SceneProps) {
  return (
    <div role="img" aria-label={`${props.name} scene`} className="aspect-video min-h-64 w-full bg-indigo-950 lg:max-h-[calc(100dvh-30rem)]">
      <Fallback>
        <Scene3D key={props.name} {...props} />
      </Fallback>
    </div>
  );
}
