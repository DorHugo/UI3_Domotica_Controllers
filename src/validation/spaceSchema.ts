import z from "zod"

const MIN_HEIGHT_SPACE = 20;
const MIN_WIDTH_SPACE = 20;

const MIN_NAME_LENGTH = 3;

export const spaceSchema = z.object({
    id: z.number().optional(),
    name: z.string().min(MIN_NAME_LENGTH, "Name of a space has to be at least 3 characters long."),
    height: z.number().min(MIN_HEIGHT_SPACE, `The space has to be at least a height of ${MIN_HEIGHT_SPACE}.`),
    width: z.number().min(MIN_WIDTH_SPACE, `The space has to be at least a widht of ${MIN_WIDTH_SPACE}.`),
    x: z.number().min(0, { message: "Value must be 0 or greater" }),
    y: z.number().min(0, { message: "Value must be 0 or greater" }),
    description: z.string().nullable(),
});


export type SpaceSchemaValues = z.infer<typeof spaceSchema>
