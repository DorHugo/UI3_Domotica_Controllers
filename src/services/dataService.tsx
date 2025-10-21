import axios from "axios";
import type {Floor} from "../model/Floor.ts";
import type {Room} from "../model/Room.ts";

export async function getAllFloors(){
    const {data: floors} = await axios.get<Floor[]>(`/Floors`)
    return floors
}

export async function getFloor(floorId:number){
    const {data: floor} = await axios.get<Floor>(`/Floors/${floorId}`)
    return floor
}

export async function getRoomsFromFloor(floorId:number){
    const {data: rooms} = await axios.get<Room[]>(`/Rooms?floorId=${floorId}`)
    return rooms
}

