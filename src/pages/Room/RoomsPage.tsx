import { useAllRooms } from "../../hooks/useRoom.ts";
import { CircularProgress, Typography, Container, Box } from "@mui/material";
import type { Room } from "../../model/Room.ts";
import { RoomCard } from "../../components/Room/RoomCard.tsx";

export function RoomsPage() {
    const { isError, isLoading, rooms } = useAllRooms();

    if (isLoading) return (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
            <CircularProgress />
        </Box>
    );

    if (isError || !rooms) return (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
            <Typography color="error">Error loading rooms!</Typography>
        </Box>
    );

    const roomList = Array.isArray(rooms) ? rooms : [];

    if (roomList.length === 0) return (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
            <Typography>No rooms available</Typography>
        </Box>
    );

    return (
        <Container maxWidth="xl" sx={{ py: 4 }}>
            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: {
                        xs: "repeat(1, 1fr)",
                        sm: "repeat(2, 1fr)",
                        md: "repeat(3, 1fr)",
                        lg: "repeat(4, 1fr)"
                    },
                    gap: 3,
                    justifyItems: "center",
                }}
            >
                {roomList.map((room: Room) => (
                    <RoomCard key={room.id} room={room} />
                ))}
            </Box>
        </Container>
    );
}