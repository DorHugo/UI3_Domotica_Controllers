import {type generalScene, SceneForm} from "./SceneForm.tsx";
import {useAllControllers, useRangeControllers} from "../../hooks/useController.ts";
import {
    Box,
    Button,
    CircularProgress,
    IconButton,
    List,
    ListItemIcon,
    ListItemText,
    MenuItem,
    Stack,
    Typography
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import type {Controller} from "../../model/Controller.ts";
import {useEffect, useState} from "react";
import {ControllerValueList} from "./ControllerValueList.tsx";
import {useAddScene, useAddSceneTimeSlot, useUpdateScene, useUpdateSceneTimeslot} from "../../hooks/useScene.ts";
import type {ControllerValue, Scene} from "../../model/Scene.ts";
import {Link} from "react-router";
import type {SceneTimeslot} from "../../model/SceneTimeslot.ts";

interface editScenePageProps {
    scene?: Scene;
    sceneTimeSlot?: SceneTimeslot;
}

export function TransformScenePage({scene, sceneTimeSlot}: editScenePageProps) {
    //inladen
    const {isLoading, isError, controllers} = useAllControllers();
    const ids: number[] = scene?.controllerValue?.map(c => c.id!) ?? [];
    const {
        isError: controllerRangeError,
        isLoading: controllerRangeLoading,
        controllers: controllerRange
    } = useRangeControllers(ids)


    //zetten van de lists
    const [addedControllerList, setAddedControllerList] = useState<Controller[]>(controllerRange ?? [])
    const [controllerList, setControllerList] = useState<Controller[]>(controllers ?? [])

    const {isPending: isPendingScene, isError: isErrorScene, AddScene} = useAddScene()
    const {isPending: isPendingSceneupdate, isError: isErrorSceneupdate, UpdateScene} = useUpdateScene()
    const {isPending: isPendingSceneTimeslotupdate, isError: isErrorSceneTimeslotupdate, UpdateSceneTimeslot} = useUpdateSceneTimeslot()

    const {isPending: isPendingSceneTimeSlot, isError: isErrorSceneTimeSlot, AddSceneTimeslot} = useAddSceneTimeSlot()


    const [sceneForm, setSceneForm] = useState<generalScene>({
        id: scene?.id ?? undefined,
        name: scene?.name ?? "",
        description: scene?.description ?? "",
        image: scene?.image ?? "",
        startTime: sceneTimeSlot?.startTime ?? "",
        endTime: sceneTimeSlot?.endTime ?? "",
    });
    useEffect(() => {
        if (controllerRange && controllers) {
            const rangeIds = controllerRange.map(c => c.id);
            const filteredControllers = controllers.filter(controller =>
                !rangeIds.includes(controller.id!)
            );
            setAddedControllerList(controllerRange);
            setControllerList(filteredControllers);
        }
    }, [controllerRange, controllers]);

    if (isLoading || controllerRangeError) return <CircularProgress/>;
    if (isError || !controllers || controllerRangeLoading) return <div>Error</div>;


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
        if (!scene) {
            const scenes = await AddScene({
                name: sceneForm.name,
                description: sceneForm.description,
                image: sceneForm.image,
                controllerValue: controllerValues
            });
            AddSceneTimeslot({
                id: scenes.id!,
                startTime: sceneForm.startTime,
                endTime: sceneForm.endTime
            });
        } else {
            UpdateScene({
                id:scene.id,
                name: sceneForm.name,
                description: sceneForm.description,
                image: sceneForm.image,
                controllerValue: controllerValues
            })
            UpdateSceneTimeslot({
                id: scene.id!,
                startTime: sceneForm.startTime,
                endTime: sceneForm.endTime
            });
        }

        if (isErrorScene || isErrorSceneTimeSlot) console.log("Scene form not filled");
        if (isPendingScene || isPendingSceneTimeSlot) console.log("Scene form not filled");
        if (isPendingSceneupdate || isErrorSceneupdate) console.log("Scene form not filled");
        if (isPendingSceneTimeslotupdate || isErrorSceneTimeslotupdate) console.log("Scene form not filled");
    }

    const updateController = (controller: Controller) => {
        setAddedControllerList(prev =>
            prev.map(c => (c.id === controller.id ? controller : c))
        );
    };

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

                <Stack direction={{xs: 'column', md: 'row'}} spacing={6} alignItems="flex-start">
                    <Stack spacing={3} minWidth={100}>
                        <SceneForm onSave={setSceneForm} scene={sceneForm!}/>
                        <ControllerValueList controller={addedControllerList} onDelete={removeFromList}
                                             onChange={updateController}/>
                        <Button
                            variant="contained"
                            color="primary"
                            size="large"
                            onClick={saveAll}
                            sx={{alignSelf: 'center', mt: 2}}
                            component={Link}
                            to={"/admin/scenes"}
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
                                            <AddIcon/>
                                        </IconButton>
                                    </ListItemIcon>
                                    <ListItemText primary={controller.name}/>
                                </MenuItem>
                            ))}
                        </Stack>
                    </List>
                </Stack>
            </Stack>
        </Box>
    )
}
