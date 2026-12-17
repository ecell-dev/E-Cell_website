import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import OrbitalPathway, { HERO_ICON_POSITIONS } from "./OrbitalPathway";

export const EMERGE_HERO_GLB_PATHS = {
  filmstrip: "/models/emerge26/filmstrip.glb",
  recycling: "/models/emerge26/recycling-symbol.glb",
  clapperboard: "/models/emerge26/clapperboard.glb",
  sustainableBox: "/models/emerge26/sustainable-box.glb",
} as const;

Object.values(EMERGE_HERO_GLB_PATHS).forEach((path) => {
  useGLTF.preload(path);
});

export type ViewportTier = "desktop" | "tablet" | "mobile";

interface EmergeAssetsRigProps {
  tier: ViewportTier;
  reducedMotion: boolean;
  scrollProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}

/**
 * Renders a preloaded GLB once, offsetting its inner mesh so its geometric
 * bounding-box center aligns cleanly with its parent animation pivot.
 */
function CenteredGLB({ url, scale = 1 }: { url: string; scale?: number }) {
  const { scene } = useGLTF(url);
  const { invalidate } = useThree();

  const centerOffset = useMemo<[number, number, number]>(() => {
    const box = new THREE.Box3().setFromObject(scene);
    if (box.isEmpty()) return [0, 0, 0];
    const center = box.getCenter(new THREE.Vector3());
    return [-center.x, -center.y, -center.z];
  }, [scene]);

  useEffect(() => {
    invalidate();
  }, [scene, invalidate]);

  return (
    <group scale={scale}>
      <primitive object={scene} position={centerOffset} />
    </group>
  );
}

const TABLET_RING_SCALE = [0.78, 0.90, 0.90] as const;

function scaleAnchor(
  anchor: readonly [number, number, number],
  s: readonly [number, number, number],
  yBias = 0,
  zBias = 0
): readonly [number, number, number] {
  return [anchor[0] * s[0], anchor[1] * s[1] + yBias, anchor[2] * s[2] + zBias];
}

const DESKTOP_LAYOUT = {
  filmstrip: {
    pos: HERO_ICON_POSITIONS.filmstrip,
    rot: [0.22, 0.42, -0.24] as const,
    scale: 1.62,
  },
  recycling: {
    pos: HERO_ICON_POSITIONS.recycling,
    rot: [0.06, 0.34, 0.0] as const,
    scale: 1.24,
  },
  clapperboard: {
    pos: HERO_ICON_POSITIONS.clapperboard,
    rot: [0.10, -0.44, -0.10] as const,
    scale: 1.22,
  },
  sustainableBox: {
    pos: HERO_ICON_POSITIONS.sustainableBox,
    rot: [0.16, -0.52, 0.0] as const,
    scale: 1.18,
  },
};

const TABLET_LAYOUT = {
  filmstrip: {
    pos: scaleAnchor(HERO_ICON_POSITIONS.filmstrip, TABLET_RING_SCALE, 0.04, 0.04),
    rot: [0.20, 0.38, -0.22] as const,
    scale: 1.16,
  },
  recycling: {
    pos: scaleAnchor(HERO_ICON_POSITIONS.recycling, TABLET_RING_SCALE, 0.02, 0.06),
    rot: [0.06, 0.32, 0.0] as const,
    scale: 0.92,
  },
  clapperboard: {
    pos: scaleAnchor(HERO_ICON_POSITIONS.clapperboard, TABLET_RING_SCALE, 0.04, 0.04),
    rot: [0.10, -0.42, -0.10] as const,
    scale: 0.90,
  },
  sustainableBox: {
    pos: scaleAnchor(HERO_ICON_POSITIONS.sustainableBox, TABLET_RING_SCALE, 0.04, 0.06),
    rot: [0.16, -0.48, 0.0] as const,
    scale: 0.90,
  },
};

const MOBILE_LAYOUT = {
  filmstrip: { pos: [-0.95, 3.05, -1.85] as const, rot: [0.18, 0.24, -0.12] as const, scale: 0.70 },
  clapperboard: { pos: [1.26, 2.88, -0.65] as const, rot: [0.12, -0.42, -0.08] as const, scale: 0.54 },
};

