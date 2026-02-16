'use client';

import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';

export default function ServerRack({ position = [0, 0, 0] }: { position?: [number, number, number] }) {
    const lightsRef = useRef<THREE.Group>(null);

    useFrame((state) => {
        if (lightsRef.current) {
            const time = state.clock.getElapsedTime();
            lightsRef.current.children.forEach((child, i) => {
                if (child instanceof THREE.Mesh) {
                    const material = child.material as THREE.MeshStandardMaterial;
                    // Random blinking effect
                    material.emissiveIntensity = Math.sin(time * 10 + i) > 0.5 ? 5 : 0.5;
                }
            });
        }
    });

    return (
        <group position={position}>
            {/* Rack Frame */}
            <mesh>
                <boxGeometry args={[1, 2.5, 1]} />
                <meshStandardMaterial color="#0F1117" />
            </mesh>

            {/* Rack Horizontal Segments */}
            {[...Array(8)].map((_, i) => (
                <mesh key={i} position={[0, -1.05 + i * 0.3, 0.51]}>
                    <boxGeometry args={[0.9, 0.05, 0.02]} />
                    <meshStandardMaterial color="#1E2231" />
                </mesh>
            ))}

            {/* Blinking LEDs */}
            <group ref={lightsRef}>
                {[...Array(24)].map((_, i) => (
                    <mesh key={i} position={[
                        -0.3 + (i % 3) * 0.3,
                        -0.9 + Math.floor(i / 3) * 0.3,
                        0.52
                    ]}>
                        <sphereGeometry args={[0.02, 8, 8]} />
                        <meshStandardMaterial
                            color={i % 5 === 0 ? "#22C55E" : "#3B82F6"}
                            emissive={i % 5 === 0 ? "#22C55E" : "#3B82F6"}
                            emissiveIntensity={1}
                        />
                    </mesh>
                ))}
            </group>
        </group>
    );
}
