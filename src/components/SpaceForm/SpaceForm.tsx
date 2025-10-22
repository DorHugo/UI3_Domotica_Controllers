import {Alert, Button, CircularProgress, Stack, TextField} from "@mui/material";
import {useForm} from "react-hook-form"
import {spaceSchema, type SpaceSchemaValues} from "../../validation/zodSchemas.ts";
import {zodResolver} from '@hookform/resolvers/zod';
import {TypeSpace} from "../../model/TypeSpace.ts";
import {useSaveFloor, useSaveRoom} from "../../hooks/useSpace.ts";


export interface Space {
    id: number;
    name: string;
    description: string | null;
    height: number;
    width: number;
    x: number;
    y: number;
}

export interface SpaceFormProps {
    space: Space;
    typeSpace: TypeSpace;
    onChange?: (updated: Space) => void;
}


export function SpaceForm({space, typeSpace,onChange}: SpaceFormProps) {
    const {updateFloorMutation, isPending: isPendingUpdateFloor, isError: isErrorUpdateFloor} = useSaveFloor()
    const {updateRoomMutation, isPending: isPendingUpdateRoom, isError:isErrorUpdateRoom} = useSaveRoom()

    const {
        register,
        handleSubmit,
        setValue,
        formState: {errors},
        watch,
    } = useForm<SpaceSchemaValues>({
        resolver: zodResolver(spaceSchema),
        defaultValues: space,
        mode: "onChange",
    });

    const onSubmit = (data: SpaceSchemaValues) => {
        if (typeSpace === TypeSpace.floor) {
            updateFloorMutation(data)
        } else {
            updateRoomMutation(data)
        }

        onChange?.(data);
    };

    const currentValues = watch();


    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <Stack spacing={2} sx={{width: '400px'}}>
                <TextField
                    label="Naam"
                    placeholder="Naam verdieping / kamer"
                    error={!!errors.name}
                    helperText={errors.name?.message}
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
                <Stack direction="row" spacing={2}>

                <TextField
                    label="Hoogte"
                    type="number"
                    error={!!errors.height}
                    helperText={errors.height?.message}
                    fullWidth
                    {...register("height", {
                        valueAsNumber: true,
                        onChange: (e) => {
                            const newHeight = Number(e.target.value);
                            setValue("width", newHeight, { shouldValidate: true, shouldDirty: true });
                        },
                    })}

                />
                <TextField
                    label="Breedte"
                    type="number"
                    error={!!errors.width}
                    helperText={errors.width?.message}
                    fullWidth
                    disabled
                    {...register("width", {valueAsNumber: true})}
                />
                </Stack>
                <Stack direction="row" spacing={2}>

                <TextField
                    label="X"
                    type="number"
                    error={!!errors.x}
                    helperText={errors.x?.message}
                    fullWidth
                    {...register("x", {
                        valueAsNumber: true,
                        onChange: (e) => {
                            const newX = Number(e.target.value);
                            setValue("y", newX, { shouldValidate: true, shouldDirty: true });
                        },
                    })}
                />
                <TextField
                    label="Y"
                    type="number"
                    error={!!errors.y}
                    helperText={errors.y?.message}
                    fullWidth
                    disabled
                    {...register("y", {valueAsNumber: true})}
                />
                </Stack>

                <Button variant="contained" color="success" type="submit"
                        disabled={JSON.stringify(currentValues) === JSON.stringify(space) || Object.keys(errors).length !== 0}>
                    Save
                </Button>
                {(isPendingUpdateFloor || isPendingUpdateRoom) && <CircularProgress />}
                {(isErrorUpdateFloor || isErrorUpdateRoom) && <Alert severity="error">Something went wrong with updating Space</Alert>}
            </Stack>
        </form>
    );
}

