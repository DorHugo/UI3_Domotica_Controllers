interface Room3DProps {
    height: number;
    width: number;
    x: number;
    z: number;
}

export function RoomComponent({height, width, x, z}: Room3DProps) {
    const centerX = width / 2;
    const centerZ = height / 2;

    const WALL_HEIGHT = 150;
    const WALL_THICKNESS = 10;

    return (
        <group position={[x, 0, z]}>
            {/* Linker muur - blauw */}
            <mesh position={[-centerX, WALL_HEIGHT / 2, 0]}>
                <boxGeometry args={[WALL_THICKNESS, WALL_HEIGHT, height]} />
                <meshStandardMaterial color="#1E90FF" />
            </mesh>

            {/* Rechter muur - blauw */}
            <mesh position={[centerX, WALL_HEIGHT / 2, 0]}>
                <boxGeometry args={[WALL_THICKNESS, WALL_HEIGHT, height]} />
                <meshStandardMaterial color="#1E90FF" />
            </mesh>

            {/* Achter muur - blauw */}
            <mesh position={[0, WALL_HEIGHT / 2, -centerZ]}>
                <boxGeometry args={[width, WALL_HEIGHT, WALL_THICKNESS]} />
                <meshStandardMaterial color="#1E90FF" />
            </mesh>

            {/* Voor muur - blauw */}
            <mesh position={[0, WALL_HEIGHT / 2, centerZ]}>
                <boxGeometry args={[width, WALL_HEIGHT, WALL_THICKNESS]} />
                <meshStandardMaterial color="#1E90FF" />
            </mesh>
        </group>
    );
}