import {useAllControllers} from "../../hooks/useController.ts";
import {Box, Button, IconButton, List, ListItemIcon, ListItemText, MenuItem, Stack, Typography} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import type {Controller} from "../../model/Controller.ts";
import {useEffect, useState} from "react";
import type {ControllerValue} from "../../model/Scene.ts";
import {Link} from "react-router";
import {type generalUserScene, UserSceneForm} from "../../components/user/Scene/UserSceneForm.tsx";
import {useAddUserScene} from "../../hooks/useUserScene.ts";
import {ControllerValueList} from "../../components/Scene/ControllerValueList.tsx";


export function AddUserScenePage() {
    //inladen
    const {isLoading, isError, controllers} = useAllControllers();


    const [addedControllerList, setAddedControllerList] = useState<Controller[]>([])
    const [controllerList, setControllerList] = useState<Controller[]>(controllers ?? [])

    const {isPending: isPendingUserScene, isError: isErrorUserScene, AddUserScene} = useAddUserScene()

    const [sceneForm, setSceneForm] = useState<generalUserScene | null>();

    useEffect(() => {
        if (controllers) {
            setControllerList(controllers);
        }
    }, [controllers]);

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

        AddUserScene({
            name:sceneForm.name,
            description:sceneForm.description,
            image:sceneForm.image,
            isActive:false,
            controllerValue:controllerValues
        })
    }

    if (isErrorUserScene) console.log("Scene form not filled");
    if (isPendingUserScene || isLoading) console.log("Scene form not filled");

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
                        <UserSceneForm onSave={setSceneForm} scene={sceneForm!}/>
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
