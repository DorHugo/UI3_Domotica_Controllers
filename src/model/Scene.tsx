import type {Controller} from "./DomoticeController.tsx";

export interface Scene {
    name: string;
    controls: Controller[];
    image: string | null;
    description: string | null;
}