import {
    Avatar,
    Box,
    Button,
    CircularProgress,
    Dialog,
    DialogContent,
    DialogTitle,
    IconButton,
    Typography
} from "@mui/material";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import CloseIcon from "@mui/icons-material/Close";
import type {Scene} from "../../model/Scene.ts";
import {useRangeControllers} from "../../hooks/useController.ts";
import {ControllerType} from "../../model/ControllerType.ts";
import {ControllerRoomNameLabel} from "./ControllerRoomNameLabel.tsx";

interface SceneDetailDialogProp {
    onClose: () => void;
    open: boolean;
    scene:Scene;
}

export function SceneDetailDialog({onClose,open,scene}:SceneDetailDialogProp) {
    const ids: number[] = scene?.controllerValue?.map(c => c.id!) ?? [];
    const {
        isError,
        isLoading,
        controllers
    } = useRangeControllers(ids)

    if(isLoading) return <CircularProgress />;
    if(isError || !controllers) return <div>Error</div>;

    return (<Dialog
            open={open}
            onClose={onClose}
            maxWidth="sm"
            fullWidth
        >
            <DialogTitle sx={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', pb: 1}}>
                <Box sx={{display: 'flex', alignItems: 'center', gap: 2}}>
                    <Box
                        sx={{
                            width: 40,
                            height: 40,
                            borderRadius: 2,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    >
                        <PlayArrowIcon sx={{color: 'white'}}/>
                    </Box>
                    <Typography variant="h6" fontWeight="bold">
                        {scene.name}
                    </Typography>
                </Box>
                <IconButton onClick={onClose} size="small">
                    <CloseIcon/>
                </IconButton>
            </DialogTitle>
            <DialogContent>
                <Typography variant="body2" color="text.secondary" sx={{mb: 3}}>
                    {scene.description}
                </Typography>

                <Typography variant="subtitle1" fontWeight="bold" sx={{mb: 2}}>
                    Controllers in this scene:
                </Typography>

                {controllers?.map((ctrl, idx) => (
                    <Box
                        key={idx}
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 2,
                            mb: 2,
                            p: 2,
                            bgcolor: '#f5f5f5',
                            borderRadius: 2
                        }}
                    >
                        <Avatar sx={{width: 36, height: 36}}>
                            {ctrl.type}  icon later
                        </Avatar>
                        <Box sx={{flex: 1}}>
                            <Typography variant="body2" fontWeight="600">
                                <ControllerRoomNameLabel controller={ctrl}/>
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                                {ControllerType[ctrl.type]}
                            </Typography>
                        </Box>
                        <Typography variant="body2" fontWeight="bold">
                            {ctrl.type === ControllerType.Lock
                                ? (ctrl.value === 1 ? 'Locked' : 'Unlocked')
                                : `${ctrl.value}${ctrl.type === ControllerType.Heating ? '°C' : ctrl.type === ControllerType.Light ? '%' : ''}`
                            }
                        </Typography>
                    </Box>
                ))}

                <Button
                    variant="contained"
                    fullWidth
                    size="large"
                    sx={{
                        mt: 3,
                    }}
                    startIcon={<PlayArrowIcon/>}
                >
                    Activate Scene
                </Button>
            </DialogContent>
        </Dialog>
    )
}