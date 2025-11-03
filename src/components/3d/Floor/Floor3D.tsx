import {useFrame} from "@react-three/fiber";
import type {Group} from "three";
import {useRef} from "react";
import type {Room} from "../../../model/Room.ts";
import {RoomComponent} from "../Room/RoomComponent.tsx";

interface Floor3DProps {
    height: number;
    width: number;
    rooms: Room[]
}

export function Floor3D({height, width, rooms}: Floor3DProps) {
    const groupRef = useRef<Group>(null);

    useFrame(() => {
        if (groupRef.current) {
            groupRef.current.rotation.y += 0.001;
        }
    });

    const centerX = width / 2;
    const centerZ = height / 2;

    const WALL_HEIGHT = 150;
    const WALL_THICKNESS = 10;

    return (
        <group ref={groupRef}>
            {/* Vloer - bruin */}
            <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <planeGeometry args={[width, height]} />
                <meshStandardMaterial color="#8B4513" />
            </mesh>

            {/* Linker muur - rood */}
            <mesh position={[-centerX, WALL_HEIGHT / 2, 0]}>
                <boxGeometry args={[WALL_THICKNESS, WALL_HEIGHT, height]} />
                <meshStandardMaterial color="#B22222" />
            </mesh>

            {/* Rechter muur - rood */}
            <mesh position={[centerX, WALL_HEIGHT / 2, 0]}>
                <boxGeometry args={[WALL_THICKNESS, WALL_HEIGHT, height]} />
                <meshStandardMaterial color="#B22222" />
            </mesh>

            {/* Achter muur - rood */}
            <mesh position={[0, WALL_HEIGHT / 2, -centerZ]}>
                <boxGeometry args={[width, WALL_HEIGHT, WALL_THICKNESS]} />
                <meshStandardMaterial color="#B22222" />
            </mesh>

            {/* Voor muur - rood */}
            <mesh position={[0, WALL_HEIGHT / 2, centerZ]}>
                <boxGeometry args={[width, WALL_HEIGHT, WALL_THICKNESS]} />
                <meshStandardMaterial color="#B22222" />
            </mesh>

            {/* Rooms */}
            {rooms.map((room, index) => {
                const x = (room.x + room.width / 2) - centerX;
                const z = (room.y + room.height / 2) - centerZ;

                return (
                    <RoomComponent
                        key={index}
                        height={room.height}
                        width={room.width}
                        x={x}
                        z={z}
                    />
                );
            })}
        </group>
    );
}