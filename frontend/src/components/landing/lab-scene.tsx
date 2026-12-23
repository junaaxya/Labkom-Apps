"use client";

import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Edges, Html, OrthographicCamera } from "@react-three/drei";
import { MathUtils, Vector3, type Group } from "three";

const INK = "#1a1a1a";
const GREEN = "#22c55e";
const TARGET = 10;
const HOME = new Vector3(-4.7, 0, 3.75);
const SCREEN_BY_PHASE = ["#ef4444", "#ef4444", "#eab308", GREEN];
const BUBBLES = ["Monitor mati!", "Laporan diterima", "Diperbaiki", "Siap dipakai"];
const IN_USE = new Set([1, 4, 6, 8, 11]);

const desks = Array.from({ length: 12 }, (_, index) => ({
  index,
  x: ((index % 4) - 1.5) * 2.1,
  z: (Math.floor(index / 4) - 1) * 2.4 - 0.4,
}));

type Vec = [number, number, number];

function Box({ size, position, color, line = 2 }: { size: Vec; position?: Vec; color: string; line?: number }) {
  return (
    <mesh position={position}>
      <boxGeometry args={size} />
      <meshLambertMaterial color={color} />
      <Edges color={INK} lineWidth={line} />
    </mesh>
  );
}

function Desk({ x, z, index, screen, still, bubble }: { x: number; z: number; index: number; screen: string; still: boolean; bubble?: string }) {
  const group = useRef<Group>(null);
  const born = useRef<number | null>(null);
  const hop = useRef(0);

  useFrame(({ clock }, delta) => {
    if (!group.current || still) return;
    born.current ??= clock.elapsedTime;
    const age = clock.elapsedTime - born.current - 0.4 - index * 0.07;
    const t = MathUtils.clamp(age / 0.65, 0, 1);
    const drop = (1 - (1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2)) * 5;
    hop.current = Math.max(0, hop.current - delta * 2.4);
    group.current.position.y = drop + Math.sin(hop.current * Math.PI) * 0.7;
    group.current.visible = t > 0;
  });

  return (
    <group
      ref={group}
      position={[x, 0, z]}
      onPointerOver={() => {
        if (hop.current === 0) hop.current = 1;
      }}
      onClick={() => {
        hop.current = 1;
      }}
    >
      <Box size={[1.6, 0.12, 0.95]} position={[0, 0.78, 0]} color="#ffffff" />
      <Box size={[0.12, 0.72, 0.8]} position={[-0.68, 0.36, 0]} color="#d4c4b5" line={1.5} />
      <Box size={[0.12, 0.72, 0.8]} position={[0.68, 0.36, 0]} color="#d4c4b5" line={1.5} />
      <Box size={[0.14, 0.24, 0.1]} position={[0, 0.94, -0.18]} color={INK} line={1} />
      <Box size={[1.08, 0.7, 0.1]} position={[0, 1.38, -0.18]} color={INK} />
      <mesh position={[0, 1.38, -0.12]}>
        <planeGeometry args={[0.94, 0.56]} />
        <meshBasicMaterial color={screen} toneMapped={false} />
      </mesh>
      <Box size={[0.7, 0.05, 0.22]} position={[0, 0.87, 0.25]} color="#f5ede6" line={1} />
      <Box size={[0.62, 0.1, 0.52]} position={[0, 0.46, 0.85]} color="#f3701e" line={1.5} />
      <Box size={[0.1, 0.42, 0.1]} position={[0, 0.21, 0.85]} color={INK} line={1} />
      {bubble && (
        <Html center position={[0, 2.5, 0]} zIndexRange={[5, 0]} style={{ pointerEvents: "none" }}>
          <div
            key={bubble}
            className="relative animate-in zoom-in-50 slide-in-from-bottom-4 whitespace-nowrap rounded-md border-2 border-dark bg-white px-2 py-1 text-xs sm:px-3 sm:py-1.5 sm:text-sm font-bold text-dark shadow-[3px_3px_0_#1a1a1a] duration-300 motion-reduce:animate-none"
          >
            {bubble}
            <span className="absolute -bottom-[7px] left-1/2 size-3 -translate-x-1/2 rotate-45 border-b-2 border-r-2 border-dark bg-white" />
          </div>
        </Html>
      )}
    </group>
  );
}

