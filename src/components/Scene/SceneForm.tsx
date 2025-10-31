import {Button, Stack,} from "@mui/material";
import {SceneGenaralFormFields} from "./SceneGenaralFormFields.tsx";
import {sceneSchema, type SceneSchemaValues} from "../../validation/sceneSchema.ts";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";

export interface generalScene{
    id?: number;
    name: string;
    description: string | null;
    image: string | null;
    startTime:string;
    endTime:string;
}

interface AddSceneFormProps {
    scene:generalScene;
    onSave: (scene: generalScene) => void
}


export function SceneForm({onSave,scene}:AddSceneFormProps) {

    const {
        register,
        handleSubmit,
        reset,
        watch,
        formState: {errors},
    } = useForm<SceneSchemaValues>({
        resolver: zodResolver(sceneSchema),
        values:scene,
        mode: "onChange"
    });

    const currentValues = watch()
    const onSubmit = async (data: SceneSchemaValues) => {
        onSave(data)
        reset()
    };

    return (
            <form onSubmit={handleSubmit(onSubmit)}>
                <Stack spacing={2} sx={{width: '400px'}}>
                            <SceneGenaralFormFields sceneRegister={register} sceneErrors={errors} />
                    <Button variant="contained" color="success" type="submit"
                            disabled={Object.keys(errors).length !== 0 || JSON.stringify(scene) === JSON.stringify(currentValues)}>
                        Save
                    </Button>
                </Stack>
            </form>
    );
}
