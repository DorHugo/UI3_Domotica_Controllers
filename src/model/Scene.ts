import type {Controller} from "./Controller.ts";

export interface Scene {
    name: string;
    controls: Controller[];
    image: string | null;
    description: string | null;
}