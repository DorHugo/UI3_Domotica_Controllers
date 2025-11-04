import z from "zod"
import {ControllerType} from "../model/ControllerType.ts";

const MIN_NAME_LENGTH = 3;
const MAX_NAME_LENGTH = 30;
const MAX_UPC_CODE_LENGTH = 13;
const MIN_UPC_CODE_LENGTH = 1;

export const controllerSchema = z.object({
    id: z.number().optional(),
    name: z.string()
        .min(MIN_NAME_LENGTH, `Name of a controller has to be at least ${MIN_NAME_LENGTH} characters long.`)
        .max(MAX_NAME_LENGTH, `Name cant be longer then ${MAX_NAME_LENGTH} characters`),
    type: z.enum(ControllerType),
    upcCode: z.string()
        .min(MIN_UPC_CODE_LENGTH, `has to be atleast ${MIN_UPC_CODE_LENGTH} long`)
        .max(MAX_UPC_CODE_LENGTH, `code cant be longer then ${MAX_UPC_CODE_LENGTH}`),
    defaultValue: z.number(),
    value: z.number(),
    roomId: z.number().optional(),
    x: z.number().min(0, { message: "Value must be 0 or greater" }),
    y: z.number().min(0, { message: "Value must be 0 or greater" }),
    description: z.string().nullable()
})
    .refine((data) => {
        if (data.type === ControllerType.Light) {
            return data.value >= 0 && data.value <= 100;
        }
        return true;
    }, {
        message: "Light value must be between 0 and 100",
        path: ["value"]
    })
    .refine((data) => {
        if (data.type === ControllerType.Lock) {
            return data.value === 0 || data.value === 1;
        }
        return true;
    }, {
        message: "Lock value must be 0 or 1",
        path: ["value"]
    })
    .refine((data) => {
        if (data.type === ControllerType.Audio) {
            return data.value >= 0 && data.value <= 20;
        }
        return true;
    }, {
        message: "Audio value must be between 0 and 20",
        path: ["value"]
    })
    .refine((data) => {
        if (data.type === ControllerType.Heating) {
            return data.value >= 10 && data.value <= 30;
        }
        return true;
    }, {
        message: "Heating value must be between 10 and 30",
        path: ["value"]
    });

export type ControllerSchemaValues = z.infer<typeof controllerSchema>;