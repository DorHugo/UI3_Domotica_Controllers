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
    refreshKey?: number
}

export function ControllersList({roomId, refreshKey}: ControllerListView) {
    const {isLoading, isError, controllers} = useAllControllersFromRoom(roomId)

    const {isError:DeletingError,isPending:DeletingPending,DeleteController} = useDeleteController();
    const [controllerId, setControllerId] = useState<null | number>(null);
    const [editingController, setEditingController] = useState<Controller | null>(null);
    const [localRefreshKey, setLocalRefreshKey] = useState(0);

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

    const handleDeleteController = async () => {
        if(controllerId) {
            await DeleteController(controllerId)
            setLocalRefreshKey(prev => prev + 1)
            setControllerId(null)
        }
    }

    return (
        <>
            <Box
                key={`${refreshKey}-${localRefreshKey}`}
                sx={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 3,
                    justifyContent: { xs: 'center', sm: 'flex-start' }
                }}
            >
                {controllers.map((controller) => (
                    <Card
                        key={controller.id}
                        sx={{
                            width: { xs: '100%', sm: 'calc(50% - 12px)' },
                            maxWidth: { xs: '100%', sm: '350px' },
                            display: 'flex',
                            flexDirection: 'column',
                            transition: 'transform 0.2s, box-shadow 0.2s',
                            '&:hover': {
                                transform: 'translateY(-4px)',
                                boxShadow: 4,
                            },
                        }}
                    >
                        <CardContent sx={{ flexGrow: 1, pb: 1 }}>
                            <Box sx={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'flex-start',
                                mb: 2
                            }}>
                                <Typography
                                    variant="h6"
                                    component="div"
                                    sx={{
                                        wordWrap: 'break-word',
                                        fontWeight: 600,
                                        flex: 1,
                                        mr: 1
                                    }}
                                >
                                    {controller.name}
                                </Typography>
                                <Chip
                                    label={`${ControllerType[controller.type]}`}
                                    size="small"
                                    color="primary"
                                    variant="outlined"
                                />
                            </Box>
                            <Typography
                                variant="body2"
                                color="text.secondary"
                                sx={{
                                    wordWrap: 'break-word',
                                    display: '-webkit-box',
                                    WebkitLineClamp: 3,
                                    WebkitBoxOrient: 'vertical',
                                    overflow: 'hidden',
                                    minHeight: '3.6em'
                                }}
                            >
                                {controller.description || 'No description available'}
                            </Typography>
                        </CardContent>
                        <CardActions
                            sx={{
                                justifyContent: 'flex-end',
                                pt: 0,
                                px: 2,
                                pb: 1.5
                            }}
                        >
                            <IconButton
                                aria-label="edit"
                                onClick={() => setEditingController(controller)}
                                size="small"
                                sx={{
                                    '&:hover': {
                                        backgroundColor: 'action.hover',
                                    }
                                }}
                            >
                                <EditIcon fontSize="small" />
                            </IconButton>
                            <IconButton
                                aria-label="delete"
                                onClick={() => setControllerId(controller.id!)}
                                color="error"
                                size="small"
                                sx={{
                                    '&:hover': {
                                        backgroundColor: 'error.lighter',
                                    }
                                }}
                            >
                                <DeleteIcon fontSize="small" />
                            </IconButton>
                        </CardActions>
                    </Card>
                ))}
            </Box>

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

            {editingController && (
                <UpdateControllerModal
                    controller={editingController}
                    onClose={() => setEditingController(null)}
                />
            )}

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