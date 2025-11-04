// components/Scene/SceneEditor.tsx
import { useAllControllers } from "../../hooks/useController.ts";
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
import type { Controller } from "../../model/Controller.ts";
import { useEffect, useState } from "react";
import type { ControllerValue, SceneTimeslot } from "../../model/Scene.ts";
import { Link } from "react-router";
import { type generalScene, SceneForm } from "./SceneForm.tsx";
import { ControllerValueList } from "./ControllerValueList.tsx";

interface SceneEditorProps {
    title: string;
    initialScene: generalScene;
    rangedControllers?: Controller[];
    onSave: (scene: generalScene, controllers: ControllerValue[], timeslot: SceneTimeslot) => void;
    isPending: boolean;
    redirectTo: string;
}

export function SceneEditor({ title, initialScene, rangedControllers = [], onSave, isPending, redirectTo }: SceneEditorProps) {
    const { isLoading, isError, controllers } = useAllControllers();

    const [addedControllerList, setAddedControllerList] = useState<Controller[]>(rangedControllers);
    const [controllerList, setControllerList] = useState<Controller[]>(controllers ?? []);
    const [sceneForm, setSceneForm] = useState<generalScene>(initialScene);

    useEffect(() => {
        if (controllers) {
            const addedIds = addedControllerList.map(c => c.id);
            const filtered = controllers.filter(c => !addedIds.includes(c.id));
            setControllerList(filtered);
        }
    }, [controllers, addedControllerList]);

    if (isLoading) return <CircularProgress />;
    if (isError || !controllers) return <div>Error loading controllers</div>;

    const addToList = (controller: Controller) => {
        setAddedControllerList(prev => [...prev, controller]);
        setControllerList(prev => prev.filter(c => c.id !== controller.id));
    };

    const removeFromList = (controller: Controller) => {
        setAddedControllerList(prev => prev.filter(c => c.id !== controller.id));
        setControllerList(prev => [...prev, controller]);
    };

    const updateController = (controller: Controller) => {
        setAddedControllerList(prev =>
            prev.map(c => (c.id === controller.id ? controller : c))
        );
    };

    const handleSave = async () => {
        if (!sceneForm || addedControllerList.length === 0) {
            console.error("Scene form not filled or no controllers added");
            return;
        }

        const controllerValues: ControllerValue[] = addedControllerList.map(ctrl => ({
            id: ctrl.id,
            controllerName: ctrl.name,
            value: ctrl.value
        }));

        const sceneTimeSlot: SceneTimeslot = {
            startTime: sceneForm.startTime,
            endTime: sceneForm.endTime
        };

        onSave(sceneForm, controllerValues, sceneTimeSlot);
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
                    {title}
                </Typography>

                <Stack direction={{ xs: 'column', md: 'row' }} spacing={6} alignItems="flex-start">
                    <Stack spacing={3} minWidth={100}>
                        <SceneForm onSave={setSceneForm} scene={sceneForm!} />
                        <ControllerValueList
                            controller={addedControllerList}
                            onDelete={removeFromList}
                            onChange={updateController}
                        />
                        <Button
                            variant="contained"
                            color="primary"
                            size="large"
                            onClick={handleSave}
                            disabled={isPending}
                            sx={{ alignSelf: 'center', mt: 2 }}
                            component={Link}
                            to={redirectTo}
                        >
                            {isPending ? "Saving..." : "Save All"}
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
    );
}