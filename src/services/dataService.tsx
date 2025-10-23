import axios from "axios";
import type {Floor} from "../model/Floor.ts";
import type {Room} from "../model/Room.ts";
import type {Space} from "../components/spaceForm/SpaceForm.tsx";

export async function getAllFloors(){
    const {data: floors} = await axios.get<Floor[]>(`/Floors`)
    return floors
}

export async function getFloor(floorId:number){
    const {data: floor} = await axios.get<Floor>(`/Floors/${floorId}`)
    return floor
}

export async function updateFloor(space:Space){
    const {data: floor} = await axios.put<Floor>(`/Floors/${space.id}`,space)
    return floor
}

export async function getRoomsFromFloor(floorId:number){
    const {data: rooms} = await axios.get<Room[]>(`/Rooms?floorId=${floorId}`)
    return rooms
}

export async function updateRoom(space:Space){
    const {data: room} = await axios.put<Floor>(`/Rooms/${space.id}`,space)
    return room
}

