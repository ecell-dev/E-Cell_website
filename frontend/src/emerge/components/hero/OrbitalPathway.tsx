import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface OrbitalPathwayProps {
  reducedMotion: boolean;
  scrollProgressRef: React.MutableRefObject<number>;
}

/**
 * Exact 3D control points matching the slanted elliptical orbital pathway in the reference image:
 * curves behind Filmstrip (left), wraps around Recycling Symbol (lower-left with warm-orange flare),
 * glides cleanly between CTAs & Sponsor Panel in front, sweeps up beside Sustainable Box (lower-right),
 * and curves behind Clapperboard & EMERGE'26.
 */
const ORBITAL_CURVE_POINTS = [
  [-4.25, -0.78, 0.35], // under Recycling Symbol (lower-left)
  [0.0, -0.86, 0.98],   // front channel between CTA buttons & Sponsor Panel
  [4.15, -0.68, 0.45],  // under/beside Sustainable Box (lower-right)
  [5.35, 0.05, -0.20],  // far-right outer bend
  [4.25, 0.55, -1.10],  // behind Clapperboard (upper-right)
  [0.0, 0.28, -2.35],   // back behind EMERGE'26 typography
  [-3.85, 0.25, -1.65], // behind Filmstrip lower bend (upper-left)
  [-5.35, -0.25, -0.35],// far-left outer bend
] as const;

export const HERO_ICON_POSITIONS = {
  filmstrip: [-3.95, 1.28, -1.62] as const,
  recycling: [-4.22, -0.52, 0.46] as const,
  clapperboard: [4.22, 1.26, -0.78] as const,
  sustainableBox: [4.18, -0.48, 0.48] as const,
} as const;

