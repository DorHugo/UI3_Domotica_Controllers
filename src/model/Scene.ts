export interface Scene {
    id?:number;
    name: string;
    controllerValue: ControllerValue[];
    sceneTimeSlot:SceneTimeslot;
    image: string | null;
    description: string | null;
}

export interface ControllerValue {
    id?:number;
    controllerName: string;
    value:number;
}

export interface SceneTimeslot {
    startTime:string;
    endTime:string;
}