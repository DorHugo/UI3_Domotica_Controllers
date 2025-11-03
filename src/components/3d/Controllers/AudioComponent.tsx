
interface AudioComponentProps {
    x:number;
    z:number;
    controllerId:number;
}


export function AudioComponent3D({x,z,controllerId}:AudioComponentProps) {
    return  <mesh
        key={controllerId}
        position={[x, 18, z]}
    >
        <cylinderGeometry args={[12, 12, 36, 32]} />
        <meshStandardMaterial color={"#66CCFF"} emissive={"#66CCFF"} emissiveIntensity={0.5} />
        </mesh>
}