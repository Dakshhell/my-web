/* eslint-disable react-hooks/immutability -- three.js objects are intentionally mutated in frame loops */
import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

function seededRandom(seed) {
  let value = seed;
  return () => {
    value = (value * 9301 + 49297) % 233280;
    return value / 233280;
  };
}

function easeInOutCubic(x) {
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function createRoundedRectShape(width, height, radius) {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  const r = Math.min(radius, width / 2, height / 2);

  shape.moveTo(x + r, y);
  shape.lineTo(x + width - r, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + r);
  shape.lineTo(x + width, y + height - r);
  shape.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  shape.lineTo(x + r, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);
  return shape;
}

function RoundedExtrusion({ size, radius, position = [0, 0, 0], children }) {
  const [width, height, depth] = size;
  const geometry = useMemo(() => {
    const shape = createRoundedRectShape(width, height, radius);
    const extrude = new THREE.ExtrudeGeometry(shape, {
      depth,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.022,
      bevelThickness: 0.022,
      curveSegments: 18,
    });
    extrude.center();
    extrude.computeVertexNormals();
    return extrude;
  }, [width, height, depth, radius]);

  return (
    <mesh geometry={geometry} position={position}>
      {children}
    </mesh>
  );
}

function makeShadowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const context = canvas.getContext('2d');
  const gradient = context.createRadialGradient(128, 128, 8, 128, 128, 120);
  gradient.addColorStop(0, 'rgba(2, 12, 20, 0.72)');
  gradient.addColorStop(0.48, 'rgba(2, 12, 20, 0.28)');
  gradient.addColorStop(1, 'rgba(2, 12, 20, 0)');
  context.fillStyle = gradient;
  context.fillRect(0, 0, 256, 256);
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function makeSheenTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const context = canvas.getContext('2d');
  const gradient = context.createLinearGradient(0, 512, 512, 0);
  gradient.addColorStop(0, 'rgba(255, 255, 255, 0)');
  gradient.addColorStop(0.34, 'rgba(255, 255, 255, 0)');
  gradient.addColorStop(0.45, 'rgba(255, 255, 255, 0.42)');
  gradient.addColorStop(0.52, 'rgba(255, 255, 255, 0.1)');
  gradient.addColorStop(0.6, 'rgba(255, 255, 255, 0)');
  gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
  context.fillStyle = gradient;
  context.fillRect(0, 0, 512, 512);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function GoldParticles({ count = 34, compact = false }) {
  const points = useRef(null);
  const positions = useMemo(() => {
    const random = seededRandom(42);
    const array = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      array[i * 3] = (random() - 0.5) * 7.2;
      array[i * 3 + 1] = (random() - 0.5) * 5.6;
      array[i * 3 + 2] = (random() - 0.5) * 3.2 - 0.4;
    }
    return array;
  }, [count]);

  useFrame((state) => {
    if (!points.current) return;
    points.current.rotation.y = state.clock.elapsedTime * 0.035;
    points.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.12) * 0.04;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#d8bc7f"
        size={compact ? 0.022 : 0.028}
        sizeAttenuation
        transparent
        opacity={compact ? 0.45 : 0.62}
        depthWrite={false}
      />
    </points>
  );
}

function ShadowPlane() {
  const texture = useMemo(() => makeShadowTexture(), []);
  return (
    <mesh position={[0.2, -1.92, -0.4]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[6.2, 3.9]} />
      <meshBasicMaterial
        map={texture}
        transparent
        opacity={0.72}
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  );
}

function CameraRig({ compact = false }) {
  const { camera } = useThree();

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const targetX =
      state.pointer.x * (compact ? 0.1 : 0.2) + Math.sin(t * 0.21) * 0.035;
    const targetY =
      -state.pointer.y * (compact ? 0.06 : 0.13) + Math.cos(t * 0.17) * 0.03;
    const targetZ = 7.1 + Math.sin(t * 0.15) * 0.055;

    camera.position.x = THREE.MathUtils.damp(camera.position.x, targetX, 2.2, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, targetY, 2.2, delta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, targetZ, 2, delta);
    camera.lookAt(0, 0, 0);
  });

  return null;
}

