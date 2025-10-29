import { Stack, TextField } from "@mui/material";
import type { FieldErrors, UseFormRegister } from "react-hook-form";
import type { SpaceSchemaValues } from "../../validation/spaceSchema.ts";

interface SpaceFormFieldsProps {
    register: UseFormRegister<SpaceSchemaValues>;
    errors: FieldErrors<SpaceSchemaValues>;
}

export function SpaceFormFields({ register, errors }: SpaceFormFieldsProps) {
    return (
        <>
            <TextField
                label="Naam"
                placeholder="Naam verdieping / kamer"
                error={!!errors.name}
                helperText={errors.name?.message}
                autoComplete="name"
                {...register("name")}
                slotProps={{ inputLabel: { shrink: true } }}
            />
            <TextField
                label="Description"
                placeholder="Description"
                error={!!errors.description}
                helperText={errors.description?.message}
                autoComplete="description"
                fullWidth
                {...register("description")}
                slotProps={{ inputLabel: { shrink: true } }}
            />
            <Stack direction="row" spacing={2}>
                <TextField
                    label="Hoogte"
                    type="number"
                    error={!!errors.height}
                    helperText={errors.height?.message}
                    fullWidth
                    {...register("height", { valueAsNumber: true })}
                    slotProps={{ inputLabel: { shrink: true } }}
                />
                <TextField
                    label="Breedte"
                    type="number"
                    error={!!errors.width}
                    helperText={errors.width?.message}
                    fullWidth
                    {...register("width", { valueAsNumber: true })}
                    slotProps={{ inputLabel: { shrink: true } }}
                />
            </Stack>
            <Stack direction="row" spacing={2}>
                <TextField
                    label="X"
                    type="number"
                    error={!!errors.x}
                    helperText={errors.x?.message}
                    fullWidth
                    {...register("x", { valueAsNumber: true })}
                    slotProps={{ inputLabel: { shrink: true } }}
                />
                <TextField
                    label="Y"
                    type="number"
                    error={!!errors.y}
                    helperText={errors.y?.message}
                    fullWidth
                    {...register("y", { valueAsNumber: true })}
                    slotProps={{ inputLabel: { shrink: true } }}
                />
            </Stack>
        </>
    );
}
