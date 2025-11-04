// UserSceneForm.tsx
import {Button, Stack} from "@mui/material";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {userSceneSchema, type UserSceneSchemaValues} from "../../../validation/userSceneSchema.ts";
import {UserSceneGenaralFormFields} from "./UserSceneFormFields.tsx";
import {useEffect} from "react";

export interface generalUserScene {
    id?: number;
    name: string;
    description: string | null;
    image: string | null;
}

interface AddUserSceneFormProps {
    scene: generalUserScene;
    onSave: (scene: generalUserScene) => void;
    onChangeDetected?: (hasChanges: boolean) => void;
}

export function UserSceneForm({onSave, scene, onChangeDetected}: AddUserSceneFormProps) {
    const {
        register,
        handleSubmit,
        watch,
        formState: {errors},
    } = useForm<UserSceneSchemaValues>({
        resolver: zodResolver(userSceneSchema),
        values: scene,
        mode: "onChange"
    });

    const currentValues = watch();

    const hasChanges = JSON.stringify(scene) !== JSON.stringify(currentValues);
    const hasErrors = Object.keys(errors).length !== 0;

    useEffect(() => {
        if (onChangeDetected) {
            onChangeDetected(hasChanges);
        }
    }, [hasChanges, onChangeDetected]);

    const onSubmit = async (data: UserSceneSchemaValues) => {
        onSave(data);
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <Stack spacing={2}>
                <UserSceneGenaralFormFields sceneRegister={register} sceneErrors={errors}/>
                <Button
                    variant="contained"
                    color="primary"
                    type="submit"
                    disabled={hasErrors || !hasChanges}
                    fullWidth
                >
                    Save Scene Details
                </Button>
            </Stack>
        </form>
    );
}