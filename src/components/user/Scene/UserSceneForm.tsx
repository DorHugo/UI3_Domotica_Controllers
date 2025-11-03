import {Button, Stack,} from "@mui/material";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {userSceneSchema, type UserSceneSchemaValues} from "../../../validation/userSceneSchema.ts";
import {UserSceneGenaralFormFields} from "./UserSceneFormFields.tsx";

export interface generalUserScene{
    id?: number;
    name: string;
    description: string | null;
    image: string | null;
}

interface AddUserSceneFormProps {
    scene:generalUserScene;
    onSave: (scene: generalUserScene) => void
}


export function UserSceneForm({onSave,scene}:AddUserSceneFormProps) {

    const {
        register,
        handleSubmit,
        reset,
        watch,
        formState: {errors},
    } = useForm<UserSceneSchemaValues>({
        resolver: zodResolver(userSceneSchema),
        values:scene,
        mode: "onChange"
    });

    const currentValues = watch()
    const onSubmit = async (data: UserSceneSchemaValues) => {
        onSave(data)
        reset()
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <Stack spacing={2} sx={{width: '400px'}}>
                <UserSceneGenaralFormFields sceneRegister={register} sceneErrors={errors} />
                <Button variant="contained" color="success" type="submit"
                        disabled={Object.keys(errors).length !== 0 || JSON.stringify(scene) === JSON.stringify(currentValues)}>
                    Save
                </Button>
            </Stack>
        </form>
    );
}
