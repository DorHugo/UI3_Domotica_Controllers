import type {Room} from "../../model/Room.ts";
import {Avatar, Box, Button, Chip, CircularProgress, Switch, Typography} from "@mui/material";
import {useAllControllersFromRoom} from "../../hooks/useController.ts";
import {ControllerType} from "../../model/ControllerType.ts";
import {ControllerTypeInput} from "../Controller/ControllerTypeInput.tsx";

interface RoomControllerListProps {
    room: Room;
}

export function RoomControllerList({room}: RoomControllerListProps) {
    const {isLoading, isError, controllers} = useAllControllersFromRoom(room.id!)

    if (isLoading) return <CircularProgress/>
    if (isError || !controllers) return <div>Error: {isError}</div>
    return (

        controllers.map(controller => (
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
                                        // TODO onClick={() => handleSliderChange(controller.id, controller.value === 1 ? 0 : 1)}
                                        sx={{minWidth: 80}}
                                    >
                                        {controller.value === 1 ? 'Unlock' : 'Lock'}
                                    </Button>
                                </Box>
                            ) : (
                                <>
                                    <ControllerTypeInput type={controller.type} value={controller.value} onChange={() => console.log("veranering")}/>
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
                        //TO DO onChange={() => handleSwitchToggle(controller.id)}
                        color="primary"
                    />
                </Box>
            </Box>
        ))
    )
}