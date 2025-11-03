
interface LampComponentProps {
    x:number;
    z:number;
    controllerId:number;
}


export function LampComponent3D({x,z,controllerId}:LampComponentProps) {
    return  <mesh
        key={controllerId}
        position={[x, 150, z]}
    >
        <sphereGeometry args={[8, 64, 64]} />
        <meshStandardMaterial color="#FFFF66" emissive="#FFFF33" emissiveIntensity={0.8} />
    </mesh>
}