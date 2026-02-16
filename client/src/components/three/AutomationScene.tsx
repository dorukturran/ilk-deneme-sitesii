'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, PerspectiveCamera, Environment, ContactShadows, useScroll } from '@react-three/drei';
import ComputerModel from './ComputerModel';
import ServerRack from './ServerRack';
import DataFlow from './DataFlow';
import { Suspense, useRef } from 'react';
import * as THREE from 'three';

function Scene() {
    const group = useRef<THREE.Group>(null);

    useFrame((state) => {
        if (group.current) {
            // Constant rotation
            group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
        }
    });

    return (
        <group ref={group}>
            <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                <group position={[0, 0, 0]} rotation={[0, -0.4, 0]}>
                    {/* Central Computer */}
                    <ComputerModel position={[0, 0, 0]} />

                    {/* Server Racks */}
                    <ServerRack position={[-5, -0.5, -3]} />
                    <ServerRack position={[-5, -0.5, 2]} />
                    <ServerRack position={[5, -0.5, -4]} />

                    {/* Secondary Computers */}
                    <ComputerModel position={[4, 0.5, -1]} rotation={[0, -0.8, 0]} />
                    <ComputerModel position={[-2, 1, -5]} rotation={[0, 0.5, 0]} />

                    {/* Connections (Data Flow) */}
                    <DataFlow start={[0, 0, 0]} end={[-5, 1, -3]} curveShift={2} />
                    <DataFlow start={[0, 0, 0]} end={[-5, 1, 2]} curveShift={1.5} />
                    <DataFlow start={[0, 0, 0]} end={[4, 0.5, -1]} curveShift={0.8} />
                    <DataFlow start={[-5, 1, -3]} end={[-2, 1, -5]} curveShift={1} />
                </group>
            </Float>
        </group>
    );
}

export default function AutomationScene() {
    return (
        <div className="w-full h-full min-h-[500px] lg:min-h-[800px] relative pointer-events-none">
            <Canvas shadows gl={{ antialias: true, alpha: true }}>
                <PerspectiveCamera makeDefault position={[12, 6, 18]} fov={35} />
                <color attach="background" args={['#0F1117']} />

                <ambientLight intensity={0.6} />
                <pointLight position={[10, 10, 10]} intensity={3} color="#3B82F6" />
                <pointLight position={[-15, 10, 15]} intensity={2} color="#22C55E" />
                <spotLight
                    position={[0, 20, 0]}
                    angle={0.2}
                    penumbra={1}
                    intensity={5}
                    castShadow
                    color="#60A5FA"
                />

                <Suspense fallback={null}>
                    {/* Premium Grid Floor */}
                    <gridHelper args={[150, 60, '#1E2231', '#11141D']} position={[0, -3.5, 0]} />
                    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -3.51, 0]}>
                        <planeGeometry args={[150, 150]} />
                        <meshStandardMaterial color="#0F1117" transparent opacity={0.6} />
                    </mesh>

                    <Scene />

                    <ContactShadows
                        position={[0, -3.4, 0]}
                        opacity={0.6}
                        scale={30}
                        blur={2}
                        far={5}
                    />

                    <Environment preset="night" />
                </Suspense>

                <OrbitControls
                    enableZoom={false}
                    enablePan={false}
                    autoRotate
                    autoRotateSpeed={0.3}
                    maxPolarAngle={Math.PI / 2.1}
                    minPolarAngle={Math.PI / 2.5}
                />
            </Canvas>

            {/* Premium Overlays */}
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-[#0F1117] via-transparent to-transparent lg:w-1/4"></div>
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-[#0F1117] via-transparent to-transparent h-40"></div>
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#0F1117] via-transparent to-transparent h-40 top-auto"></div>
        </div>
    );
}
