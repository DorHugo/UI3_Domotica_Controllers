import type {ControllerValue} from "./Scene.ts";

export interface UserScene {
    id?:number;
    name: string;
    isActive: boolean;
    controllerValue: ControllerValue[];
    image: string | null;
    description: string | null;
}


