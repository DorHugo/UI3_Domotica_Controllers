import {Box, TextField} from "@mui/material";
import type {FieldErrors, UseFormRegister} from "react-hook-form";
import type {UserSceneSchemaValues} from "../../../validation/userSceneSchema.ts";


interface UserSceneFormFieldsProps {
    sceneRegister: UseFormRegister<UserSceneSchemaValues>;
    sceneErrors: FieldErrors<UserSceneSchemaValues>;
}

export function UserSceneGenaralFormFields({sceneRegister, sceneErrors}: UserSceneFormFieldsProps) {
    return (
        <Box display="flex" flexDirection="column" gap={3}>
            <TextField
                label="Naam"
                placeholder="Naam verdieping / kamer"
                error={!!sceneErrors.name}
                helperText={sceneErrors.name?.message}
                autoComplete="name"
                {...sceneRegister("name")}
                slotProps={{inputLabel: {shrink: true}}}/>
            <TextField
                label="Description"
                placeholder="Description"
                error={!!sceneErrors.description}
                helperText={sceneErrors.description?.message}
                autoComplete="description"
                fullWidth
                {...sceneRegister("description")}
                slotProps={{inputLabel: {shrink: true}}}
            />
            <TextField
                label="imgage Url"
                placeholder="imgage Url"
                type="string"
                error={!!sceneErrors.image}
                helperText={sceneErrors.image?.message}
                {...sceneRegister("image")}
                slotProps={{inputLabel: {shrink: true}}}
            />
        </Box>
    )
}