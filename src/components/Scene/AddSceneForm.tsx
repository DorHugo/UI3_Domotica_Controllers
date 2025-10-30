import {Button, Stack,} from "@mui/material";
import {SceneGenaralFormFields} from "./SceneGenaralFormFields.tsx";
import {sceneSchema, type SceneSchemaValues} from "../../validation/sceneSchema.ts";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";

export interface generalScene{
    name: string;
    description: string | null;
    image: string | null;
    startTime:string;
    endTime:string;
}

interface AddSceneFormProps {
    onSave: (scene: generalScene) => void
}


export function AddSceneForm({onSave}:AddSceneFormProps) {

    const {
        register,
        handleSubmit,
        reset,
        formState: {errors},
    } = useForm<SceneSchemaValues>({
        resolver: zodResolver(sceneSchema),
        mode: "onChange"
    });

    const onSubmit = async (data: SceneSchemaValues) => {
        onSave(data)
        reset()
    };

    return (
            <form onSubmit={handleSubmit(onSubmit)}>
                <Stack spacing={2} sx={{width: '400px'}}>
                            <SceneGenaralFormFields sceneRegister={register} sceneErrors={errors} />
                    <Button variant="contained" color="success" type="submit"
                            disabled={Object.keys(errors).length !== 0}>
                        Save
                    </Button>
                </Stack>
            </form>
    );
}
