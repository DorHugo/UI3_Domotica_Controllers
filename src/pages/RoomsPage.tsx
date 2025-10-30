import { useAllRooms } from "../hooks/useRoom.ts";
import { CircularProgress, Typography } from "@mui/material";
import type { Room } from "../model/Room.ts";
import { RoomCard } from "../components/Room/RoomCard.tsx";

export function RoomsPage() {
    const { isError, isLoading, rooms } = useAllRooms();

    if (isLoading) return <CircularProgress />;
    if (isError || !rooms) return <Typography color="error">Error loading rooms!</Typography>;
    const roomList = Array.isArray(rooms) ? rooms : [];

    if (roomList.length === 0) return <Typography>No rooms available</Typography>;

    return (
        <div
            style={{
                display: "grid",
                gap: "16px",
                gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
                padding: "16px"
            }}
        >
            {roomList.map((room: Room) => (
                <RoomCard key={room.id} room={room} />
            ))}
        </div>
    );
}
