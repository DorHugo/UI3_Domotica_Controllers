import { OrbitControls } from "@react-three/drei";
import {Canvas} from "@react-three/fiber";
import {CircularProgress, Dialog, DialogContent, DialogTitle, IconButton} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import {Floor3D} from "./Floor3D.tsx";
import {useRooms} from "../../../hooks/useRooms.ts";

interface Floor3DCanvasProps {
    height: number;
    width: number;
    open:boolean
    onClose:() => void;
    floorName:string;
    floorId:number;
}

export function Floor3DCanvas({height,width,open, onClose, floorName,floorId}:Floor3DCanvasProps){
    const {rooms, isLoading, isError} = useRooms(floorId)

    if (isLoading) return <CircularProgress/>

    if (isError || !rooms) return <div>Error!</div>
    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="lg"
            fullWidth
            slotProps={{
                paper: {
                    sx: {
                        width: '95vw',
                        height: '95vh',
                        maxWidth: '95vw',
                        maxHeight: '95vh',
                        m: 'auto',
                    },
                },
            }}
        >
            <DialogTitle sx={{ m: 0, p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                {floorName ? `${floorName} - 3D View` : '3D Floor View'}
                <IconButton
                    aria-label="close"
                    onClick={onClose}
                    sx={{
                        color: (theme) => theme.palette.grey[500],
                    }}
                >
                    <CloseIcon />
                </IconButton>
            </DialogTitle>
            <DialogContent dividers sx={{ p: 0, height: '100%' }}>
                <div style={{ width: "100%", height: "100%" }}>
                    <Canvas
                        camera={{
                            position: [width , 150 , height ],
                            fov: 60,
                        }}
                    >
                        <ambientLight intensity={0.5} />
                        <directionalLight
                            position={[10, 10, 5]}
                            intensity={1}
                        />
                        <pointLight position={[-10, 10, -5]} intensity={0.5} />

                        {/* Room Scene */}
                        <Floor3D height={height} width={width} rooms={rooms} />

                        {/* Camera Controls */}
                        <OrbitControls
                            enablePan={true}
                            enableZoom={true}
                            enableRotate={true}
                            enableDamping
                            dampingFactor={0.05}
                            minDistance={width * 0.5}
                            maxDistance={width * 3}
                            maxPolarAngle={Math.PI / 2}
                        />
                    </Canvas>
                </div>
            </DialogContent>
        </Dialog>)
}