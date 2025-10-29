import {Box, Button, Modal, Stack, Typography} from "@mui/material";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import type {Controller} from "../../model/Controller.ts";
import {controllerSchema, type ControllerSchemaValues} from "../../validation/controllerSchema.ts";
import {ControllerFormFields} from "./controllerForumFields.tsx";
import {useUpdateController} from "../../hooks/useController.ts";


interface controllerViewPlan {
    controller: Controller
    onClose: () => void
}

const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    bgcolor: "white",
    borderRadius: "12px",
    boxShadow: 24,
    p: 4,
    minWidth: 400,
};

export function UpdateControllerModal({controller, onClose}: controllerViewPlan) {
    const {updateControllerMutation, isPending: isPendingUpdateRoom, isError: isErrorUpdateRoom} = useUpdateController()

    const {
        register,
        formState: {errors},
        handleSubmit,
        watch,
    } = useForm<ControllerSchemaValues>({
        resolver: zodResolver(controllerSchema),
        values: controller,
        defaultValues: controller,
        mode: "onChange"
    });

    if(isPendingUpdateRoom) {
        return null
    }
    if(isErrorUpdateRoom) {
        return null
    }


    const onSubmit = (data: ControllerSchemaValues) => {
        console.log(data)
        updateControllerMutation({...data,id:data.id!})
        onClose()
    }

    return (
        <Modal
            open={true}
            onClose={onClose}
            aria-labelledby="modal-modal-title"
            aria-describedby="modal-modal-description"
        >
            <Box component="form"
                 sx={style}  onSubmit={handleSubmit(onSubmit)}>
                <Typography variant="h5" className="mb-3 text-center">
                    Kamer / Controller Details
                </Typography>
                <Stack spacing={3}>
                    <ControllerFormFields register={register} errors={errors} watch={watch}/>
                    <Stack direction="row" spacing={2} className="mt-3 justify-content-end">
                        <Button variant="contained" color="primary" type="submit">
                            Opslaan
                        </Button>
                        <Button variant="outlined" color="secondary" onClick={onClose}>
                            Sluiten
                        </Button>
                    </Stack>
                </Stack>
            </Box>
        </Modal>
    );
}