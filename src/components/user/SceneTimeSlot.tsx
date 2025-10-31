import type {Scene} from "../../model/Scene.ts";
import {useSceneTimeSlot} from "../../hooks/useScene.ts";
import {CircularProgress} from "@mui/material";

interface SceneTimeSlotProp {
    scene:Scene;
}

export function SceneTimeSlotDiv({scene}:SceneTimeSlotProp) {
    const {isLoading,isError,sceneTimeSlot} = useSceneTimeSlot(scene.id!)

    if(isLoading) return <CircularProgress />;
    if(isError || !sceneTimeSlot) return <div>Error</div>;

    return (<div>{sceneTimeSlot.startTime} : {sceneTimeSlot.endTime}</div>)
}