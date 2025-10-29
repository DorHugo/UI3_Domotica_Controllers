
export interface Room {
    id?: number;
    name: string;
    floorId: number;
    width:number;
    height:number;
    x:number;
    y:number;
    description:string | null;
}