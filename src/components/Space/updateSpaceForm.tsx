import {Alert, Button, CircularProgress, Stack} from "@mui/material";
import {useForm} from "react-hook-form"
import {spaceSchema, type SpaceSchemaValues} from "../../validation/spaceSchema.ts";
import {zodResolver} from '@hookform/resolvers/zod';
import {TypeSpace} from "../../model/TypeSpace.ts";
import {useSaveFloor, useSaveRoom} from "../../hooks/useSpace.ts";
import {useParams} from "react-router";
import {SpaceFormFields} from "./SpaceFromFields.tsx";
import type {Space} from "../../model/Space.ts";

export interface updateSpaceForm {
    space: Space;
    typeSpace: TypeSpace;
    onChange?: (updated: Space) => void;
}


export function UpdateSpaceForm({space, typeSpace,onChange}: updateSpaceForm) {
    const {updateFloorMutation, isPending: isPendingUpdateFloor, isError: isErrorUpdateFloor} = useSaveFloor()
    const {updateRoomMutation, isPending: isPendingUpdateRoom, isError: isErrorUpdateRoom} = useSaveRoom()
    const {id} = useParams<{ id: string }>()


    const {
        register,
        handleSubmit,
        formState: {errors},
        watch,
    } = useForm<SpaceSchemaValues>({
        resolver: zodResolver(spaceSchema),
        values:space,
        defaultValues: space,
        mode: "onChange"
    });

    const onSubmit = (data: SpaceSchemaValues) => {
        if (typeSpace === TypeSpace.floor) {
            updateFloorMutation(data)
        } else {
            updateRoomMutation({ space: data, floorId: Number(id) });
        }
        onChange?.(data);
    };

    const currentValues = watch();

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <Stack spacing={2} sx={{width: '400px'}}>
                <SpaceFormFields register={register} errors={errors} />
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

