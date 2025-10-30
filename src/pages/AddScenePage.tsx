import {AddSceneForm, type generalScene} from "../components/Scene/AddSceneForm.tsx";
import {useAllControllers} from "../hooks/useController.ts";
import {CircularProgress, IconButton, List, MenuItem, Stack, ListItemIcon, ListItemText, Box, Typography, Button} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import type {Controller} from "../model/Controller.ts";
import {useEffect, useState} from "react";
import {ControllerValueList} from "../components/Scene/ControllerValueList.tsx";
import {useAddScene, useAddSceneTimeSlot} from "../hooks/useScene.ts";
import type {ControllerValue} from "../model/Scene.ts";

export function AddScenePage() {
    const {isLoading, isError, controllers} = useAllControllers();
    const [addedControllerList, setAddedControllerList] = useState<Controller[]>([])
    const [controllerList, setControllerList] = useState<Controller[]>([])

    const {isPending: isPendingScene, isError:isErrorScene, AddScene} = useAddScene()
    const {isPending: isPendingSceneTimeSlot, isError:isErrorSceneTimeSlot, AddSceneTimeslot} = useAddSceneTimeSlot()
    const [sceneForm, setSceneForm] = useState<generalScene>()

    useEffect(() => {
        if (controllers) setControllerList(controllers);
    }, [controllers]);

    if (isLoading) return <CircularProgress />;
    if (isError || !controllers) return <div>Error</div>;

    const addToList = (controller: Controller) => {
        setAddedControllerList(prev => [...prev, controller]);
        setControllerList(prev => prev.filter(c => c.id !== controller.id));
    }

    const removeFromList = (controller: Controller) => {
        setAddedControllerList(prev => prev.filter(c => c.id !== controller.id));
        setControllerList(prev => [...prev, controller]);
    };

    const saveAll = async () => {
        if (!sceneForm || addedControllerList.length === 0) {
            console.error("Scene form not filled");
            return;
        }

        const controllerValues: ControllerValue[] = addedControllerList.map(ctrl => ({
            id: ctrl.id,
            controllerName: ctrl.name,
            value: ctrl.value
        }));

        const scene = await AddScene({
            name: sceneForm.name,
            description: sceneForm.description,
            image: sceneForm.image,
            controllerValue: controllerValues
        });

        AddSceneTimeslot({
            sceneId: scene.id!,
            startTime: sceneForm.startTime,
            endTime: sceneForm.endTime
        });

        if (isErrorScene || isErrorSceneTimeSlot) console.log("Scene form not filled");
        if (isPendingScene || isPendingSceneTimeSlot) console.log("Scene form not filled");
    }

    return (
        <Box
            sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                bgcolor: 'background.default',
                p: 2
            }}
        >
            <Stack direction="column" spacing={4} alignItems="center">
                <Typography variant="h4" component="h1" gutterBottom>
                    Scene toevoegen
                </Typography>

                <Stack direction={{ xs: 'column', md: 'row' }} spacing={6} alignItems="flex-start">
                    <Stack spacing={3} minWidth={100}>
                        <AddSceneForm onSave={setSceneForm} />
                        <ControllerValueList controller={addedControllerList} onDelete={removeFromList} />
                        <Button
                            variant="contained"
                            color="primary"
                            size="large"
                            onClick={saveAll}
                            sx={{ alignSelf: 'center', mt: 2 }}
                        >
                            Save All
                        </Button>
                    </Stack>

                    <List
                        sx={{
                            width: 360,
                            bgcolor: 'background.paper',
                            maxHeight: 400,
                            overflowY: 'auto',
                            borderRadius: 2,
                            boxShadow: 1
                        }}
                    >
                        <Stack spacing={1}>
                            {controllerList?.map(controller => (
                                <MenuItem key={controller.id}>
                                    <ListItemIcon>
                                        <IconButton edge="start" onClick={() => addToList(controller)}>
                                            <AddIcon />
                                        </IconButton>
                                    </ListItemIcon>
                                    <ListItemText primary={controller.name} />
                                </MenuItem>
                            ))}
                        </Stack>
                    </List>
                </Stack>
            </Stack>
        </Box>
    )
}
