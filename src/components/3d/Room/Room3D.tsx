import type {Controller} from "../../../model/Controller.ts";
import {useFrame} from "@react-three/fiber";
import type {Group} from "three";
import {useRef} from "react";
import {ControllerComponent} from "../Controllers/ControllerComponents.tsx";

interface Room3DProps {
    height: number;
    width: number;
    controllers:Controller[]
}

export function Room3D({height,width,controllers}:Room3DProps){
    const groupRef = useRef<Group>(null);

    useFrame(() => {
        if (groupRef.current) {
            groupRef.current.rotation.y += 0.001;
        }
    })
    height *= 2;
    width *= 2;

    const centerX = width / 2;
    const centerZ = height / 2;

    const WALL_HEIGHT = 150;
    const WALL_THICKNESS = 10
    return (
        <group ref={groupRef}>
        {/* Vloer */}
        <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[width, height]} />
            <meshStandardMaterial color="#8B4513" />
        </mesh>

        {/* Linker muur */}
        <mesh position={[-centerX, WALL_HEIGHT / 2, 0]}>
            <boxGeometry args={[WALL_THICKNESS, WALL_HEIGHT, height]} />
            <meshStandardMaterial color="#B22222" />

        </mesh>

        {/* Rechter muur */}
        <mesh position={[centerX, WALL_HEIGHT / 2, 0]}>
            <boxGeometry args={[WALL_THICKNESS, WALL_HEIGHT, height]} />
            <meshStandardMaterial color="#B22222" />

        </mesh>

        {/* Achter muur */}
        <mesh position={[0, WALL_HEIGHT / 2, -centerZ]}>
            <boxGeometry args={[width, WALL_HEIGHT, WALL_THICKNESS]} />
            <meshStandardMaterial color="#B22222" />

        </mesh>

        {/* Voor muur */}
        <mesh position={[0, WALL_HEIGHT / 2, centerZ]}>
            <boxGeometry args={[width, WALL_HEIGHT, WALL_THICKNESS]} />
            <meshStandardMaterial color="#B22222" />
        </mesh>

        {/* Controllers */}
        {controllers.map((controller) => {
            const x = (controller.x*2) - centerX;
            const z = (controller.y*2) - centerZ;

            return (
                <ControllerComponent x={x} z={z} controller={controller} />
            );
        })}
    </group>
    )
}