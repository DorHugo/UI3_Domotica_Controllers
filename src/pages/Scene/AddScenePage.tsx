// pages/Scene/AddScenePage.tsx
import { useAddScene } from "../../hooks/useScene.ts";
import type { generalScene } from "../../components/Scene/SceneForm.tsx";
import type { ControllerValue, SceneTimeslot } from "../../model/Scene.ts";
import { SceneEditor } from "../../components/Scene/SceneEditor.tsx";

export function AddScenePage() {
    const { isPending, AddScene } = useAddScene();

    const handleSave = (sceneForm: generalScene, controllerValues: ControllerValue[], sceneTimeSlot: SceneTimeslot) => {
        AddScene({
            name: sceneForm.name,
            description: sceneForm.description,
            image: sceneForm.image,
            controllerValue: controllerValues,
            sceneTimeSlot: sceneTimeSlot
        });
    };

    return (
        <SceneEditor
            title="Scene toevoegen"
            onSave={handleSave}
            initialScene={{
                name: "",
                description: "",
                image: "",
                startTime: "",
                endTime: ""
            }}
            isPending={isPending}
            redirectTo="/admin/scenes"
        />
    );
}