import "./Room.scss"
import {
    Avatar,
    CircularProgress, Grow,
    IconButton,
    List,
    ListItem,
    ListItemAvatar,
    ListItemText,
    ListSubheader
} from "@mui/material";
import {Link} from "react-router";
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
                rooms.map((room,index) => (
                    <Grow style={{transitionDelay: `${index * 200}ms`}} in={true} timeout={1000}>
                    <ListItem
                        key={room.id}
                        secondaryAction={
                            <Link to={`/admin/floor/${room.floorId}/room/${room.id}`}>
                            <IconButton edge="end" aria-label="edit">
                                <EditIcon />
                            </IconButton>
                            </Link>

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
                    </Grow>
                ))
            ) : (
                <ListItem>
                    <div className="no-rooms-message">No rooms found in this floor</div>
                </ListItem>
            )}
        </List>
    );
}