import {Box, Button, Modal, Stack, TextField, Typography} from "@mui/material";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import type {Controller} from "../../model/Controller.ts";
import {controllerSchema, type ControllerSchemaValues} from "../../validation/controllerSchema.ts";
import {useAddController} from "../../hooks/useController.ts";
import {ControllerType} from "../../model/ControllerType.ts";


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

export function AddControllerModal({controller, onClose}: controllerViewPlan) {


    const {isPending, isError, AddController} = useAddController()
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

    const currentValues = watch()
    if (isPending) return <div>Loading...</div>
    if (isError) return <div>Er is iets misgegaan</div>

    const onSubmit = (data: ControllerSchemaValues) => {
        AddController(data)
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
                    <TextField
                        label="Naam"
                        placeholder="Naam verdieping / kamer"
                        error={!!errors.name}
                        helperText={errors.name?.message}
                        fullWidth
                        {...register("name")}
                    />
                    <TextField
                        label="Beschrijving"
                        placeholder="Beschrijving"
                        error={!!errors.description}
                        helperText={errors.description?.message}
                        fullWidth
                        {...register("description")}
                    />
                    <Stack direction={"row"} spacing={2}>
                        <TextField
                            label="UPC Code"
                            placeholder="UPC Code"
                            error={!!errors.upcCode}
                            helperText={errors.upcCode?.message}
                            fullWidth
                            {...register("upcCode")}
                        />
                        <TextField
                            label="Type"
                            placeholder="Type"
                            error={!!errors.type}
                            helperText={errors.type?.message}
                            disabled
                            fullWidth
                            value={ControllerType[currentValues.type]}
                        />
                    </Stack>
                    <Stack direction={"row"} spacing={2}>
                        <TextField
                            label="Default Value"
                            placeholder="Default Value"
                            error={!!errors.defaultValue}
                            helperText={errors.defaultValue?.message}
                            fullWidth
                            {...register("defaultValue", {valueAsNumber: true})}
                        />
                        <TextField
                            label="Value"
                            placeholder="Value"
                            error={!!errors.value}
                            helperText={errors.value?.message}
                            fullWidth
                            {...register("value", {
                                valueAsNumber: true
                            })}
                        />

                    </Stack>
                    <Stack direction={"row"} spacing={2}>
                        <TextField
                            label="X"
                            type="number"
                            error={!!errors.x}
                            helperText={errors.x?.message}
                            disabled
                            fullWidth
                            {...register("x", {valueAsNumber: true})}
                        />
                        <TextField
                            label="Y"
                            type="number"
                            error={!!errors.y}
                            helperText={errors.y?.message}
                            disabled
                            fullWidth
                            {...register("y", {valueAsNumber: true})}
                        />
                    </Stack>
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