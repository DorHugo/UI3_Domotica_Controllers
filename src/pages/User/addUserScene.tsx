// pages/User/addUserScene.tsx
import { useAddUserScene } from "../../hooks/useUserScene.ts";
import type { generalUserScene } from "../../components/user/Scene/UserSceneForm.tsx";
import type { ControllerValue } from "../../model/Scene.ts";
import {UserSceneEditor} from "../../components/user/UserSceneEditor.tsx";

export function AddUserScenePage() {
    const { isPending, AddUserScene } = useAddUserScene();

    const handleSave = (sceneForm: generalUserScene, controllerValues: ControllerValue[]) => {
        AddUserScene({
            name: sceneForm.name,
            description: sceneForm.description,
            image: sceneForm.image,
            isActive: false,
            controllerValue: controllerValues
        });
    };

    return (
        <UserSceneEditor
            title="Scene toevoegen"
            onSave={handleSave}
            initialScene={{
                name:"",
                description:"",
                image:""
            }}
            isPending={isPending}
            redirectTo="/user/dashboard"
        />
    );
}