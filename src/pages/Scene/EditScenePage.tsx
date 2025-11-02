import {useScene} from "../../hooks/useScene.ts";
import {CircularProgress} from "@mui/material";
import {TransformScenePage} from "../../components/Scene/TransformScenePage.tsx";
import {useParams} from "react-router";



export function EditScenePage() {
    const { id } = useParams<{ id: string }>();
    const sceneId = Number(id);

    const { isLoading, isError, scene } = useScene(sceneId);

    if (isLoading ) return <CircularProgress />;

    if (isError ) return <div>Error</div>;

    if (!scene ) return <div>Loading...</div>;

    return <TransformScenePage scene={scene} />;
}