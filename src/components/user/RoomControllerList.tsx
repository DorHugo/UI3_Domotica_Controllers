import type {Room} from "../../model/Room.ts";
import {Avatar, Box, Button, Chip, CircularProgress, Switch, Typography} from "@mui/material";
import {useAllControllersFromRoom, useUpdateController} from "../../hooks/useController.ts";
import {ControllerType} from "../../model/ControllerType.ts";
import {ControllerTypeInput} from "../Controller/ControllerTypeInput.tsx";
import type {Controller} from "../../model/Controller.ts";

interface RoomControllerListProps {
    room: Room;
    searchQuery: string;
}

export function RoomControllerList({room, searchQuery}: RoomControllerListProps) {
    const {isLoading, isError, controllers} = useAllControllersFromRoom(room.id!)
    const {isPending:isPendingController, isError:isErrorController, updateControllerMutation} = useUpdateController()


    if (isLoading) return <CircularProgress/>
    if (isError || !controllers) return <div>Error: {isError}</div>


    const filteredControllers = controllers.filter(controller => {
        const query = searchQuery.toLowerCase();
        const controllerTypeName = ControllerType[controller.type].toLowerCase();
        const roomName = room.name.toLowerCase();

        return controllerTypeName.includes(query) || roomName.includes(query);
    });

    if (filteredControllers.length === 0) {
        return null;
    }


    const handleSwitchToggle = (controller:Controller) => {
        if(controller.value !== 0){
            controller.value = 0
        }else{
            controller.value = 1
        }
        updateControllerMutation(controller)

        if(isPendingController)
            return <CircularProgress/>
        if(isErrorController)
            return <div>Error!</div>
    }

    const handleSliderChange = (controller:Controller,value:number) => {
        controller.value = value
        updateControllerMutation(controller)

        if(isPendingController)
            return <CircularProgress/>
        if(isErrorController)
            return <div>Error!</div>
    }
    return (
        filteredControllers.map(controller => (
            <Box key={controller.id}>
                <Box sx={{display: 'flex', alignItems: 'center', gap: 2, mb: 2}}>
                    <Avatar sx={{
                        width: {xs: 40, md: 48},
                        height: {xs: 40, md: 48}
                    }}>
                        {controller.type}
                    </Avatar>
                    <Box sx={{flex: 1}}>
                        <Typography variant="subtitle1" fontWeight="600"
                                    sx={{fontSize: {xs: '0.9rem', md: '1rem'}}}>
                            {room.name}
                        </Typography>
                        <Chip
                            label={ControllerType[controller.type]}
                            size="small"
                            sx={{
                                height: 20,
                                fontSize: 10,
                                fontWeight: 600,
                                mb: 1
                            }}
                        />
                        <Box sx={{display: 'flex', alignItems: 'center', gap: 2, mt: 1}}>
                            {controller.type === ControllerType.Lock ? (
                                <Box sx={{flex: 1, display: 'flex', alignItems: 'center', gap: 2}}>
                                    <Typography variant="body2" sx={{
                                        fontWeight: 600,
                                        color: controller.value === 1 ? '#4CAF50' : '#F44336'
                                    }}>
                                        {controller.value === 1 ? 'Locked' : 'Unlocked'}
                                    </Typography>
                                    <Button
                                        variant="outlined"
                                        size="small"
                                        disabled={controller.value === 0}
                                        onClick={() => handleSliderChange(controller, controller.value === 1 ? 0 : 1)}
                                        sx={{minWidth: 80}}
                                    >
                                        {controller.value === 1 ? 'Unlock' : 'Lock'}
                                    </Button>
                                </Box>
                            ) : (
                                <>
                                    <ControllerTypeInput type={controller.type} value={controller.value} onChange={(newValue) => handleSliderChange(controller, newValue)}/>
                                    <Typography
                                        variant="body2"
                                        sx={{
                                            minWidth: {xs: 45, md: 55},
                                            fontWeight: 600,
                                            color: '#757575',
                                            fontSize: {xs: '0.8rem', md: '0.875rem'}
                                        }}
                                    >
                                        {controller.value}
                                    </Typography>
                                </>
                            )}
                        </Box>
                    </Box>
                    <Switch
                        checked={controller.value === 0}
                        onChange={() => handleSwitchToggle(controller)}
                        color="primary"
                    />
                </Box>
            </Box>
        ))
    )
}