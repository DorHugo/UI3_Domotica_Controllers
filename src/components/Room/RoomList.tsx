import DeleteIcon from '@mui/icons-material/Delete';
import {
    Avatar, Box,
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
import {AddSpaceForm} from "../Space/AddSpaceFrom.tsx";
import {TypeSpace} from "../../model/TypeSpace.ts";
import AddIcon from "@mui/icons-material/Add";

interface RoomList {
    floorId: number;
    onChange: () => void;
}

function RoomList({floorId,onChange}: RoomList) {
    const {rooms, isLoading, isError} = useRooms(floorId)
    const [roomId, setRoomId] = useState<null | number>(null);
    const {isError:DeletingError,isPending:DeletingPending,DeleteRoom} = useDeleteRoom();
    const [openAddModal, setOpenAddModal] = useState(false);

    if (isLoading) return <CircularProgress/>

    if (isError || !rooms) return <div>Error!</div>

    const handleDeleteroom = () => {
        if(roomId) {
            DeleteRoom(roomId)
            onChange()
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
            sx={{
                maxHeight: '350px',
                overflow: 'auto',
                bgcolor: 'background.paper'
            }}
            subheader={
                <ListSubheader
                    component="div"
                    id="nested-list-subheader"
                    sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        bgcolor: 'background.paper',
                        zIndex: 1
                    }}
                >
                    <span>Rooms</span>
                    <IconButton
                        size="small"
                        onClick={() => setOpenAddModal(true)}
                        sx={{ color: 'text.secondary' }}
                    >
                        <AddIcon fontSize="small" />
                    </IconButton>
                </ListSubheader>
            }
        >
            {rooms && rooms.length > 0 ? (
                rooms.map((room, index) => (
                    <Grow
                        style={{transitionDelay: `${index * 200}ms`}}
                        in={true}
                        timeout={1000}
                        key={room.id}
                        id={room.id + ""}
                    >
                        <ListItem
                            key={room.id}
                            secondaryAction={
                                <>
                                    <Link to={`/admin/floor/${room.floorId}/room/${room.id}`}>
                                        <IconButton edge="end" aria-label="edit">
                                            <EditIcon/>
                                        </IconButton>
                                    </Link>
                                    <IconButton onClick={() => setRoomId(room.id!)}>
                                        <DeleteIcon/>
                                    </IconButton>
                                    <Dialog
                                        open={roomId != null}
                                        keepMounted
                                        onClose={() => setRoomId(null)}
                                        aria-describedby="alert-dialog-slide-description"
                                    >
                                        <DialogTitle>{"Are you sure you want to delete the room?"}</DialogTitle>
                                        <DialogActions>
                                            <Button onClick={() => setRoomId(null)}>Disagree</Button>
                                            <Button onClick={handleDeleteroom}>Agree</Button>
                                        </DialogActions>
                                    </Dialog>
                                </>
                            }
                        >
                            <ListItemAvatar>
                                <Avatar>
                                    <MeetingRoomIcon/>
                                </Avatar>
                            </ListItemAvatar>
                            <ListItemText
                                primary={room.name}
                                secondary={`Size: ${room.height}m x ${room.width}m`}
                            />
                        </ListItem>
                    </Grow>
                ))
            ) : (
                <ListItem>
                    <Box
                        sx={{
                            width: '100%',
                            textAlign: 'center',
                            py: 4,
                            color: 'text.secondary'
                        }}
                    >
                        No rooms found in this floor
                    </Box>
                </ListItem>
            )}
            <AddSpaceForm
                open={openAddModal}
                onClose={() => setOpenAddModal(false)}
                typeSpace={TypeSpace.room}
                onChange={() => {
                    setOpenAddModal(false);
                    onChange();
                }}
            />
        </List>

    );
}

export default RoomList