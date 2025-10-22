import {Button, Stack, TextField} from "@mui/material";
import {useForm} from "react-hook-form"
import {spaceSchema, type SpaceSchemaValues} from "../../validation/zodSchemas.ts";
import { zodResolver } from '@hookform/resolvers/zod';


export interface Space {
    id: number;
    name: string;
    description: string | null;
    height: number;
    x: number;
}

export interface SpaceFormProps {
    space: Space;
    onChange?: (updated: Space) => void;
}

export function SpaceForm({space}: SpaceFormProps) {

    const {
        register,
        formState: { errors },
        watch,
    } = useForm<SpaceSchemaValues>({
        resolver: zodResolver(spaceSchema),
        defaultValues: space,
        mode: "onChange",
    });

    const currentValues = watch();

    return (
        <Stack spacing={2}>
            <TextField
                label="Naam"
                placeholder="Naam verdieping / kamer"
                error={!!errors.name}
                helperText={errors.name?.message}
                fullWidth
                {...register("name")}
            />
            <TextField
                label="description"
                placeholder="description"
                error={!!errors.description}
                helperText={errors.description?.message}
                fullWidth
                {...register("description")}
            />
            <TextField
                label="Hoogte / breedte"
                type="number"
                error={!!errors.height}
                helperText={errors.height?.message}
                fullWidth
                {...register("height",{ valueAsNumber: true } )}
            />
            <TextField
                label="X / y"
                type="number"
                error={!!errors.x}
                helperText={errors.x?.message}
                fullWidth
                {...register("x",{ valueAsNumber: true })}
            />
            <Button variant="contained" color="success" disabled={JSON.stringify(currentValues) === JSON.stringify(space) || Object.keys(errors).length !== 0}>
                Save
            </Button>
        </Stack>
    );
}
