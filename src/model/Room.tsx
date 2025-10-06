import type {Floor} from "./Floor.tsx";

export interface Room {
    id: number;
    name: string;
    floor: Floor;
    width:number;
    height:number;
    x:number;
    y:number;
    description:string | null;
}