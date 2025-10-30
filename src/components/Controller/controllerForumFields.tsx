import {Stack, TextField} from "@mui/material";
import type {FieldErrors, UseFormRegister, UseFormWatch} from "react-hook-form";
import type {ControllerSchemaValues} from "../../validation/controllerSchema.ts";
import {ControllerType} from "../../model/ControllerType.ts";
import {getDaultValueFromType} from "./controller.ts";

interface ControllerFormFieldsProps {
    register: UseFormRegister<ControllerSchemaValues>;
    errors: FieldErrors<ControllerSchemaValues>;
    watch: UseFormWatch<ControllerSchemaValues>;
}


export function ControllerFormFields({register, watch, errors}: ControllerFormFieldsProps) {
    const type = watch("type")
    const defaultValue = getDaultValueFromType(type)
    return (<>
        <TextField
            label="Naam"
            placeholder="Naam verdieping / kamer"
            error={!!errors.name}
            helperText={errors.name?.message}
            fullWidth
            {...register("name")} /><TextField
        label="Beschrijving"
        placeholder="Beschrijving"
        error={!!errors.description}
        helperText={errors.description?.message}
        fullWidth
        {...register("description")} /><Stack direction={"row"} spacing={2}>
        <TextField
            label="UPC Code"
            placeholder="UPC Code"
            error={!!errors.upcCode}
            helperText={errors.upcCode?.message}
            fullWidth
            {...register("upcCode")} />
        <TextField
            label="Type"
            placeholder="Type"
            error={!!errors.type}
            helperText={errors.type?.message}
            disabled
            fullWidth
            value={ControllerType[Number(type)]}
        />
    </Stack><Stack direction={"row"} spacing={2}>
        <TextField
            label="Default Value"
            placeholder="Default Value"
            error={!!errors.defaultValue}
            helperText={errors.defaultValue?.message}
            disabled
            fullWidth
            value={defaultValue} />
        <TextField
            label="Value"
            placeholder="Value"
            error={!!errors.value}
            helperText={errors.value?.message}
            fullWidth
            {...register("value", {
                valueAsNumber: true
            })} />

    </Stack><Stack direction={"row"} spacing={2}>
        <TextField
            label="X"
            type="number"
            error={!!errors.x}
            helperText={errors.x?.message}
            disabled
            fullWidth
            {...register("x", {valueAsNumber: true})} />
        <TextField
            label="Y"
            type="number"
            error={!!errors.y}
            helperText={errors.y?.message}
            disabled
            fullWidth
            {...register("y", {valueAsNumber: true})} />
    </Stack>
    </>)
}