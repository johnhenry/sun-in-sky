import { useEffect, useMemo } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { observerInBody, sceneFrame } from './earthGeometry.js';
import { landTexture } from './landTexture.js';
import { effectiveTilt } from './solar.js';

const RADIUS = 2;
const SUN_DISTANCE = 12;
const COLORS = { Mercury: '#8d8a85', Venus: '#d8b46a', Mars: '#b5502f', Jupiter: '#c39a6b', Saturn: '#d9c38c', Uranus: '#7fc8cf', Neptune: '#3f63c9' };

// Fixed background stars.
const STARS = (() => {
  const positions = new Float32Array(1500 * 3);
  for (let i = 0; i < 1500; i++) {
    const v = new THREE.Vector3().randomDirection().multiplyScalar(60 + Math.random() * 30);
    positions.set([v.x, v.y, v.z], i * 3);
  }
  return positions;
})();

/** Orbit controls that redraw only when the camera moves. */
function Controls() {
  const camera = useThree((s) => s.camera);
  const element = useThree((s) => s.gl.domElement);
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    const controls = new OrbitControls(camera, element);
    controls.minDistance = 3;
    controls.maxDistance = 30;
    const redraw = () => invalidate();
    controls.addEventListener('change', redraw);
    return () => {
      controls.removeEventListener('change', redraw);
      controls.dispose();
    };
  }, [camera, element, invalidate]);
  return null;
}

/** A ring in the XZ plane. */
function Ring({ radius, y = 0, tube = 0.008, color, opacity }) {
  return (
    <mesh position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[radius, tube, 8, 128]} />
      <meshBasicMaterial color={color} transparent opacity={opacity} />
    </mesh>
  );
}

function Planet({ latitude, longitude, tilt, frame, planet, isEarth }) {
  const quaternion = useMemo(() => {
    const basis = new THREE.Matrix4().makeBasis(
      new THREE.Vector3(...frame.x), new THREE.Vector3(...frame.y), new THREE.Vector3(...frame.z),
    );
    return new THREE.Quaternion().setFromRotationMatrix(basis);
  }, [frame]);

  const marker = useMemo(() => {
    const normal = new THREE.Vector3(...observerInBody(latitude));
    return {
      position: normal.clone().multiplyScalar(RADIUS + 0.17),
      quaternion: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal),
    };
  }, [latitude]);

  const texture = useMemo(() => (isEarth ? landTexture() : null), [isEarth]);
  const tropic = effectiveTilt(tilt);
  const circles = [0, tropic, -tropic, 90 - tropic, tropic - 90];

  return (
    <group quaternion={quaternion}>
      {/* Turn the map so the observer's longitude is under the marker. */}
      <mesh rotation={[0, (-longitude * Math.PI) / 180, 0]}>
        <sphereGeometry args={[RADIUS, 64, 64]} />
        <meshStandardMaterial key={texture ? 'map' : 'plain'} map={texture} color={texture ? '#ffffff' : COLORS[planet] ?? '#0d47a1'} roughness={0.85} />
      </mesh>
      {circles.map((lat, i) => (
        <Ring key={i} radius={(RADIUS + 0.01) * Math.cos((lat * Math.PI) / 180)} y={(RADIUS + 0.01) * Math.sin((lat * Math.PI) / 180)}
          color={i === 0 ? '#ff9800' : '#4fc3f7'} opacity={i === 0 ? 0.6 : 0.35} />
      ))}
      {Array.from({ length: 6 }, (_, i) => (
        <mesh key={i} rotation={[0, (i * Math.PI) / 6, 0]}>
          <torusGeometry args={[RADIUS + 0.01, 0.004, 8, 128]} />
          <meshBasicMaterial color="#81c784" transparent opacity={0.2} />
        </mesh>
      ))}
      {/* Spin axis */}
      <mesh>
        <cylinderGeometry args={[0.012, 0.012, RADIUS * 2.8, 8]} />
        <meshBasicMaterial color="#a1a1a8" />
      </mesh>
      <mesh position={marker.position} quaternion={marker.quaternion}>
        <coneGeometry args={[0.12, 0.35, 12]} />
        <meshStandardMaterial color="#b43bd0" emissive="#9c27b0" emissiveIntensity={0.9} />
      </mesh>
    </group>
  );
}

export default function EarthVisualization({ latitude, longitude, tilt, orbit, planet, solarLongitude, declination, hourAngle, referenceFrame }) {
  const frame = useMemo(
    () => sceneFrame({ tilt, longitude: solarLongitude, hourAngle }, referenceFrame),
    [tilt, solarLongitude, hourAngle, referenceFrame],
  );
  const sun = frame.sun.map((v) => v * SUN_DISTANCE);
  const dec = (declination * Math.PI) / 180;

  return (
    <Canvas frameloop="demand" camera={{ position: [3, 3.5, 6.5], fov: 50 }} style={{ background: '#0a0a0a' }}>
      <ambientLight intensity={0.25} />
      <directionalLight position={sun} intensity={2.6} />
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[STARS, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#ffffff" size={0.25} />
      </points>

      <Planet latitude={latitude} longitude={longitude} tilt={tilt} frame={frame} planet={planet} isEarth={orbit === 'earth'} />

      <group position={sun}>
        {[[0.6, 1], [0.85, 0.4], [1.1, 0.2]].map(([radius, opacity]) => (
          <mesh key={radius}>
            <sphereGeometry args={[radius, 32, 32]} />
            <meshBasicMaterial color="#FDB813" transparent={opacity < 1} opacity={opacity} />
          </mesh>
        ))}
      </group>

      {referenceFrame === 'sun-fixed' ? (
        // The orbit, centred on the sun.
        <group position={sun}><Ring radius={SUN_DISTANCE} color="#9e9e9e" opacity={0.35} /></group>
      ) : (
        // The sun's path around the sky today.
        <Ring radius={SUN_DISTANCE * Math.cos(dec)} y={SUN_DISTANCE * Math.sin(dec)} color="#f4d03f" opacity={0.3} />
      )}
      <Controls />
    </Canvas>
  );
}
