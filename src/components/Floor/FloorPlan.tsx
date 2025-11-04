import type {Floor} from "../../model/Floor.ts";
import {useRooms} from "../../hooks/useRooms.ts";
import {RoomPlan} from "../Room/RoomPlan.tsx";
import {Box, CircularProgress, Typography, Alert} from "@mui/material";

interface FloorPlanView {
    floor: Floor;
}

export function FloorPlan({floor}: FloorPlanView) {
    const {rooms, isLoading: isRoomsLoading, isError: isRoomsError} = useRooms(floor.id!)

    if (isRoomsLoading) return (
        <Box sx={{ display: "flex", justifyContent: "center", p: 3 }}>
            <CircularProgress/>
        </Box>
    )

    if (isRoomsError || !rooms) return <Alert severity="error">Error loading rooms</Alert>

    return (
        <Box>
            <Typography
                variant="h4"
                component="h2"
                gutterBottom
                textAlign="center"
                sx={{ mb: 3, fontWeight: 600 }}
            >
                {floor.name}
            </Typography>

            <Box
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    width: "100%",
                    minHeight: "500px",
                    borderRadius: 2,
                    overflow: "hidden",
                    boxShadow: 2
                }}
            >
                <Box
                    sx={{
                        position: "relative",
                        width: floor.width,
                        height: floor.height,
                        border: "2px solid",
                        borderColor: "divider",
                        borderRadius: 1,
                        boxShadow: 1
                    }}
                >
                    {rooms && rooms.length > 0 ? (
                        rooms.map((room) => (
                            <RoomPlan key={room.id} room={room}/>
                        ))
                    ) : (
                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                                height: "100%",
                                p: 3
                            }}
                        >
                            <Alert severity="info" sx={{ maxWidth: 400 }}>
                                No rooms found in this floor
                            </Alert>
                        </Box>
                    )}
                </Box>
            </Box>
        </Box>
    );
}