import "./Room.scss"
import {
    Avatar,
    CircularProgress,
    IconButton,
    List,
    ListItem,
    ListItemAvatar,
    ListItemText,
    ListSubheader
} from "@mui/material";
import EditIcon from '@mui/icons-material/Edit';
import MeetingRoomIcon from '@mui/icons-material/MeetingRoom';
import {useRooms} from "../../hooks/useRooms.ts";

interface RoomList {
    floorId: number;
}

export function RoomList({floorId}: RoomList) {
    const {rooms, isLoading, isError} = useRooms(floorId)

    if (isLoading) return <CircularProgress/>

    if (isError || !rooms) return <div>Error!</div>

    return (
        <List
            subheader={
            <ListSubheader component="h1" id="nested-list-subheader">
                Rooms
            </ListSubheader>
        }>
            {rooms && rooms.length > 0 ? (
                rooms.map((room) => (
                    <ListItem
                        key={room.id}
                        secondaryAction={
                            <IconButton edge="end" aria-label="edit">
                                <EditIcon />
                            </IconButton>
                        }
                    >
                        <ListItemAvatar>
                            <Avatar>
                                <MeetingRoomIcon/>
                            </Avatar>
                        </ListItemAvatar>
                        <ListItemText
                            primary={room.name}
                            secondary={`Size: ${room.height}m x ${room.width}m `}
                        />
                    </ListItem>
                ))
            ) : (
                <ListItem>
                    <div className="no-rooms-message">No rooms found in this floor</div>
                </ListItem>
            )}
        </List>
    );
}