
interface HeatingComponentProps {
    x:number;
    z:number;
    controllerId:number;
}


export function HeatingComponent3D({x,z,controllerId}:HeatingComponentProps) {
    return (<>
        <mesh
            key={controllerId}
            position={[x, 20, z]}
        >
            <boxGeometry args={[50, 40, 15]}/>
            <meshStandardMaterial
                color="#A0A0A0"
                metalness={0.2}
                roughness={0.6}/>
        </mesh>
        <mesh
            key={`${controllerId}-stripes`}
            position={[x, 20, z]}
            rotation={[0,90,0]}
        >
            <boxGeometry args={[20, 30, 2]}/>
            <meshStandardMaterial
                color="#FFFFFF"
                metalness={0.1}
                roughness={0.8}/>
        </mesh>
        <mesh
            key={`${controllerId}-stripes`}
            position={[x-10, 20, z]}
            rotation={[0,90,0]}
        >
            <boxGeometry args={[20, 30, 2]}/>
            <meshStandardMaterial
                color="#FFFFFF"
                metalness={0.1}
                roughness={0.8}/>
        </mesh>
        <mesh
            key={`${controllerId}-stripes`}
            position={[x+10, 20, z]}
            rotation={[0,90,0]}
        >
            <boxGeometry args={[20, 30, 2]}/>
            <meshStandardMaterial
                color="#FFFFFF"
                metalness={0.1}
                roughness={0.8}/>
        </mesh>
        <mesh
            key={`${controllerId}-stripes`}
            position={[x+20, 20, z]}
            rotation={[0,90,0]}
        >
            <boxGeometry args={[20, 30, 2]}/>
            <meshStandardMaterial
                color="#FFFFFF"
                metalness={0.1}
                roughness={0.8}/>
        </mesh>
        <mesh
            key={`${controllerId}-stripes`}
            position={[x-20, 20, z]}
            rotation={[0,90,0]}
        >
            <boxGeometry args={[20, 30, 2]}/>
            <meshStandardMaterial
                color="#FFFFFF"
                metalness={0.1}
                roughness={0.8}/>
        </mesh>
    </>)
}