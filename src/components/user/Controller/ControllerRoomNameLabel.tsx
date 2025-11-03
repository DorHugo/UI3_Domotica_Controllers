import type {Controller} from "../../../model/Controller.ts";
import {CircularProgress} from "@mui/material";
import {useRoom} from "../../../hooks/useRoom.ts";


interface ControllerRoomNameLabelProps{
    controller:Controller;
}

export function ControllerRoomNameLabel({controller}:ControllerRoomNameLabelProps) {
    const {
        isError,
        isLoading,
        room
    } = useRoom(controller.roomId!);

    if(isLoading) return <CircularProgress />;
    if(isError || !room) return <div>Error</div>;

    return <label>{room.name}</label>
}