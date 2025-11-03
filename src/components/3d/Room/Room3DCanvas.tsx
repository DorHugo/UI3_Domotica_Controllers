import { OrbitControls } from "@react-three/drei";
import type {Controller} from "../../../model/Controller.ts";
import {Canvas} from "@react-three/fiber";
import {Dialog, DialogContent, DialogTitle, IconButton} from "@mui/material";
import {Room3D} from "./Room3D.tsx";
import CloseIcon from "@mui/icons-material/Close";

interface Room3DCanvasProps {
    height: number;
    width: number;
    controllers:Controller[];
    open:boolean
    onClose:() => void;
    roomName:string;
}

export function Room3DCanvas({height,width,controllers,open, onClose, roomName}:Room3DCanvasProps){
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
            {roomName ? `${roomName} - 3D View` : '3D Room View'}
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
                        position: [width * 2, 150 * 2, height * 2],
                        fov: 60,
                    }}
                >
                    <ambientLight intensity={0.5} />
                    <directionalLight
                        position={[10, 10, 5]}
                        intensity={1}
                        castShadow
                    />
                    <pointLight position={[-10, 10, -5]} intensity={0.5} />

                    {/* Room Scene */}
                    <Room3D height={height} width={width} controllers={controllers} />

                    {/* Camera Controls */}
                    <OrbitControls
                        enablePan={true}
                        enableZoom={true}
                        enableRotate={true}
                        maxPolarAngle={Math.PI / 2}
                    />
                </Canvas>
            </div>
        </DialogContent>
    </Dialog>)
}