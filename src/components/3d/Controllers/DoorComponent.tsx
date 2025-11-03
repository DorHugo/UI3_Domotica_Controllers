interface DoorComponentProps {
    x: number;
    z: number;
    controllerId:number
}


export function DoorComponent3D({x, z,controllerId}: DoorComponentProps) {
    let rotationY = 0;

    if (Math.abs(x) > Math.abs(z)) {
        // Oost of West muur
        rotationY = x > 0 ? -Math.PI / 2 : Math.PI / 2;
    } else {
        // Noord of Zuid muur
        rotationY = z > 0 ? Math.PI : 0;
    }

    return <mesh
        key={controllerId}
        position={[x, 45, z]}
        rotation={[0, rotationY, 0]}
    >
        <boxGeometry args={[60, 90, 20]}/>
        <meshStandardMaterial
            color="#8B4513"
            metalness={0.3}
            roughness={0.4}
        />
    </mesh>

}