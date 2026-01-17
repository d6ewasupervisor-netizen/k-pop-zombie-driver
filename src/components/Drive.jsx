import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Box, useTexture, PerspectiveCamera, Cylinder, Sphere } from '@react-three/drei';
import { Physics } from '@react-three/cannon';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { Vector3, BufferGeometry, Float32BufferAttribute, Matrix4 } from 'three';
import { useNavigate } from 'react-router-dom';
import storage from '../utils/storage';
import { vehicles } from '../data/vehicles';
import { routeMilestones, weatherEffects, maneuverChallenges } from '../data/route';
import EventModal from './EventModal';

const ROAD_WIDTH = 10;
const ROAD_SEGMENT_LENGTH = 100;
const FOG_COLOR = 0x87CEEB;
const EVENT_INTERVAL = 20;
const TERRAIN_SIZE = 1000;
const TERRAIN_SEGMENTS = 128;

function ProceduralTerrain({ currentCity }) {
  const amplitude = currentCity.desc.includes('hills') || currentCity.desc.includes('passes') ? 5 : currentCity.desc.includes('flats') ? 1 : 3;

  const geometry = useMemo(() => {
    const geo = new BufferGeometry();
    const positions = [];
    const indices = [];
    const uv = [];

    for (let z = 0; z <= TERRAIN_SEGMENTS; z++) {
      for (let x = 0; x <= TERRAIN_SEGMENTS; x++) {
        const xPos = (x / TERRAIN_SEGMENTS - 0.5) * TERRAIN_SIZE;
        const zPos = (z / TERRAIN_SEGMENTS - 0.5) * TERRAIN_SIZE;
        const yPos = Math.sin(xPos * 0.05) * Math.cos(zPos * 0.03) * amplitude + Math.sin(xPos * 0.1 + zPos * 0.1) * (amplitude / 2);
        positions.push(xPos, yPos, zPos);
        uv.push(x / TERRAIN_SEGMENTS, z / TERRAIN_SEGMENTS);
      }
    }

    for (let z = 0; z < TERRAIN_SEGMENTS; z++) {
      for (let x = 0; x < TERRAIN_SEGMENTS; x++) {
        const a = x + z * (TERRAIN_SEGMENTS + 1);
        const b = x + (z + 1) * (TERRAIN_SEGMENTS + 1);
        const c = (x + 1) + (z + 1) * (TERRAIN_SEGMENTS + 1);
        const d = (x + 1) + z * (TERRAIN_SEGMENTS + 1);
        indices.push(a, b, d);
        indices.push(b, c, d);
      }
    }

    geo.setAttribute('position', new Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new Float32BufferAttribute(uv, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }, [currentCity, amplitude]);

  return (
    <mesh geometry={geometry} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <meshStandardMaterial color="green" />
    </mesh>
  );
}

function InstancedTrees({ count = 50, currentCity }) {
  const meshRef = useRef();
  const scaleVariation = currentCity.desc.includes('city') ? 0.5 : 2;

  useEffect(() => {
    if (!meshRef.current) return;
    const mesh = meshRef.current;
    for (let i = 0; i < count; i++) {
      const matrix = new Matrix4();
      const x = (Math.random() - 0.5) * TERRAIN_SIZE;
      const z = (Math.random() - 0.5) * TERRAIN_SIZE;
      const y = Math.sin(x * 0.05) * Math.cos(z * 0.03) * 5 + 0.5;
      matrix.setPosition(x, y, z);
      matrix.scale(new Vector3(1, Math.random() * scaleVariation + 1, 1));
      mesh.setMatrixAt(i, matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, [count, currentCity, scaleVariation]);

  return (
    <instancedMesh ref={meshRef} args={[null, null, count]}>
      <cylinderGeometry args={[0.2, 0.5, 3, 16, 4]} />
      <meshStandardMaterial color="brown" />
    </instancedMesh>
  );
}

function PinkBugBeast({ position, rotation, color }) {
  return (
    <group position={position} rotation={rotation}>
      <Sphere args={[1.5, 32, 32]} position={[0, 0.8, 0]} scale={[1.2, 0.8, 1.8]}>
        <meshStandardMaterial color={color} />
      </Sphere>
      <Box args={[1.8, 0.8, 1.5]} position={[0, 1.2, 0]}>
        <meshStandardMaterial color={color} />
      </Box>
      <Box args={[2.0, 0.3, 0.4]} position={[0, 0.6, 1.8]}>
        <meshStandardMaterial color="black" />
      </Box>
      <Box args={[2.0, 0.3, 0.4]} position={[0, 0.6, -1.8]}>
        <meshStandardMaterial color="black" />
      </Box>
      <Box args={[1.9, 1.0, 0.1]} position={[0, 1.4, 1.0]} rotation={[Math.PI / 6, 0, 0]}>
        <meshStandardMaterial color="#add8e6" transparent opacity={0.6} />
      </Box>
      {[[-1.0, 1.2], [1.0, 1.2], [-1.0, -1.2], [1.0, -1.2]].map((pos, i) => (
        <group key={i} position={[pos[0], 0.6, pos[1]]}>
          <Cylinder args={[0.5, 0.5, 0.8, 32, 4]} rotation={[Math.PI / 2, 0, 0]}>
            <meshStandardMaterial color="black" />
          </Cylinder>
          <Cylinder args={[0.1, 0, 0.4, 8, 1]} rotation={[0, 0, Math.PI / 4]}>
            <meshStandardMaterial color="silver" />
          </Cylinder>
        </group>
      ))}
      <Sphere args={[0.15, 32, 32]} position={[0.8, 0.8, 1.8]}>
        <meshStandardMaterial color="yellow" />
      </Sphere>
      <Sphere args={[0.15, 32, 32]} position={[-0.8, 0.8, 1.8]}>
        <meshStandardMaterial color="yellow" />
      </Sphere>
      <Box args={[0.4, 0.6, 0.1]} position={[1.1, 1.0, 0]}>
        <meshStandardMaterial color="gray" />
      </Box>
      <Box args={[0.4, 0.6, 0.1]} position={[-1.1, 1.0, 0]}>
        <meshStandardMaterial color="gray" />
      </Box>
      <Cylinder args={[0.1, 0.1, 1.5, 16, 2]} position={[0.5, 1.2, 1.6]} rotation={[0, Math.PI / 6, 0]}>
        <meshStandardMaterial color="black" />
      </Cylinder>
      <Cylinder args={[0.1, 0.1, 1.5, 16, 2]} position={[-0.5, 1.2, 1.6]} rotation={[0, -Math.PI / 6, 0]}>
        <meshStandardMaterial color="black" />
      </Cylinder>
    </group>
  );
}

function RoadSegment({ position }) {
  return (
    <Box position={position} args={[ROAD_WIDTH, 0.1, ROAD_SEGMENT_LENGTH]} receiveShadow>
      <meshStandardMaterial color="#333333" />
    </Box>
  );
}

function DrivingScene({ onMileageUpdate, vehicleColor, isDriving, currentWeather, currentCity }) {
  const [vehiclePos, setVehiclePos] = useState(new Vector3(0, 2, 0));
  const [roadSegments, setRoadSegments] = useState([]);
  const [touchStart, setTouchStart] = useState(null);
  const speedRef = useRef(0);
  const steeringRef = useRef(0);
  const cameraRef = useRef();

  useEffect(() => {
    setRoadSegments([
      { id: 1, z: 0 }, 
      { id: 2, z: -ROAD_SEGMENT_LENGTH }, 
      { id: 3, z: -ROAD_SEGMENT_LENGTH * 2 }
    ]);
  }, []);

  useFrame((state, delta) => {
    if (!isDriving) return;

    const newZ = vehiclePos.z - speedRef.current * delta * 10;
    setVehiclePos(new Vector3(vehiclePos.x + steeringRef.current * delta * 5, 2, newZ));

    onMileageUpdate(Math.abs(speedRef.current) * delta * 0.1);

    if (cameraRef.current) {
      const targetPos = new Vector3(vehiclePos.x, vehiclePos.y + 5, vehiclePos.z + 10);
      cameraRef.current.position.lerp(targetPos, 0.1);
      cameraRef.current.lookAt(vehiclePos);
    }

    const farthestZ = roadSegments.length > 0 ? roadSegments[roadSegments.length - 1].z - ROAD_SEGMENT_LENGTH : 0;
    if (vehiclePos.z < farthestZ - ROAD_SEGMENT_LENGTH * 2) {
      const newZ = farthestZ - ROAD_SEGMENT_LENGTH;
      setRoadSegments((prev) => [...prev, { id: Date.now(), z: newZ }]);
    }

    setRoadSegments((prev) => prev.filter((seg) => vehiclePos.z > seg.z - ROAD_SEGMENT_LENGTH * 3));
  });

  const handleTouchStart = (e) => {
    if (!isDriving || e.touches.length === 0) return;
    setTouchStart({ x: e.touches[0].clientX, y: e.touches[0].clientY });
  };

  const handleTouchMove = (e) => {
    if (!touchStart || !isDriving || e.touches.length === 0) return;
    const dx = e.touches[0].clientX - touchStart.x;
    const dy = e.touches[0].clientY - touchStart.y;
    steeringRef.current = Math.max(-0.5, Math.min(0.5, dx * 0.01));
    speedRef.current = dy < 0 ? Math.min(10, Math.abs(dy) * 0.1) : 0;
    setTouchStart({ x: e.touches[0].clientX, y: e.touches[0].clientY });
  };

  const handleTouchEnd = () => {
    setTouchStart(null);
    speedRef.current = 0;
    steeringRef.current = 0;
  };

  useEffect(() => {
    const canvas = document.querySelector('canvas');
    if (canvas) {
      canvas.addEventListener('touchstart', handleTouchStart);
      canvas.addEventListener('touchmove', handleTouchMove);
      canvas.addEventListener('touchend', handleTouchEnd);
    }
    return () => {
      if (canvas) {
        canvas.removeEventListener('touchstart', handleTouchStart);
        canvas.removeEventListener('touchmove', handleTouchMove);
        canvas.removeEventListener('touchend', handleTouchEnd);
      }
    };
  }, [isDriving, touchStart]);

  // Keyboard controls for desktop
  useEffect(() => {
    if (!isDriving) return;

    const keys = { ArrowLeft: false, ArrowRight: false, Enter: false, Space: false };
    
    const updateSteering = () => {
      if (keys.ArrowLeft && keys.ArrowRight) {
        steeringRef.current = 0;
      } else if (keys.ArrowLeft) {
        steeringRef.current = -0.5;
      } else if (keys.ArrowRight) {
        steeringRef.current = 0.5;
      } else {
        steeringRef.current = 0;
      }
    };

    const updateSpeed = () => {
      // Brake overrides gas
      if (keys.Space) {
        speedRef.current = 0;
      } else if (keys.Enter) {
        speedRef.current = 10;
      } else {
        speedRef.current = 0;
      }
    };
    
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        keys.ArrowLeft = true;
        updateSteering();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        keys.ArrowRight = true;
        updateSteering();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        keys.Enter = true;
        updateSpeed();
      } else if (e.key === ' ') {
        e.preventDefault();
        keys.Space = true;
        updateSpeed();
      }
    };

    const handleKeyUp = (e) => {
      if (e.key === 'ArrowLeft') {
        keys.ArrowLeft = false;
        updateSteering();
      } else if (e.key === 'ArrowRight') {
        keys.ArrowRight = false;
        updateSteering();
      } else if (e.key === 'Enter') {
        keys.Enter = false;
        updateSpeed();
      } else if (e.key === ' ') {
        keys.Space = false;
        updateSpeed();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      // Reset controls when unmounting
      steeringRef.current = 0;
      speedRef.current = 0;
    };
  }, [isDriving]);

  const fogDensity = currentWeather.physics?.visibility ? currentWeather.physics.visibility * 500 : 500;

  return (
    <Physics gravity={[0, -30, 0]}>
      <fog attach="fog" args={[FOG_COLOR, 0, fogDensity]} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
      <ProceduralTerrain currentCity={currentCity} />
      <InstancedTrees count={50} currentCity={currentCity} />
      <PinkBugBeast position={vehiclePos} rotation={[0, Math.PI, 0]} color={vehicleColor} />
      {roadSegments.map((seg) => <RoadSegment key={seg.id} position={[0, 0, seg.z]} />)}
      <PerspectiveCamera ref={cameraRef} makeDefault fov={75} position={[0, 5, 10]} />
      <EffectComposer>
        <Bloom luminanceThreshold={currentWeather.physics?.glare ? 0.2 : 0.3} luminanceSmoothing={0.9} height={300} />
      </EffectComposer>
    </Physics>
  );
}

function Drive() {
  const [mileage, setMileage] = useState(0);
  const [totalMileage, setTotalMileage] = useState(0);
  const [selectedVehicle] = useState(vehicles[0]);
  const [userData, setUserData] = useState(null);
  const [isEventOpen, setIsEventOpen] = useState(false);
  const [eventType, setEventType] = useState('');
  const [currentCity, setCurrentCity] = useState(routeMilestones[0]);
  const [currentWeather, setCurrentWeather] = useState(weatherEffects[routeMilestones[0].weather]);
  const navigate = useNavigate();
  const accumulated = useRef(0);
  const lastEventMileage = useRef(0);

  useEffect(() => {
    const data = storage.getUserData();
    if (!data.username) {
      navigate('/');
      return;
    }
    setUserData(data);
    setTotalMileage(data.mileage || 0);
  }, [navigate]);

  useEffect(() => {
    const currentTotal = totalMileage + mileage;
    const milestone = routeMilestones.reduce((prev, curr) => 
      currentTotal >= curr.mile && curr.mile > prev.mile ? curr : prev, routeMilestones[0]
    );
    setCurrentCity(milestone);
    setCurrentWeather(weatherEffects[milestone.weather]);
  }, [totalMileage, mileage]);

  const handleMileageUpdate = (delta) => {
    accumulated.current += delta;
    if (accumulated.current >= 1) {
      const newMileage = Math.floor(accumulated.current);
      setMileage((prev) => prev + newMileage);
      accumulated.current -= newMileage;

      const currentTotal = totalMileage + mileage + newMileage;
      if (currentTotal >= 2800) {
        storage.updateMileage(currentTotal);
        navigate('/victory');
        return;
      }

      if (currentTotal - lastEventMileage.current >= EVENT_INTERVAL) {
        const types = ['Flat Tire', 'Zombie Roadblock', 'Ice Storm', ...maneuverChallenges.map((_, i) => `Maneuver_${i}`)];
        setEventType(types[Math.floor(Math.random() * types.length)]);
        setIsEventOpen(true);
        lastEventMileage.current = currentTotal;
      }
    }
  };

  useEffect(() => {
    if (mileage > 0) {
      storage.updateMileage(totalMileage + mileage);
    }
  }, [mileage, totalMileage]);

  const handleQuit = () => {
    navigate('/garage');
  };

  const handleEventClose = () => {
    setIsEventOpen(false);
  };

  const handleResolve = (isCorrect) => {
    if (isCorrect) {
      storage.recordQuiz(true);
    } else {
      storage.recordQuiz(false);
    }
    setUserData(storage.getUserData());
  };

  if (!userData) {
    return <div className="min-h-screen bg-stone-900 text-white flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="relative h-screen bg-stone-900">
      <Canvas shadows camera={{ fov: 75 }}>
        <DrivingScene
          onMileageUpdate={handleMileageUpdate}
          vehicleColor={selectedVehicle.color}
          isDriving={!isEventOpen}
          currentWeather={currentWeather}
          currentCity={currentCity}
        />
      </Canvas>
      <div className="absolute top-0 left-0 w-full p-4 bg-black bg-opacity-50 text-white font-bold uppercase text-sm md:text-base">
        Road Warrior v1.0 | Miles: {totalMileage + mileage} / 2800 | Vehicle: {selectedVehicle.name}
        <br />
        Location: {currentCity.city} {currentCity.emoji} | Weather: {currentWeather.emoji} {currentWeather.desc}
      </div>
      <button
        onClick={handleQuit}
        className="absolute bottom-4 right-4 btn-red"
      >
        Exit Drive
      </button>
      <EventModal
        isOpen={isEventOpen}
        onClose={handleEventClose}
        eventType={eventType}
        onResolve={handleResolve}
        currentMile={totalMileage + mileage}
      />
    </div>
  );
}

export default Drive;
