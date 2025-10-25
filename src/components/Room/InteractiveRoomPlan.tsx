import type {Room} from "../../model/Room.ts";
import {Card, CardContent, Typography} from "@mui/material";

interface InteractiveRoomPlanView {
    room: Room;
    onClick: (coords: { x: number; y: number }) => void;
}

export function InteractiveRoomPlan({ room, onClick }: InteractiveRoomPlanView) {
    return (
        <Card
            className="position-absolute shadow-sm"
            onClick={ (event) =>{
            const rect = event.currentTarget.getBoundingClientRect();
                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;
                onClick({ x, y });}}

            sx={{
                left: room.x,
                top: room.y,
                width: room.width,
                height: room.height,
                position: "absolute",
                borderRadius: 2,
                cursor: "pointer",
                transition: "transform 0.2s, box-shadow 0.2s",
                "&:hover": {
                    transform: "scale(1.03)",
                    boxShadow: 6,
                },
            }}
        >
            <CardContent
                className="d-flex justify-content-center align-items-center h-100"
                sx={{ p: 0 }}
            >
                <Typography variant="body1" sx={{ color: "#333", fontWeight: 500 }}>
                    {room.name}
                </Typography>
            </CardContent>
        </Card>
    );
}