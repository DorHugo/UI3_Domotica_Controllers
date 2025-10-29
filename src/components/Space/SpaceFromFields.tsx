import {Stack, TextField} from "@mui/material";
import type {FieldErrors, UseFormRegister} from "react-hook-form";
import type {SpaceSchemaValues} from "../../validation/spaceSchema.ts";

interface SpaceFormFieldsProps {
    register: UseFormRegister<SpaceSchemaValues>;
    errors: FieldErrors<SpaceSchemaValues>;
}


export function SpaceFormFields({ register, errors }: SpaceFormFieldsProps) {
    return (
        <><TextField
            label="Naam"
            placeholder="Naam verdieping / kamer"
            error={!!errors.name}
            helperText={errors.name?.message}
            {...register("name")} /><TextField
            label="description"
            placeholder="description"
            error={!!errors.description}
            helperText={errors.description?.message}
            fullWidth
            {...register("description")} /><Stack direction="row" spacing={2}>

            <TextField
                label="Hoogte"
                type="number"
                error={!!errors.height}
                helperText={errors.height?.message}
                fullWidth
                {...register("height", {valueAsNumber: true})} />
            <TextField
                label="Breedte"
                type="number"
                error={!!errors.width}
                helperText={errors.width?.message}
                fullWidth
                {...register("width", {valueAsNumber: true})} />
        </Stack><Stack direction="row" spacing={2}>

            <TextField
                label="X"
                type="number"
                error={!!errors.x}
                helperText={errors.x?.message}
                fullWidth
                {...register("x", {valueAsNumber: true})} />
            <TextField
                label="Y"
                type="number"
                error={!!errors.y}
                helperText={errors.y?.message}
                fullWidth
                {...register("y", {valueAsNumber: true})} />
        </Stack></>
)

}