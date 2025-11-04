import {Box, Stack, TextField} from "@mui/material";
import type {FieldErrors, UseFormRegister} from "react-hook-form";
import type {SceneSchemaValues} from "../../validation/sceneSchema.ts";


interface SceneFormFieldsProps {
    sceneRegister: UseFormRegister<SceneSchemaValues>;
    sceneErrors: FieldErrors<SceneSchemaValues>;
}

export function SceneGenaralFormFields({sceneRegister, sceneErrors}: SceneFormFieldsProps) {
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
                    fullWidth
                    helperText={sceneErrors.image?.message}
                    {...sceneRegister("image")}
                    slotProps={{inputLabel: {shrink: true}}}
                />
            <Stack direction="row" gap={2}>

            <TextField
                    label="Start Time"
                    type="time"
                    error={!!sceneErrors.startTime}
                    fullWidth
                    helperText={sceneErrors.startTime?.message}
                    {...sceneRegister("startTime")}
                    slotProps={{inputLabel: {shrink: true}}}
                />
                <TextField
                    label="End Time"
                    type="time"
                    fullWidth
                    error={!!sceneErrors.endTime}
                    helperText={sceneErrors.endTime?.message}
                    {...sceneRegister("endTime")}
                    slotProps={{inputLabel: {shrink: true}}}
                />
            </Stack>
        </Box>
    )
}