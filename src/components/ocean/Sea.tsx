"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { RoundedBox, useTexture } from "@react-three/drei";
import * as THREE from "three";
import { Component, Suspense, useEffect, useMemo, useRef, type ReactNode } from "react";
import { type SeaState, placement } from "./geometry";
import { cardVertex, cardFragment, surfaceVertex, surfaceFragment } from "./shaders";
type Props = {
  state: React.RefObject<SeaState>;
  onReady: (ready: boolean) => void;
  active: boolean;
  poster: string;
};
function Underlay({ state, onReady, poster }: Props) {
  const [scene, print] = useTexture([poster, "/art/back.webp"]);
  const gl = useThree((s) => s.gl);
  const small = useThree((s) => s.size.width < 760);
  const refs = useRef<THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>[]>([]);
  const surface = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(() => {
    const printTex = { value: print },
      t = { value: 0 },
      water = { value: 0 };
    return {
      surface: {
        t,
        printTex,
        sceneTex: { value: scene },
        imageSize: { value: new THREE.Vector2(scene.width, scene.height) },
        size: { value: new THREE.Vector2() },
        birth: { value: -1 },
        aperture: { value: 0 },
        progress: { value: 0 },
        waterLine: { value: 0.235 },
        cards: { value: [new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4()] },
        pointer: { value: new THREE.Vector2() },
        touch: { value: new THREE.Vector3() },
      },
      cards: [0, 1, 2].map(() => ({
        printTex,
        t,
        water,
        hover: { value: 0 },
        rise: { value: 0 },
        alpha: { value: 0 },
      })),
    };
  }, [scene, print]);
  useEffect(() => {
    const canvas = gl.domElement;
    const lost = () => onReady(false);
    canvas.addEventListener("webglcontextlost", lost);
    const ready = requestAnimationFrame(() => onReady(true));
    return () => {
      cancelAnimationFrame(ready);
      canvas.removeEventListener("webglcontextlost", lost);
    };
  }, [gl, onReady]);
  useFrame(({ size: { width: w, height: h } }, dt) => {
    if (!surface.current) return;
    const s = state.current,
      bg = surface.current.uniforms;
    bg.size.value.set(w, h);
    bg.t.value += Math.min(dt, 0.08);
    const t = bg.t.value;
    bg.birth.value = s.birth;
    bg.aperture.value = s.aperture;
    bg.progress.value = s.progress;
    bg.waterLine.value = 1 - placement(1, w, h, 1).water / h;
    bg.pointer.value.x += (s.mouseX - bg.pointer.value.x) * 0.05;
    bg.pointer.value.y += (s.mouseY - bg.pointer.value.y) * 0.05;
    bg.touch.value.set(s.tapX, s.tapY, (performance.now() - s.tapTime) / 1000);
    refs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const p = placement(i, w, h, s.progress);
      mesh.visible = p.opacity > 0;
      const c = mesh.material.uniforms;
      c.hover.value = THREE.MathUtils.damp(c.hover.value, s.hover === i ? 1 : 0, 9, dt);
      const lift = c.hover.value,
        subdue = s.selected !== -1 && s.selected !== i;
      const y = h / 2 - p.y + p.rise * (Math.sin(t * 0.94 + i * 2) * p.w * 0.019 + lift * p.w * 0.08);
      mesh.position.set(p.x - w / 2, y, i === 1 ? 4 : 0);
      mesh.scale.set(p.w, p.h, p.w);
      mesh.rotation.set(
        (p.rise - 1) * 0.83 + 0.026 * Math.sin(t + i),
        (0.073 + 0.036 * Math.sin(t + i * 0.9)) * (i - 1) + 0.12 * lift,
        (-p.angle * Math.PI) / 180,
      );
      c.alpha.value = THREE.MathUtils.damp(
        c.alpha.value,
        s.selected === i ? 0 : p.opacity * (subdue ? 0.33 : 1),
        18,
        dt,
      );
      c.water.value = h / 2 - p.water;
      c.rise.value = p.rise;
      c.t.value = t;
      bg.cards.value[i].set(p.x, h / 2 + y, p.w, p.angle);
    });
  });
  return (
    <>
      <mesh renderOrder={-1} frustumCulled={false}>
        <planeGeometry args={[2, 2]} />
        <shaderMaterial
          ref={surface}
          vertexShader={surfaceVertex}
          fragmentShader={surfaceFragment}
          uniforms={uniforms.surface}
          depthTest={false}
          depthWrite={false}
        />
      </mesh>
      {[0, 1, 2].map((i) => (
        <RoundedBox
          key={i}
          ref={(node) => {
            if (node) refs.current[i] = node as (typeof refs.current)[number];
          }}
          args={[1, 1, 0.023]}
          radius={0.01}
          smoothness={small ? 1 : 3}
          bevelSegments={small ? 2 : 4}
        >
          <shaderMaterial
            vertexShader={cardVertex}
            fragmentShader={cardFragment}
            uniforms={uniforms.cards[i]}
            transparent
          />
        </RoundedBox>
      ))}
    </>
  );
}
class Boundary extends Component<{ children: ReactNode; fail: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.fail();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
export default function Sea(props: Props) {
  return (
    <Boundary fail={() => props.onReady(false)}>
      <Canvas
        orthographic
        camera={{ position: [0, 0, 1000], near: 0.1, far: 2100, zoom: 1 }}
        dpr={[1, 1.45]}
        frameloop={props.active ? "always" : "never"}
        gl={{ antialias: true, alpha: false, powerPreference: "low-power" }}
      >
        <Suspense fallback={null}>
          <Underlay {...props} />
        </Suspense>
      </Canvas>
    </Boundary>
  );
}
