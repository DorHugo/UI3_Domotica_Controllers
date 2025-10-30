export interface Scene {
    id?:number;
    name: string;
    controllerValue: ControllerValue[];
    image: string | null;
    description: string | null;
}

export interface ControllerValue {
    id?:number;
    controllerName: string;
    value:number;
}