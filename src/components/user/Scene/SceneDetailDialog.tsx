import {Avatar, Box, Button, CircularProgress, DialogContent, DialogTitle, IconButton, Typography} from "@mui/material";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import CloseIcon from "@mui/icons-material/Close";
import {useRangeControllers} from "../../../hooks/useController.ts";
import {ControllerType} from "../../../model/ControllerType.ts";
import {ControllerRoomNameLabel} from "../Controller/ControllerRoomNameLabel.tsx";
import type {UserScene} from "../../../model/UserScene.ts";
import {useUpdateUserScene} from "../../../hooks/useUserScene.ts";
import StopIcon from '@mui/icons-material/Stop';

interface SceneDetailDialogProp {
    onClose: () => void;
    scene:UserScene;
}

export function SceneDetailDialog({onClose,scene}:SceneDetailDialogProp) {
    const ids: number[] = scene?.controllerValue?.map(c => c.id!) ?? [];
    const {
        isError,
        isLoading,
        controllers
    } = useRangeControllers(ids)

    const {isError:isUpdateError,isPending,UpdateUserScene} = useUpdateUserScene()

    if(isLoading) return <CircularProgress />;

    if(isError || !controllers) return <div>Error</div>;


    const handleIsActive = (scene: UserScene) => {
        if(scene.isActive)
        {
            UpdateUserScene({...scene,isActive:false})
        }else{
            UpdateUserScene({...scene,isActive:true})
        }
        if(isPending) return <CircularProgress />;
        if(isUpdateError) return <div>Error</div>;
        onClose()
    }
    return (<>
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
                    startIcon={scene.isActive ? <StopIcon/> : <PlayArrowIcon/>}
                    onClick={() => handleIsActive(scene)}
                >
                    {scene.isActive ? 'Deactivate Scene' : 'Activate Scene'}
                </Button>
            </DialogContent>
        </>
    )
}