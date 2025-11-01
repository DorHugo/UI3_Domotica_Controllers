import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { Group } from "three";
import { OrbitControls } from "@react-three/drei";

export function Floorplan3D() {
    const groupRef = useRef<Group>(null);

    // Laat de hele kamer langzaam draaien
    useFrame(() => {
        if (groupRef.current) {
            groupRef.current.rotation.y += 0.005;
        }
    });

    return (
        <>
                <group ref={groupRef} scale={[2, 2, 2]}>
                    {/* Bruine vloer */}
                    <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
                        <planeGeometry args={[10, 10]} />
                        <meshStandardMaterial color="#8B4513" roughness={0.8} />
                    </mesh>

                    {/* Rode muren */}
                    <mesh position={[-5, 1.5, 0]} castShadow>
                        <boxGeometry args={[0.2, 3, 10]} />
                        <meshStandardMaterial color="#CC0000" />
                    </mesh>

                    <mesh position={[5, 1.5, 0]} castShadow>
                        <boxGeometry args={[0.2, 3, 10]} />
                        <meshStandardMaterial color="#CC0000" />
                    </mesh>

                    <mesh position={[0, 1.5, -5]} castShadow>
                        <boxGeometry args={[10, 3, 0.2]} />
                        <meshStandardMaterial color="#CC0000" />
                    </mesh>

                    <mesh position={[0, 1.5, 5]} castShadow>
                        <boxGeometry args={[10, 3, 0.2]} />
                        <meshStandardMaterial color="#CC0000" />
                    </mesh>

                    {/* Plafond */}
                    <mesh position={[0, 3, 0]} rotation={[Math.PI / 2, 0, 0]}>
                        <planeGeometry args={[10, 10]} />
                        <meshStandardMaterial color="#F5F5DC" />
                    </mesh>

                    {/* Decoratieve box */}
                    <mesh position={[3, 0.5, -2]} castShadow>
                        <boxGeometry args={[1, 1, 1]} />
                        <meshStandardMaterial color="#4A90E2" metalness={0.3} roughness={0.4} />
                    </mesh>
                </group>
            <OrbitControls makeDefault />
        </>
    );
}