function Assistant({ phase, still }: { phase: number; still: boolean }) {
  const group = useRef<Group>(null);
  const body = useRef<Group>(null);
  const target = desks[TARGET];
  const aisle = target.z + 1.4;
  const working = phase === 1 || phase === 2;

  const { corner, stand } = useMemo(
    () => ({ corner: new Vector3(HOME.x, 0, aisle), stand: new Vector3(target.x + 0.75, 0, aisle) }),
    [aisle, target.x],
  );

  useFrame(({ clock }, delta) => {
    if (!group.current || !body.current || still) return;
    const position = group.current.position;
    const inAisle = Math.abs(position.z - aisle) < 0.05;
    const goal = working ? (inAisle ? stand : corner) : inAisle && position.x > HOME.x + 0.05 ? corner : HOME;
    const distance = position.distanceTo(goal);
    const moving = distance > 0.04;
    if (moving) {
      const step = Math.min(distance, Math.min(delta, 0.05) * 3.9);
      const dx = goal.x - position.x;
      const dz = goal.z - position.z;
      position.x += (dx / distance) * step;
      position.z += (dz / distance) * step;
      body.current.rotation.y = MathUtils.damp(body.current.rotation.y, Math.atan2(dx, dz), 12, delta);
    } else {
      body.current.rotation.y = MathUtils.damp(body.current.rotation.y, phase === 2 ? Math.PI : 0.8, 8, delta);
    }
    const pace = moving ? 13 : phase === 2 ? 9 : 2.5;
    body.current.position.y = Math.abs(Math.sin(clock.elapsedTime * pace)) * (moving ? 0.16 : phase === 2 ? 0.1 : 0.03);
    body.current.rotation.z = moving ? Math.sin(clock.elapsedTime * pace) * 0.09 : 0;
  });

  return (
    <group ref={group} position={still && working ? stand : HOME}>
      <group ref={body} rotation={[0, 0.8, 0]}>
        <Box size={[0.17, 0.4, 0.2]} position={[-0.13, 0.2, 0]} color={INK} line={1} />
        <Box size={[0.17, 0.4, 0.2]} position={[0.13, 0.2, 0]} color={INK} line={1} />
        <Box size={[0.56, 0.66, 0.36]} position={[0, 0.73, 0]} color="#f3701e" />
        <Box size={[0.15, 0.52, 0.2]} position={[-0.37, 0.76, 0]} color="#f3701e" line={1.5} />
        <Box size={[0.15, 0.52, 0.2]} position={[0.37, 0.76, 0]} color="#f3701e" line={1.5} />
        <Box size={[0.46, 0.44, 0.42]} position={[0, 1.3, 0]} color="#e0ac84" />
        <Box size={[0.52, 0.17, 0.48]} position={[0, 1.57, -0.02]} color={INK} line={1} />
        <Box size={[0.06, 0.08, 0.02]} position={[-0.1, 1.32, 0.215]} color={INK} line={1} />
        <Box size={[0.06, 0.08, 0.02]} position={[0.1, 1.32, 0.215]} color={INK} line={1} />
      </group>
    </group>
  );
}

function Room({ phase, still }: { phase: number; still: boolean }) {
  const room = useRef<Group>(null);
  const { width, height } = useThree((state) => state.size);

  useFrame(({ pointer }, delta) => {
    if (!room.current || still) return;
    room.current.rotation.y = MathUtils.damp(room.current.rotation.y, pointer.x * 0.12, 4, delta);
    room.current.rotation.x = MathUtils.damp(room.current.rotation.x, -pointer.y * 0.04, 4, delta);
  });

  return (
    <>
      <OrthographicCamera
        makeDefault
        position={[20, 18, 20]}
        zoom={Math.min(width / 14.8, height / 10.6)}
        near={0.1}
        far={100}
        onUpdate={(camera) => camera.lookAt(0, 0.7, 0)}
      />
      <ambientLight intensity={1.9} />
      <directionalLight position={[6, 12, 9]} intensity={1.9} />
      <group ref={room}>
        <Box size={[11, 0.4, 9]} position={[0, -0.2, 0]} color="#4b607f" line={3} />
        <Box size={[0.25, 2.6, 9]} position={[-5.6, 0.9, 0]} color="#f5ede6" line={3} />
        <Box size={[11.25, 2.6, 0.25]} position={[-0.1, 0.9, -4.6]} color="#f5ede6" line={3} />
        <Box size={[4.4, 1.35, 0.1]} position={[0, 1.2, -4.42]} color="#ffffff" />
        <Box size={[2.2, 0.08, 0.02]} position={[-0.7, 1.45, -4.35]} color="#4b607f" line={1} />
        <Box size={[1.5, 0.08, 0.02]} position={[-1.05, 1.15, -4.35]} color="#f3701e" line={1} />
        <Box size={[0.1, 2, 1.4]} position={[-5.44, 1, 2.6]} color="#f3701e" />
        {desks.map((desk) => (
          <Desk
            key={desk.index}
            {...desk}
            still={still}
            screen={desk.index === TARGET ? SCREEN_BY_PHASE[phase] : IN_USE.has(desk.index) ? "#9fc3ee" : GREEN}
            bubble={desk.index === TARGET ? BUBBLES[phase] : undefined}
          />
        ))}
        <Assistant phase={phase} still={still} />
      </group>
    </>
  );
}

export default function LabScene({ phase, still, visible }: { phase: number; still: boolean; visible: boolean }) {
  const [ready, setReady] = useState(false);
  return (
    <Canvas
      aria-hidden="true"
      flat
      dpr={[1, 1.75]}
      frameloop={still ? "demand" : visible ? "always" : "never"}
      onCreated={() => setReady(true)}
      className={`transition-opacity duration-300 ${ready ? "opacity-100" : "opacity-0"}`}
      style={{ touchAction: "pan-y" }}
    >
      <Room phase={phase} still={still} />
    </Canvas>
  );
}
