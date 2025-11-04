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
    DialogContent,
    DialogContentText,
    DialogTitle,
    IconButton,
    Typography,
    Alert,
    Snackbar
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

    if(isLoading) return (
        <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
            <CircularProgress/>
        </Box>
    )

    if(isError || !controllers) return (
        <Box sx={{ p: 3, textAlign: 'center' }}>
            <Alert severity="error">Failed to load controllers. Please try again.</Alert>
        </Box>
    )

    if(controllers.length === 0) return (
        <Box sx={{ p: 3, textAlign: 'center' }}>
            <Typography variant="body2" color="text.secondary">
                No controllers found in this room
            </Typography>
        </Box>
    )

    const handleDeleteController = () => {
        if(controllerId) {
            DeleteController(controllerId)
            setControllerId(null)
        }
    }

    return (
        <>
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
                            <IconButton
                                aria-label="delete"
                                onClick={() => setControllerId(controller.id!)}
                                color="error"
                            >
                                <DeleteIcon/>
                            </IconButton>
                            <IconButton
                                aria-label="edit"
                                onClick={() => setEditingController(controller)}
                            >
                                <EditIcon />
                            </IconButton>
                        </CardActions>
                    </Card>
                ))}
            </Box>

            {/* Delete Confirmation Dialog */}
            <Dialog
                open={controllerId != null}
                keepMounted
                onClose={() => setControllerId(null)}
                aria-describedby="alert-dialog-slide-description"
            >
                <DialogTitle>Delete Controller</DialogTitle>
                <DialogContent>
                    <DialogContentText id="alert-dialog-slide-description">
                        Are you sure you want to delete this controller? This action cannot be undone.
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button
                        onClick={() => setControllerId(null)}
                        disabled={DeletingPending}
                    >
                        Cancel
                    </Button>
                    <Button
                        onClick={handleDeleteController}
                        color="error"
                        variant="contained"
                        disabled={DeletingPending}
                    >
                        {DeletingPending ? <CircularProgress size={20} /> : 'Delete'}
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Edit Controller Modal */}
            {editingController && (
                <UpdateControllerModal
                    controller={editingController}
                    onClose={() => setEditingController(null)}
                />
            )}

            {/* Error Snackbar */}
            <Snackbar
                open={DeletingError}
                autoHideDuration={6000}
                onClose={() => {}}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            >
                <Alert
                    severity="error"
                    sx={{ width: '100%' }}
                >
                    Failed to delete controller. Please try again.
                </Alert>
            </Snackbar>
        </>
    );
}