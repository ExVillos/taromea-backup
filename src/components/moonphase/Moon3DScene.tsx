import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

const LUNAR_CYCLE = 29.53058867;

interface MoonSphereProps {
  phaseDay: number;
}

function MoonSphere({ phaseDay }: MoonSphereProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  // Procedural moon texture
  const moonTexture = useMemo(() => {
    const size = 512;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d')!;

    // Base color - warm grey
    ctx.fillStyle = '#b8b0a8';
    ctx.fillRect(0, 0, size, size);

    // Craters
    const rng = (seed: number) => {
      let s = seed;
      return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
    };
    const rand = rng(42);

    for (let i = 0; i < 120; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const r = rand() * 28 + 4;
      const brightness = rand() * 30 - 15;
      const grey = Math.round(160 + brightness);
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = `rgb(${grey}, ${grey - 5}, ${grey - 10})`;
      ctx.fill();

      // Crater rim highlight
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(200, 195, 185, ${rand() * 0.3 + 0.1})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Maria (dark patches)
    for (let i = 0; i < 8; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const r = rand() * 60 + 30;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(100, 95, 88, ${rand() * 0.25 + 0.1})`;
      ctx.fill();
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }, []);

  // Sun angle based on phase day
  const sunAngle = (phaseDay / LUNAR_CYCLE) * Math.PI * 2;

  // Slow auto-rotation
  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.03;
    }
  });

  return (
    <>
      <ambientLight intensity={0.04} color="#8090b0" />
      <directionalLight
        position={[
          Math.sin(sunAngle) * 5,
          0.5,
          Math.cos(sunAngle) * 5,
        ]}
        intensity={1.8}
        color="#fffbe6"
      />
      <mesh ref={meshRef}>
        <sphereGeometry args={[1.3, 64, 64]} />
        <meshStandardMaterial
          map={moonTexture}
          roughness={0.95}
          metalness={0.0}
        />
      </mesh>
    </>
  );
}

interface Moon3DSceneProps {
  phaseDay: number;
}

export function Moon3DScene({ phaseDay }: Moon3DSceneProps) {
  return (
    <div className="w-full h-[280px] relative rounded-xl overflow-hidden">
      <Canvas
        camera={{ position: [0, 0, 4.2], fov: 40 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <MoonSphere phaseDay={phaseDay} />
        <Stars
          radius={80}
          depth={60}
          count={1500}
          factor={3}
          saturation={0.1}
          fade
          speed={0.3}
        />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 2 - 0.4}
          maxPolarAngle={Math.PI / 2 + 0.4}
          minAzimuthAngle={-0.5}
          maxAzimuthAngle={0.5}
        />
      </Canvas>
    </div>
  );
}
