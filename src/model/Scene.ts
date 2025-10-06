export interface Scene {
    id:number;
    name: string;
    controlIds: number[];
    image: string | null;
    description: string | null;
}