import {
    Box,
    Button,
    Card,
    CardActions,
    CardContent,
    Chip,
    CircularProgress,
    Dialog,
    DialogActions,
    DialogTitle,
    IconButton,
    Typography
} from "@mui/material";
import {ControllerType} from "../../model/ControllerType.ts";
import {useAllControllersFromRoom, useDeleteController} from "../../hooks/useController.ts";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import {useState} from "react";
import {UpdateControllerModal} from "./updateController.tsx";
import type {Controller} from "../../model/Controller.ts";

interface ControllerListView {
    roomId: number
}

export function ControllersList({roomId}: ControllerListView) {
    const {isLoading, isError, controllers} = useAllControllersFromRoom(roomId)

    const {isError:DeletingError,isPending:DeletingPending,DeleteController} = useDeleteController();
    const [controllerId, setControllerId] = useState<null | number>(null);
    const [editingController, setEditingController] = useState<Controller | null>(null);

    if(isLoading) return <CircularProgress/>
    if(isError || !controllers)
        return null

    const handleDeleteController = () => {
        if(controllerId) {
            DeleteController(controllerId)
        }

        //TODO veranderen
        if(DeletingError)
            console.log("Deleting room")
        if(DeletingPending)
            console.log("Deleting pending room")

        setControllerId(null)
    }

    return (
        <Box
            sx={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)', // altijd 2 per rij
                gap: 2,
                justifyContent: 'center', // centraalt de grid
                margin: '0 auto',
            }}
        >
            {controllers.map((controller) => (
                <Card
                    key={controller.id}
                    sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        width: 300,  // vaste breedte
                        height: 200, // vaste hoogte
                    }}
                >
                    <CardContent sx={{ flexGrow: 1, overflow: 'hidden' }}>
                        <Typography
                            variant="h6"
                            component="div"
                            gutterBottom
                            sx={{ wordWrap: 'break-word' }}
                        >
                            {controller.name}
                        </Typography>
                        <Typography component="div" sx={{ mb: 1.5 }}>
                            <Chip label={`${ControllerType[controller.type]}`} size="small" />
                        </Typography>
                        <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ wordWrap: 'break-word', overflow: 'hidden' }}
                        >
                            {controller.description}
                        </Typography>
                    </CardContent>
                    <CardActions disableSpacing sx={{alignItems: 'right'}}>
                        <IconButton aria-label="add to favorites"
                                    onClick={() => setControllerId(controller.id!)}>
                            <DeleteIcon/>
                        </IconButton>
                        <IconButton aria-label="edit" onClick={() => setEditingController(controller)}>
                            <EditIcon />
                        </IconButton>
                    </CardActions>
                    <Dialog
                        open={controllerId != null}
                        keepMounted
                        onClose={() => setControllerId(null)}
                        aria-describedby="alert-dialog-slide-description"
                    >
                        <DialogTitle>{"Are you sure you want to delete the room"}</DialogTitle>
                        <DialogActions>
                            <Button onClick={() => setControllerId(null)}>Disagree</Button>
                            <Button onClick={handleDeleteController}>Agree</Button>
                        </DialogActions>
                    </Dialog>
                </Card>
            ))}
            {editingController && (
                <UpdateControllerModal
                    controller={editingController}
                    onClose={() => setEditingController(null)}
                />
            )}
        </Box>
    );
}