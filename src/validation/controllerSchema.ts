import z from "zod"
import {ControllerType} from "../model/ControllerType.ts";

const MIN_NAME_LENGTH = 3;
const MAX_NAME_LENGTH = 15;

const MAX_UPC_CODE_LENGTH = 13;
const MIN_UPC_CODE_LENGTH = 1;

export const controllerSchema = z.object({
    id: z.number(),
    name: z.string().min(MIN_NAME_LENGTH, `Name of a controller has to be at least ${MIN_NAME_LENGTH} characters long.`)
        .max(MAX_NAME_LENGTH,`Name cant be longer then ${MAX_NAME_LENGTH} characters`),
    type: z.enum(ControllerType),
    upcCode: z.string().min(MIN_UPC_CODE_LENGTH,`has to be atleast ${MIN_UPC_CODE_LENGTH} long`)
        .max(MAX_UPC_CODE_LENGTH,`code cant be longer then ${MAX_UPC_CODE_LENGTH}`),
    defaultValue:z.number(),
    value: z.number(),
    roomId:z.number(),
    x: z.number().positive("X has to be positive"),
    y: z.number().positive("Y has to be positive"),
    description: z.string().nullable(),
});


export type ControllerSchemaValues = z.infer<typeof controllerSchema>