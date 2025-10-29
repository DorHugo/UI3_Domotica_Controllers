import "./Room.scss"
import DeleteIcon from '@mui/icons-material/Delete';
import {
    Avatar,
    Button,
    CircularProgress, Dialog, DialogActions, DialogTitle, Grow,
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
import {useState} from "react";
import {useDeleteRoom} from "../../hooks/useRoom.ts";
import {removeRoomFromList} from "./DeleteRoom.ts";

interface RoomList {
    floorId: number;
}

function RoomList({floorId}: RoomList) {
    const {rooms, isLoading, isError} = useRooms(floorId)
    const [roomId, setRoomId] = useState<null | number>(null);
    const {isError:DeletingError,isPending:DeletingPending,DeleteRoom} = useDeleteRoom();
    if (isLoading) return <CircularProgress/>

    if (isError || !rooms) return <div>Error!</div>

    const handleDeleteroom = () => {
        if(roomId) {
            DeleteRoom(roomId)
            removeRoomFromList(roomId)
        }

        //TODO veranderen
        if(DeletingError)
            console.log("Deleting room")
        if(DeletingPending)
            console.log("Deleting pending room")

        setRoomId(null)
    }
    return (
        <List
            subheader={
                <ListSubheader component="h1" id="nested-list-subheader">
                    Rooms
                </ListSubheader>
            }>
            {rooms && rooms.length > 0 ? (
                rooms.map((room, index) => (
                    <Grow style={{transitionDelay: `${index * 200}ms`}} in={true} timeout={1000} key={room.id} id={room.id+""}>
                        <ListItem
                            key={room.id}
                            secondaryAction={
                                <><Link to={`/admin/floor/${room.floorId}/room/${room.id}`}>
                                    <IconButton edge="end" aria-label="edit">
                                        <EditIcon/>
                                    </IconButton>

                                </Link>
                                    <IconButton onClick={() => setRoomId(room.id)}>
                                        <DeleteIcon/>
                                    </IconButton>
                                    <Dialog
                                        open={roomId != null}
                                        keepMounted
                                        onClose={() => setRoomId(null)}
                                        aria-describedby="alert-dialog-slide-description"
                                    >
                                        <DialogTitle>{"Are you sure you want to delete the room"}</DialogTitle>
                                        <DialogActions>
                                            <Button onClick={() => setRoomId(null)}>Disagree</Button>
                                            <Button onClick={handleDeleteroom}>Agree</Button>
                                        </DialogActions>
                                    </Dialog></>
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

export default RoomList