import z from "zod"

const MIN_NAME_LENGTH = 3;
const MAX_NAME_LENGTH = 15;


export const userSceneSchema = z.object({
    id: z.number().optional(),
    name: z.string()
        .min(MIN_NAME_LENGTH, `Name of a controller has to be at least ${MIN_NAME_LENGTH} characters long.`)
        .max(MAX_NAME_LENGTH, `Name cant be longer then ${MAX_NAME_LENGTH} characters`),
    description: z.string().nullable(),
    image:z.string().nullable()
})

export type UserSceneSchemaValues = z.infer<typeof userSceneSchema>;