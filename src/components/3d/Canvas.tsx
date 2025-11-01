import {Canvas} from "@react-three/fiber";
import {Floorplan3D} from "./Floorplan.tsx";


export function Canvas3d() {
    return (
        <Canvas
            camera={{position: [12, 10, 12], fov: 50}}
            shadows
        >
            <ambientLight intensity={0.4}/>
            <directionalLight
                position={[10, 15, 10]}
                intensity={1.5}
                castShadow
                shadow-mapSize-width={2048}
                shadow-mapSize-height={2048}
            />
            <pointLight position={[0, 8, 0]} intensity={0.8} color="#FFEECC"/>
            <spotLight position={[-5, 10, -5]} intensity={0.5} angle={0.3} penumbra={0.5}/>

            <Floorplan3D/>
        </Canvas>
    )
}