'use client';

import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';

export default function ComputerModel({ position = [0, 0, 0], rotation = [0, 0, 0] }: { position?: [number, number, number], rotation?: [number, number, number] }) {
    const screenRef = useRef<THREE.Mesh>(null);
    const glowRef = useRef<THREE.PointLight>(null);

    useFrame((state) => {
        if (screenRef.current) {
            // Pulsing screen effect
            const time = state.clock.getElapsedTime();
            const opacity = 0.5 + Math.sin(time * 2) * 0.2;
            (screenRef.current.material as THREE.MeshStandardMaterial).opacity = opacity;
        }
    });

    return (
        <group position={position} rotation={rotation}>
            {/* Monitor Base */}
            <mesh position={[0, -0.8, 0]}>
                <boxGeometry args={[0.5, 0.1, 0.4]} />
                <meshStandardMaterial color="#2A2E3E" />
            </mesh>

            {/* Monitor Stand */}
            <mesh position={[0, -0.4, 0]}>
                <cylinderGeometry args={[0.05, 0.05, 0.8]} />
                <meshStandardMaterial color="#1E2231" />
            </mesh>

            {/* Monitor Screen Frame */}
            <mesh position={[0, 0, 0]}>
                <boxGeometry args={[1.6, 1.0, 0.1]} />
                <meshStandardMaterial color="#161822" />
            </mesh>

            {/* Screen Content (Glowing) */}
            <mesh ref={screenRef} position={[0, 0, 0.06]}>
                <planeGeometry args={[1.5, 0.9]} />
                <meshStandardMaterial
                    color="#3B82F6"
                    emissive="#3B82F6"
                    emissiveIntensity={2}
                    transparent
                    opacity={0.7}
                />
            </mesh>

            {/* Subtle Screen Glow */}
            <pointLight
                ref={glowRef}
                position={[0, 0, 0.2]}
                color="#3B82F6"
                intensity={0.5}
                distance={2}
            />

            {/* PC Box */}
            <mesh position={[1.2, -0.3, 0]}>
                <boxGeometry args={[0.4, 1.2, 0.8]} />
                <meshStandardMaterial color="#161822" />

                {/* PC Details (Glowing lines) */}
                <mesh position={[0.21, 0, 0]}>
                    <planeGeometry args={[0.02, 0.6]} />
                    <meshStandardMaterial color="#3B82F6" emissive="#3B82F6" emissiveIntensity={5} />
                </mesh>
            </mesh>
        </group>
    );
}