const ORBITAL_VERTEX_SHADER = `
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;

  void main() {
    vUv = uv;
    vLocalPos = position;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPosition.xyz;
    vNormalView = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

function createOrbitalFragmentShader(intensity: number, fresnelPower: number, isCore: boolean) {
  return `
    uniform float uTime;
    varying vec2 vUv;
    varying vec3 vNormalView;
    varying vec3 vViewPos;
    varying vec3 vLocalPos;

    void main() {
      float u = fract(vUv.x);

      vec3 N = normalize(vNormalView);
      vec3 V = normalize(vViewPos);
      float radial = pow(clamp(abs(dot(N, V)), 0.0, 1.0), ${fresnelPower.toFixed(2)});

      // Smooth traveling light pulses along the orbital ring
      float pulse1 = pow(0.5 + 0.5 * cos((u - uTime * 0.065) * 6.2831853), 5.0);
      float pulse2 = pow(0.5 + 0.5 * cos((u + 0.5 - uTime * 0.045) * 6.2831853), 7.0);

      // Reference color profile: warm orange-gold on the lower-left bend, bright cyan-blue on front & right
      float leftWarmMask = smoothstep(-1.6, -4.9, vLocalPos.x) * smoothstep(0.3, -0.95, vLocalPos.y);
      float rightCyanFlare = smoothstep(2.2, 4.9, vLocalPos.x) * smoothstep(0.4, -0.85, vLocalPos.y);
      float frontVisibility = smoothstep(-2.1, 0.85, vLocalPos.z);

      vec3 deepBlue   = vec3(0.08, 0.46, 0.98);
      vec3 cyanBright = vec3(0.18, 0.88, 1.00);
      vec3 whiteCore  = vec3(0.88, 0.98, 1.00);
      vec3 warmOrange = vec3(1.00, 0.56, 0.14);

      vec3 col = mix(deepBlue, cyanBright, 0.42 + 0.48 * frontVisibility + rightCyanFlare * 0.35 + pulse1 * 0.3);
      col = mix(col, warmOrange, clamp(leftWarmMask * 0.82 + pulse2 * 0.18, 0.0, 0.88));
      ${isCore ? "col = mix(col, whiteCore, 0.32 + 0.48 * (frontVisibility * 0.6 + rightCyanFlare * 0.4 + pulse1 * 0.4));" : ""}

      // Soften gently behind EMERGE'26 center letters so typography pops cleanly
      float backFade = 0.24 + 0.76 * frontVisibility;
      float alpha = radial * backFade * (${intensity.toFixed(3)} + pulse1 * ${(intensity * 0.45).toFixed(3)});

      gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
    }
  `;
}

export default function OrbitalPathway({
  reducedMotion,
  scrollProgressRef,
}: OrbitalPathwayProps) {
  const groupRef = useRef<THREE.Group>(null);

  const { coreGeo, haloGeo, auraGeo, uniforms } = useMemo(() => {
    const controlPts = ORBITAL_CURVE_POINTS.map((p) => new THREE.Vector3(p[0], p[1], p[2]));
    const curve = new THREE.CatmullRomCurve3(controlPts, true, "centripetal", 0.5);

    const core = new THREE.TubeGeometry(curve, 260, 0.024, 14, true);
    const halo = new THREE.TubeGeometry(curve, 260, 0.075, 14, true);
    const aura = new THREE.TubeGeometry(curve, 260, 0.18, 14, true);

    return {
      coreGeo: core,
      haloGeo: halo,
      auraGeo: aura,
      uniforms: { uTime: { value: 0 } },
    };
  }, []);

  const coreFrag = useMemo(() => createOrbitalFragmentShader(0.98, 1.2, true), []);
  const haloFrag = useMemo(() => createOrbitalFragmentShader(0.40, 2.2, false), []);
  const auraFrag = useMemo(() => createOrbitalFragmentShader(0.13, 2.7, false), []);

  useFrame((state) => {
    const t = reducedMotion ? 0 : state.clock.getElapsedTime();
    const scrollP = reducedMotion ? 0 : scrollProgressRef.current;

    uniforms.uTime.value = t;

    if (groupRef.current) {
      const expand = 1 + scrollP * 0.24;
      groupRef.current.scale.set(expand, 1, 1);
      groupRef.current.position.z = -scrollP * 0.35;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh geometry={coreGeo}>
        <shaderMaterial
          uniforms={uniforms}
          vertexShader={ORBITAL_VERTEX_SHADER}
          fragmentShader={coreFrag}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <mesh geometry={haloGeo}>
        <shaderMaterial
          uniforms={uniforms}
          vertexShader={ORBITAL_VERTEX_SHADER}
          fragmentShader={haloFrag}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <mesh geometry={auraGeo}>
        <shaderMaterial
          uniforms={uniforms}
          vertexShader={ORBITAL_VERTEX_SHADER}
          fragmentShader={auraFrag}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}

/**
 * Concentric glowing blue & warm-orange elliptical floor rings at the bottom of the hero,
 * framing SCROLL TO EXPLORE beneath the Sponsor Panel.
 */
export function EllipticalFloorRings({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();
    uniforms.uTime.value = t;
    if (groupRef.current) {
      groupRef.current.rotation.z = Math.sin(t * 0.22) * 0.025;
    }
  });

  const floorRingFragment = `
    uniform float uTime;
    varying vec2 vUv;

    void main() {
      vec2 p = (vUv - 0.5) * 2.0;
      float r = length(p);

      float ring1 = exp(-pow((r - 0.34) / 0.013, 2.0));
      float ring2 = exp(-pow((r - 0.52) / 0.013, 2.0));
      float ring3 = exp(-pow((r - 0.70) / 0.013, 2.0));
      float ring4 = exp(-pow((r - 0.88) / 0.015, 2.0));

      float shimmer = 0.88 + 0.12 * sin(uTime * 1.4 - r * 6.0);
      float edgeFade = 1.0 - smoothstep(0.75, 1.0, r);
      float backFade = smoothstep(-0.9, 0.3, -p.y);

      vec3 cyan   = vec3(0.12, 0.84, 1.00);
      vec3 orange = vec3(1.00, 0.56, 0.14);
      vec3 blue   = vec3(0.12, 0.54, 1.00);

      // Center-front warm orange glow crossing inner rings as in reference image
      float centerWarm = exp(-pow(p.x / 0.48, 2.0));
      vec3 c1 = mix(cyan, orange, 0.45 * centerWarm);
      vec3 c2 = mix(blue, orange, 0.85 * centerWarm);
      vec3 c3 = mix(blue, cyan, 0.55);
      vec3 c4 = blue;

      vec3 col = c1 * ring1 * 0.60 + c2 * ring2 * 0.48 + c3 * ring3 * 0.42 + c4 * ring4 * 0.24;
      float alpha = (ring1 * 0.60 + ring2 * 0.48 + ring3 * 0.42 + ring4 * 0.24) * shimmer * edgeFade * (0.40 + 0.60 * backFade);

      gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.85));
    }
  `;

  return (
    <group
      ref={groupRef}
      position={[0, -3.10, -1.55]}
      rotation={[-Math.PI / 2, 0, 0]}
      scale={[6.8, 2.7, 1]}
    >
      <mesh>
        <planeGeometry args={[2, 2]} />
        <shaderMaterial
          uniforms={uniforms}
          vertexShader={`
            varying vec2 vUv;
            void main() {
              vUv = uv;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
          `}
          fragmentShader={floorRingFragment}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}
