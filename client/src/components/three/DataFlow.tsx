'use client';

import { useFrame } from '@react-three/fiber';
import { useRef, useMemo } from 'react';
import * as THREE from 'three';

export default function DataFlow({ start, end, curveShift = 0 }: { start: [number, number, number], end: [number, number, number], curveShift?: number }) {
    const lineRef = useRef<THREE.Mesh>(null);
    const particlesRef = useRef<THREE.Group>(null);

    // Create a curve between start and end
    const curve = useMemo(() => {
        const startVec = new THREE.Vector3(...start);
        const endVec = new THREE.Vector3(...end);
        const midPoint = new THREE.Vector3().addVectors(startVec, endVec).multiplyScalar(0.5);
        midPoint.y += curveShift; // Add some height to curve

        return new THREE.QuadraticBezierCurve3(startVec, midPoint, endVec);
    }, [start, end, curveShift]);

    const points = curve.getPoints(50);
    const geometry = new THREE.BufferGeometry().setFromPoints(points);

    useFrame((state) => {
        if (particlesRef.current) {
            const time = state.clock.getElapsedTime();
            particlesRef.current.children.forEach((child, i) => {
                const t = (time * 0.5 + i * 0.2) % 1;
                const pos = curve.getPoint(t);
                child.position.copy(pos);
            });
        }
    });

    return (
        <group>
            {/* Connection Line (Subtle) */}
            <primitive object={new THREE.Line(geometry, new THREE.LineBasicMaterial({ color: "#3B82F6", transparent: true, opacity: 0.1 }))} />

            {/* Moving Particles */}
            <group ref={particlesRef}>
                {[...Array(3)].map((_, i) => (
                    <mesh key={i}>
                        <sphereGeometry args={[0.03, 8, 8]} />
                        <meshStandardMaterial color="#3B82F6" emissive="#3B82F6" emissiveIntensity={10} />
                    </mesh>
                ))}
            </group>
        </group>
    );
}