function LogoPlaque({ compact = false }) {
  const group = useRef(null);
  const texture = useLoader(THREE.TextureLoader, '/images/ca-india-logo.png');
  const sheenTexture = useMemo(() => makeSheenTexture(), []);
  const scrollPosition = useRef(0);
  const hoverTarget = useRef(0);
  const hoverValue = useRef(0);
  const pulse = useRef(0);
  const introScale = useRef(0.72);
  const spin = useRef({ base: 0, startedAt: null, nextAt: 11.5 });

  useEffect(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = compact ? 4 : 8;
    texture.needsUpdate = true;
  }, [texture, compact]);

  useEffect(() => {
    if (!group.current) return;
    group.current.rotation.y = -0.55;
    group.current.scale.setScalar(0.72);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const denominator = Math.max(window.innerHeight, 1);
      scrollPosition.current = Math.max(
        -0.25,
        Math.min(1.2, window.scrollY / denominator),
      );
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useFrame((state, delta) => {
    if (!group.current) return;

    const t = state.clock.elapsedTime;
    const scroll = scrollPosition.current;

    introScale.current = THREE.MathUtils.damp(introScale.current, 1, 2.8, delta);
    hoverValue.current = THREE.MathUtils.damp(
      hoverValue.current,
      hoverTarget.current,
      5,
      delta,
    );
    pulse.current *= Math.exp(-4.2 * delta);

    const interactionScale =
      introScale.current * (1 + hoverValue.current * 0.014 + pulse.current * 0.022);
    group.current.scale.setScalar(interactionScale);

    if (!spin.current.startedAt && t >= spin.current.nextAt) {
      spin.current.startedAt = t;
    }

    let extraSpin = 0;
    if (spin.current.startedAt) {
      const progress = Math.min((t - spin.current.startedAt) / 4.6, 1);
      extraSpin = easeInOutCubic(progress) * Math.PI * 2;
      if (progress >= 1) {
        spin.current.base += Math.PI * 2;
        spin.current.startedAt = null;
        spin.current.nextAt = t + 19;
        extraSpin = 0;
      }
    }

    const pointerX = state.pointer.x;
    const pointerY = state.pointer.y;
    const sway = Math.sin(t * 0.42);
    const targetY =
      spin.current.base +
      extraSpin -
      0.04 +
      pointerX * (compact ? 0.16 : 0.34) +
      sway * 0.055 -
      scroll * 0.08;
    const targetX =
      0.02 -
      pointerY * (compact ? 0.1 : 0.2) +
      Math.sin(t * 0.31) * 0.025 +
      scroll * 0.05;
    const targetZ = Math.sin(t * 0.25) * 0.014;

    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      targetY,
      2.7,
      delta,
    );
    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      targetX,
      2.5,
      delta,
    );
    group.current.rotation.z = THREE.MathUtils.damp(
      group.current.rotation.z,
      targetZ,
      2,
      delta,
    );

    group.current.position.y =
      0.04 + Math.sin(t * 0.7) * 0.065 + scroll * 0.16;
    group.current.position.x = Math.sin(t * 0.38) * 0.018;
    group.current.position.z = -scroll * 0.18;
  });

  return (
    <group
      ref={group}
      position={[0, 0.04, 0]}
      onPointerOver={(event) => {
        event.stopPropagation();
        hoverTarget.current = 1;
      }}
      onPointerOut={() => {
        hoverTarget.current = 0;
      }}
      onPointerDown={() => {
        pulse.current = 1;
      }}
    >
      <RoundedExtrusion size={[3.34, 3.34, 0.12]} radius={0.24} position={[0, 0, -0.28]}>
        <meshStandardMaterial color="#071f33" roughness={0.46} metalness={0.22} />
      </RoundedExtrusion>

      <RoundedExtrusion size={[3.22, 3.22, 0.1]} radius={0.22} position={[0, 0, -0.17]}>
        <meshStandardMaterial color="#c6a45c" roughness={0.28} metalness={0.72} />
      </RoundedExtrusion>

      <RoundedExtrusion size={[3.08, 3.08, 0.16]} radius={0.2}>
        <meshPhysicalMaterial
          color="#ffffff"
          roughness={0.32}
          metalness={0.04}
          clearcoat={1}
          clearcoatRoughness={0.16}
          envMapIntensity={0.8}
        />
      </RoundedExtrusion>

      <mesh position={[0, 0, 0.118]}>
        <planeGeometry args={[2.56, 2.56]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>

      <mesh position={[0, 0, 0.124]}>
        <planeGeometry args={[3.02, 3.02]} />
        <meshBasicMaterial
          map={sheenTexture}
          transparent
          opacity={0.16}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </mesh>

      <mesh position={[0, -1.2, 0.119]}>
        <boxGeometry args={[0.56, 0.012, 0.008]} />
        <meshBasicMaterial color="#c6a45c" />
      </mesh>

      <RoundedExtrusion size={[2.94, 2.94, 0.02]} radius={0.12} position={[0, 0, -0.374]}>
        <meshPhysicalMaterial
          color="#ffffff"
          roughness={0.34}
          metalness={0.03}
          clearcoat={1}
          clearcoatRoughness={0.2}
          envMapIntensity={0.55}
        />
      </RoundedExtrusion>

      <mesh position={[0, 0, -0.414]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[2.56, 2.56]} />
        <meshStandardMaterial
          map={texture}
          roughness={0.48}
          metalness={0.02}
          envMapIntensity={0.55}
        />
      </mesh>

      <mesh position={[0, -1.2, -0.415]} rotation={[0, Math.PI, 0]}>
        <boxGeometry args={[0.56, 0.012, 0.008]} />
        <meshBasicMaterial color="#c6a45c" />
      </mesh>

      {[
        [-1.33, 1.33],
        [1.33, 1.33],
        [-1.33, -1.33],
        [1.33, -1.33],
      ].map(([x, y]) => (
        <mesh
          key={`${x}-${y}`}
          position={[x, y, 0.107]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <cylinderGeometry args={[0.034, 0.034, 0.018, 20]} />
          <meshStandardMaterial
            color="#dcc38b"
            roughness={0.24}
            metalness={0.9}
            envMapIntensity={1.1}
          />
        </mesh>
      ))}

      {[
        [-1.33, 1.33],
        [1.33, 1.33],
        [-1.33, -1.33],
        [1.33, -1.33],
      ].map(([x, y]) => (
        <mesh
          key={`back-${x}-${y}`}
          position={[x, y, -0.414]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <cylinderGeometry args={[0.034, 0.034, 0.018, 20]} />
          <meshStandardMaterial
            color="#dcc38b"
            roughness={0.24}
            metalness={0.9}
            envMapIntensity={1.1}
          />
        </mesh>
      ))}

      <mesh rotation={[Math.PI / 2.3, 0.32, 0]} position={[0, 0.02, -0.72]}>
        <torusGeometry args={[2.18, 0.007, 12, 160]} />
        <meshBasicMaterial color="#c6a45c" transparent opacity={0.32} />
      </mesh>

      <mesh rotation={[Math.PI / 1.9, -0.55, 0]} position={[0, 0.02, -1.05]}>
        <torusGeometry args={[2.56, 0.005, 12, 160]} />
        <meshBasicMaterial color="#6ea7c7" transparent opacity={0.16} />
      </mesh>
    </group>
  );
}

export default function LogoCanvas({ compact = false }) {
  const wrapRef = useRef(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const element = wrapRef.current;
    if (!element || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '140px 0px' },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={wrapRef}
      className="logo-canvas-wrap"
      aria-label="Animated 3D CA India logo"
      role="img"
    >
      <Canvas
        frameloop={inView ? 'always' : 'never'}
        dpr={[1, compact ? 1.25 : 1.8]}
        camera={{ position: [0, 0, 7.1], fov: 32 }}
        gl={{
          antialias: !compact,
          alpha: true,
          powerPreference: compact ? 'low-power' : 'high-performance',
        }}
        onCreated={({ gl, scene }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.05;

          const pmrem = new THREE.PMREMGenerator(gl);
          const room = new RoomEnvironment();
          const environment = pmrem.fromScene(room, 0.04);
          scene.environment = environment.texture;
          room.dispose?.();
          pmrem.dispose();
        }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.72} />
          <hemisphereLight args={['#dceaf5', '#07131f', 0.5]} />
          <directionalLight position={[4.5, 5.5, 5]} intensity={2.7} />
          <directionalLight position={[-5, -1, 3]} intensity={0.65} color="#6ea7c7" />
          <pointLight
            position={[-2.5, 1.5, 3]}
            intensity={compact ? 4 : 7}
            color="#d8bc7f"
            distance={9}
          />
          <pointLight position={[2.5, -2, 2.4]} intensity={1.4} color="#ffffff" />
          <LogoPlaque compact={compact} />
          <GoldParticles count={compact ? 14 : 38} compact={compact} />
          <ShadowPlane />
          <CameraRig compact={compact} />
        </Suspense>
      </Canvas>
    </div>
  );
}