export default function EmergeAssetsRig({
  tier,
  reducedMotion,
  scrollProgressRef,
  pointerRef,
}: EmergeAssetsRigProps) {
  const { camera } = useThree();

  const filmRef = useRef<THREE.Group>(null);
  const recyclingRef = useRef<THREE.Group>(null);
  const clapperRef = useRef<THREE.Group>(null);
  const boxRef = useRef<THREE.Group>(null);

  useEffect(() => {
    camera.position.set(0, 0.1, tier === "mobile" ? 10.8 : tier === "tablet" ? 11.2 : 10.2);
    camera.lookAt(0, -0.15, 0);
  }, [camera, tier]);

  useFrame((state) => {
    const t = reducedMotion ? 0 : state.clock.getElapsedTime();
    const scrollP = reducedMotion ? 0 : scrollProgressRef.current;
    // Matches OrbitalPathway's scroll expansion so icons remain locked on the ring
    const expandX = 1 + scrollP * 0.24;
    const shiftZ = -scrollP * 0.35;

    const baseCamZ = tier === "mobile" ? 10.8 : tier === "tablet" ? 11.2 : 10.2;
    const targetCamX = tier === "desktop" && !reducedMotion ? pointerRef.current.x * 0.32 : 0;
    const targetCamY =
      0.1 + (tier === "desktop" && !reducedMotion ? -pointerRef.current.y * 0.20 : 0) - scrollP * 0.42;
    const targetCamZ = baseCamZ - scrollP * 0.9;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 0.05);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, 0.06);
    camera.lookAt(0, -0.15 - scrollP * 0.22, 0);

    if (tier === "mobile") {
      if (filmRef.current) {
        const cfg = MOBILE_LAYOUT.filmstrip;
        filmRef.current.position.set(
          cfg.pos[0] * (1 + scrollP * 0.2),
          cfg.pos[1] + Math.sin(t * 0.95) * 0.06 + scrollP * 0.35,
          cfg.pos[2]
        );
        filmRef.current.rotation.set(
          cfg.rot[0] + Math.cos(t * 0.6) * 0.025,
          cfg.rot[1] + Math.sin(t * 0.5) * 0.035,
          cfg.rot[2]
        );
      }

      if (clapperRef.current) {
        const cfg = MOBILE_LAYOUT.clapperboard;
        clapperRef.current.position.set(
          cfg.pos[0] * (1 + scrollP * 0.2),
          cfg.pos[1] + Math.cos(t * 0.95) * 0.05 + scrollP * 0.35,
          cfg.pos[2]
        );
        clapperRef.current.rotation.set(
          cfg.rot[0] + Math.sin(t * 0.65) * 0.03,
          cfg.rot[1],
          cfg.rot[2] + Math.sin(t * 0.7) * 0.025
        );
      }
      return;
    }

    const activeLayout = tier === "tablet" ? TABLET_LAYOUT : DESKTOP_LAYOUT;

    // 1. Filmstrip: smooth floating cinema ribbon drift on upper-left of ring
    if (filmRef.current) {
      const cfg = activeLayout.filmstrip;
      filmRef.current.position.set(
        cfg.pos[0] * expandX,
        cfg.pos[1] + Math.sin(t * 0.92) * 0.075,
        cfg.pos[2] + shiftZ
      );
      filmRef.current.rotation.set(
        cfg.rot[0] + Math.cos(t * 0.62) * 0.035,
        cfg.rot[1] + Math.sin(t * 0.52) * 0.045,
        cfg.rot[2] + Math.sin(t * 0.72) * 0.025
      );
    }

    // 2. Recycling Symbol: graceful slow circular rotation on lower-left of ring
    if (recyclingRef.current) {
      const cfg = activeLayout.recycling;
      recyclingRef.current.position.set(
        cfg.pos[0] * expandX,
        cfg.pos[1] + Math.sin(t * 0.88 + 1.2) * 0.065,
        cfg.pos[2] + shiftZ
      );
      recyclingRef.current.rotation.set(
        cfg.rot[0] + Math.sin(t * 0.55) * 0.04,
        cfg.rot[1] + Math.sin(t * 0.42) * 0.16,
        cfg.rot[2] - t * 0.16
      );
    }

    // 3. Clapperboard: subtle floating & gentle slate tilt on upper-right of ring
    if (clapperRef.current) {
      const cfg = activeLayout.clapperboard;
      clapperRef.current.position.set(
        cfg.pos[0] * expandX,
        cfg.pos[1] + Math.cos(t * 0.94 + 0.4) * 0.07,
        cfg.pos[2] + shiftZ
      );
      clapperRef.current.rotation.set(
        cfg.rot[0] + Math.sin(t * 0.68) * 0.04,
        cfg.rot[1] + Math.cos(t * 0.56) * 0.05,
        cfg.rot[2] + Math.sin(t * 0.85) * 0.045
      );
    }

    // 4. Sustainable Box: gentle buoyant float + subtle sway on lower-right of ring
    if (boxRef.current) {
      const cfg = activeLayout.sustainableBox;
      boxRef.current.position.set(
        cfg.pos[0] * expandX,
        cfg.pos[1] + Math.cos(t * 0.86 + 2.4) * 0.065,
        cfg.pos[2] + shiftZ
      );
      boxRef.current.rotation.set(
        cfg.rot[0] + Math.sin(t * 0.54) * 0.025,
        cfg.rot[1] + Math.cos(t * 0.46) * 0.06,
        cfg.rot[2] + Math.sin(t * 0.65) * 0.02
      );
    }
  });

  if (tier === "mobile") {
    return (
      <group>
        <group
          ref={filmRef}
          position={[...MOBILE_LAYOUT.filmstrip.pos]}
          rotation={[...MOBILE_LAYOUT.filmstrip.rot]}
        >
          <CenteredGLB url={EMERGE_HERO_GLB_PATHS.filmstrip} scale={MOBILE_LAYOUT.filmstrip.scale} />
        </group>

        <group
          ref={clapperRef}
          position={[...MOBILE_LAYOUT.clapperboard.pos]}
          rotation={[...MOBILE_LAYOUT.clapperboard.rot]}
        >
          <CenteredGLB url={EMERGE_HERO_GLB_PATHS.clapperboard} scale={MOBILE_LAYOUT.clapperboard.scale} />
        </group>
      </group>
    );
  }

  const layout = tier === "tablet" ? TABLET_LAYOUT : DESKTOP_LAYOUT;

  return (
    <group>
      {/* Thick oval orbital ring connecting all 4 icons */}
      <group scale={tier === "tablet" ? [...TABLET_RING_SCALE] : [1, 1, 1]}>
        <OrbitalPathway reducedMotion={reducedMotion} scrollProgressRef={scrollProgressRef} />
      </group>

      {/* Upper-left curved Filmstrip on ring + subtle warm orange rim */}
      <group ref={filmRef} position={[...layout.filmstrip.pos]} rotation={[...layout.filmstrip.rot]}>
        <CenteredGLB url={EMERGE_HERO_GLB_PATHS.filmstrip} scale={layout.filmstrip.scale} />
        <pointLight color="#FF8A1F" intensity={1.25} distance={4.2} decay={2} position={[0.9, -0.7, 1.3]} />
      </group>

      {/* Lower-left Recycling Symbol on ring */}
      <group ref={recyclingRef} position={[...layout.recycling.pos]} rotation={[...layout.recycling.rot]}>
        <CenteredGLB url={EMERGE_HERO_GLB_PATHS.recycling} scale={layout.recycling.scale} />
        <pointLight color="#19C9E8" intensity={1.2} distance={3.8} decay={2} position={[0, 0, 1.2]} />
      </group>

      {/* Upper-right Clapperboard on ring */}
      <group ref={clapperRef} position={[...layout.clapperboard.pos]} rotation={[...layout.clapperboard.rot]}>
        <CenteredGLB url={EMERGE_HERO_GLB_PATHS.clapperboard} scale={layout.clapperboard.scale} />
        <pointLight color="#FF8A1F" intensity={1.05} distance={3.6} decay={2} position={[0.8, 0.5, 1.0]} />
      </group>

      {/* Lower-right Closed Sustainable Cardboard Box on ring */}
      <group ref={boxRef} position={[...layout.sustainableBox.pos]} rotation={[...layout.sustainableBox.rot]}>
        <CenteredGLB url={EMERGE_HERO_GLB_PATHS.sustainableBox} scale={layout.sustainableBox.scale} />
      </group>
    </group>
  );
}
