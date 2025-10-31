import {useScene, useSceneTimeSlot} from "../hooks/useScene.ts";
import {CircularProgress} from "@mui/material";
import {TransformScenePage} from "../components/Scene/TransformScenePage.tsx";
import {useParams} from "react-router";



export function EditScenePage() {
    const { id } = useParams<{ id: string }>();
    const sceneId = Number(id);

    const { isLoading, isError, scene } = useScene(sceneId);
    const { isLoading: sceneTimeSlotLoading, isError: sceneTimeSlotError, sceneTimeSlot } = useSceneTimeSlot(scene?.id ?? 0);

    if (isLoading || sceneTimeSlotLoading) return <CircularProgress />;

    if (isError || sceneTimeSlotError) return <div>Error</div>;

    if (!scene || !sceneTimeSlot) return <div>Loading...</div>;

    return <TransformScenePage sceneTimeSlot={sceneTimeSlot} scene={scene} />;
}