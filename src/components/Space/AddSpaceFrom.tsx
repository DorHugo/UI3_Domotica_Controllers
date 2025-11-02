import {Alert, Button, CircularProgress, Dialog, DialogActions, DialogContent, DialogTitle, Stack} from "@mui/material";
import {useForm} from "react-hook-form"
import {
    spaceSchema,
    type SpaceSchemaValues
} from "../../validation/spaceSchema.ts";
import {zodResolver} from '@hookform/resolvers/zod';
import {TypeSpace} from "../../model/TypeSpace.ts";
import {useParams} from "react-router";
import {SpaceFormFields} from "./SpaceFromFields.tsx";
import {useAddFloor} from "../../hooks/useFloor.ts";
import {useAddRoom} from "../../hooks/useRoom.ts";
import type {Floor} from "../../model/Floor.ts";
import type {Room} from "../../model/Room.ts";

export interface addSpaceForm {
    open: boolean;
    typeSpace: TypeSpace;
    onClose: () => void;
    onChange?: (updated: Floor | Room) => void;
}


export function AddSpaceForm({typeSpace,onClose,open,onChange}: addSpaceForm) {
    const {id} = useParams<{ id: string }>()
    const {isPending: isPendingFloor, isError:isErrorFloor, AddFloor} = useAddFloor()
    const {isPending: isPendingRoom, isError:isErrorRoom, AddRoom} = useAddRoom()


    const {
        register,
        handleSubmit,
        reset,
        formState: {errors},
    } = useForm<SpaceSchemaValues>({
        resolver: zodResolver(spaceSchema),
        mode: "onChange"
    });

    const onSubmit = async (data: SpaceSchemaValues) => {
        if (typeSpace === TypeSpace.floor) {
            const newFloor = await AddFloor(data)
            onChange?.(newFloor);
        } else {
            const newRoom = await AddRoom({...data,floorId:Number(id)});
            onChange?.(newRoom);
        }
        reset();
        onClose();
    };

    const handleCancel = () => {
        reset();
        onClose();
    };

    return (
        <Dialog open={open} onClose={handleCancel} fullWidth maxWidth="sm" component="form" onSubmit={handleSubmit(onSubmit)}>
            <DialogTitle>
                {typeSpace === TypeSpace.floor ? "Nieuwe verdieping toevoegen" : "Nieuwe kamer toevoegen"}
            </DialogTitle>
            <DialogContent dividers sx={{ pt: 2 }}>
                <Stack spacing={2}>
                <SpaceFormFields register={register} errors={errors} />
                </Stack>
                {(isPendingFloor || isPendingRoom) && (
                    <Stack alignItems="center" sx={{ mt: 2 }}>
                        <CircularProgress />
                    </Stack>
                )}
                {(isErrorFloor || isErrorRoom) && (
                    <Alert severity="error" sx={{ mt: 2 }}>
                        Something went wrong while adding Space
                    </Alert>
                )}
            </DialogContent>

            <DialogActions>
                <Button onClick={handleCancel} color="secondary">
                    Annuleren
                </Button>
                <Button
                    type="submit"
                    variant="contained"
                    color="success"
                    disabled={Object.keys(errors).length !== 0}
                >
                    Opslaan
                </Button>
            </DialogActions>
        </Dialog>
    );
}

