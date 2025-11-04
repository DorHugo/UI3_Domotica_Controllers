// pages/User/updateUserScene.tsx
import { useParams } from "react-router";
import { useUpdateUserScene, useUserScene } from "../../hooks/useUserScene.ts";
import { CircularProgress } from "@mui/material";
import type { generalUserScene } from "../../components/user/Scene/UserSceneForm.tsx";
import type { ControllerValue } from "../../model/Scene.ts";
import { UserSceneEditor } from "../../components/user/UserSceneEditor.tsx";
import { useRangeControllers } from "../../hooks/useController.ts";

export function UpdateUserScenePage() {
    const { id } = useParams<{ id: string }>();
    const { isLoading, isError, userScene } = useUserScene(Number(id));
    const { isPending, UpdateUserScene } = useUpdateUserScene();

    const initialControllerIds = userScene?.controllerValue?.map(c => c.id!) ?? [];

    const {
        isError: controllerRangeError,
        isLoading: controllerRangeLoading,
        controllers: controllerRange
    } = useRangeControllers(initialControllerIds);

    // Loading states
    if (isLoading || controllerRangeLoading) return <CircularProgress />;
    if (isError || !userScene) return <div>Error loading scene</div>;
    if (controllerRangeError || !controllerRange) return <div>Error loading controllers</div>;

    const handleSave = (sceneForm: generalUserScene, controllerValues: ControllerValue[]) => {
        UpdateUserScene({
            id: userScene.id,
            name: sceneForm.name,
            description: sceneForm.description,
            image: sceneForm.image,
            isActive: false,
            controllerValue: controllerValues
        });
    };

    return (
        <UserSceneEditor
            title="Scene bewerken"
            initialScene={userScene}
            rangedControllers={controllerRange}
            onSave={handleSave}
            isPending={isPending}
            redirectTo="/user/dashboard"
        />
    );
}