// pages/Scene/EditScenePage.tsx
import { useParams } from "react-router";
import { useUpdateScene, useScene } from "../../hooks/useScene.ts";
import { CircularProgress } from "@mui/material";
import type { generalScene } from "../../components/Scene/SceneForm.tsx";
import type { ControllerValue, SceneTimeslot } from "../../model/Scene.ts";
import { SceneEditor } from "../../components/Scene/SceneEditor.tsx";
import { useRangeControllers } from "../../hooks/useController.ts";

export function EditScenePage() {
    const { id } = useParams<{ id: string }>();
    const { isLoading, isError, scene } = useScene(Number(id));
    const { isPending, UpdateScene } = useUpdateScene();

    const initialControllerIds = scene?.controllerValue?.map(c => c.id!) ?? [];

    const {
        isError: controllerRangeError,
        isLoading: controllerRangeLoading,
        controllers: controllerRange
    } = useRangeControllers(initialControllerIds);

    // Loading states
    if (isLoading || controllerRangeLoading) return <CircularProgress />;
    if (isError || !scene) return <div>Error loading scene</div>;
    if (controllerRangeError || !controllerRange) return <div>Error loading controllers</div>;

    const handleSave = (sceneForm: generalScene, controllerValues: ControllerValue[], sceneTimeSlot: SceneTimeslot) => {
        UpdateScene({
            id: scene.id,
            name: sceneForm.name,
            description: sceneForm.description,
            image: sceneForm.image,
            controllerValue: controllerValues,
            sceneTimeSlot: sceneTimeSlot
        });
    };

    return (
        <SceneEditor
            title="Scene bewerken"
            initialScene={{
                id: scene.id,
                name: scene.name,
                description: scene.description,
                image: scene.image,
                startTime: scene.sceneTimeSlot?.startTime ?? "",
                endTime: scene.sceneTimeSlot?.endTime ?? ""
            }}
            rangedControllers={controllerRange}
            onSave={handleSave}
            isPending={isPending}
            redirectTo="/admin/scenes"
        />
    );
}