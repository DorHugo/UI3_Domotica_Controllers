// components/Scene/SceneEditor.tsx
import {useAllControllers} from "../../hooks/useController.ts";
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
    Typography,
    Alert
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import SaveIcon from "@mui/icons-material/Save";
import type {Controller} from "../../model/Controller.ts";
import {useEffect, useState} from "react";
import type {ControllerValue} from "../../model/Scene.ts";
import {type generalUserScene, UserSceneForm} from "./Scene/UserSceneForm.tsx";
import {ControllerValueList} from "../Scene/ControllerValueList.tsx";
import { Link } from "react-router";

interface UserSceneEditorProps {
    title: string;
    initialScene: generalUserScene;
    rangedControllers?: Controller[];
    onSave: (scene: generalUserScene, controllers: ControllerValue[]) => void;
    isPending: boolean;
    redirectTo: string;
}

export function UserSceneEditor({title, initialScene, rangedControllers = [], onSave, isPending, redirectTo}: UserSceneEditorProps) {
    const {isLoading, isError, controllers} = useAllControllers();

    const [addedControllerList, setAddedControllerList] = useState<Controller[]>(rangedControllers);
    const [controllerList, setControllerList] = useState<Controller[]>(controllers ?? []);
    const [sceneForm, setSceneForm] = useState<generalUserScene>(initialScene);
    const [showError, setShowError] = useState(false);
    const [formHasChanges, setFormHasChanges] = useState(false);

    useEffect(() => {
        if (controllers) {
            const addedIds = addedControllerList.map(c => c.id);
            const filtered = controllers.filter(c => !addedIds.includes(c.id));
            setControllerList(filtered);
        }
    }, [controllers, addedControllerList]);

    if (isLoading) {
        return (
            <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "400px" }}>
                <CircularProgress/>
            </Box>
        );
    }

    if (isError || !controllers) {
        return (
            <Box sx={{ display: "flex", justifyContent: "center", p: 3 }}>
                <Alert severity="error">Error loading controllers</Alert>
            </Box>
        );
    }

    const addToList = (controller: Controller) => {
        setAddedControllerList(prev => [...prev, controller]);
        setControllerList(prev => prev.filter(c => c.id !== controller.id));
        setShowError(false);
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

    const handleFormUpdate = (scene: generalUserScene) => {
        setSceneForm(scene);
        setFormHasChanges(false);
    };

    const handleFormChange = (hasChanges: boolean) => {
        setFormHasChanges(hasChanges);
    };

    const handleFinalSave = () => {
        // Check if form has unsaved changes
        if (formHasChanges) {
            setShowError(true);
            return;
        }

        // Check if at least one controller is added
        if (addedControllerList.length === 0) {
            setShowError(true);
            return;
        }

        setShowError(false);

        const controllerValues: ControllerValue[] = addedControllerList.map(ctrl => ({
            id: ctrl.id,
            controllerName: ctrl.name,
            value: ctrl.value
        }));

        onSave(sceneForm, controllerValues);
    };

    const canSave = !formHasChanges && addedControllerList.length > 0;
    const errorMessage = formHasChanges
        ? "Please save the scene details first before saving the complete scene."
        : "Please add at least one controller to the scene before saving.";

    return (
        <Box
            sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                bgcolor: 'background.default',
                p: 2,
                minHeight: '100vh'
            }}
        >
            <Stack direction="column" spacing={4} alignItems="center" sx={{ width: '100%', maxWidth: '1200px' }}>
                <Typography variant="h4" component="h1" fontWeight="bold" textAlign="center">
                    {title}
                </Typography>

                <Stack direction={{xs: 'column', md: 'row'}} spacing={6} alignItems="flex-start" sx={{ width: '100%' }}>
                    {/* Left Column - Form and Controllers */}
                    <Stack spacing={3} sx={{ flex: 1, minWidth: 400 }}>
                        <Box
                            sx={{
                                bgcolor: 'background.paper',
                                borderRadius: 2,
                                boxShadow: 1,
                                p: 3
                            }}
                        >
                            <UserSceneForm
                                onSave={handleFormUpdate}
                                scene={sceneForm}
                                onChangeDetected={handleFormChange}
                            />
                        </Box>

                        {showError && (
                            <Alert severity="error" onClose={() => setShowError(false)}>
                                {errorMessage}
                            </Alert>
                        )}

                        <Box
                            sx={{
                                bgcolor: 'background.paper',
                                borderRadius: 2,
                                boxShadow: 1,
                                p: 3
                            }}
                        >
                            <Typography variant="h6" gutterBottom fontWeight="600">
                                Added Controllers
                            </Typography>
                            <ControllerValueList
                                controller={addedControllerList}
                                onDelete={removeFromList}
                                onChange={updateController}
                            />
                        </Box>

                        <Button
                            variant="contained"
                            color="success"
                            size="large"
                            startIcon={<SaveIcon />}
                            onClick={handleFinalSave}
                            disabled={!canSave || isPending}
                            fullWidth
                            sx={{ py: 1.5 }}
                            component={Link}
                            to={redirectTo}
                        >
                            {isPending ? "Saving Scene..." : "Save Complete Scene"}
                        </Button>
                    </Stack>

                    <Box
                        sx={{
                            flex: 1,
                            minWidth: 360,
                            maxWidth: 500
                        }}
                    >
                        <Box
                            sx={{
                                bgcolor: 'background.paper',
                                borderRadius: 2,
                                boxShadow: 1,
                                p: 2
                            }}
                        >
                            <Typography variant="h6" gutterBottom fontWeight="600" sx={{ px: 1 }}>
                                Available Controllers
                            </Typography>
                            <List
                                sx={{
                                    maxHeight: 500,
                                    overflowY: 'auto'
                                }}
                            >
                                {controllerList.length === 0 ? (
                                    <Box sx={{ p: 3, textAlign: 'center' }}>
                                        <Typography variant="body2" color="text.secondary">
                                            No controllers available. All controllers have been added.
                                        </Typography>
                                    </Box>
                                ) : (
                                    <Stack spacing={1}>
                                        {controllerList.map(controller => (
                                            <MenuItem
                                                key={controller.id}
                                                sx={{
                                                    borderRadius: 1,
                                                    '&:hover': {
                                                        bgcolor: 'action.hover'
                                                    }
                                                }}
                                            >
                                                <ListItemIcon>
                                                    <IconButton
                                                        edge="start"
                                                        onClick={() => addToList(controller)}
                                                        color="primary"
                                                        size="small"
                                                    >
                                                        <AddIcon/>
                                                    </IconButton>
                                                </ListItemIcon>
                                                <ListItemText primary={controller.name}/>
                                            </MenuItem>
                                        ))}
                                    </Stack>
                                )}
                            </List>
                        </Box>
                    </Box>
                </Stack>
            </Stack>
        </Box>
    );
}