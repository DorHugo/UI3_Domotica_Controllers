import axios from "axios";
import type {Floor} from "../model/Floor.ts";
import type {Room} from "../model/Room.ts";
import type {Controller} from "../model/Controller.ts";
import type {Space} from "../model/Space.ts";
import type {Scene} from "../model/Scene.ts";
import type {UserScene} from "../model/UserScene.ts";

//Floor
export async function getFloor(floorId:number){
    const {data: floor} = await axios.get<Floor>(`/Floors/${floorId}`)
    return floor
}

export async function AddFloor(newFloor:Floor){
    const {data: floor} = await axios.post<Floor>(`/Floors/`,newFloor)
    return floor
}

export async function updateFloor(space:Space){
    const {data: floor} = await axios.put<Floor>(`/Floors/${space.id}`,space)
    return floor
}

export async function deleteFloor(floorId:number){
    const {data: deletedFloor} = await axios.delete<Floor>(`/Floors/${floorId}`)
    return deletedFloor
}

export async function getAllFloors(){
    const {data: floors} = await axios.get<Floor[]>(`/Floors`)
    return floors
}


//Rooms
export async function getRoom(roomId:number){
    const {data: room} = await axios.get<Room>(`/Rooms/${roomId}`)
    return room
}

export async function AddRoom(newRoom:Room){
    const {data: room} = await axios.post<Room>(`/Rooms`,newRoom)
    return room
}

export async function updateRoom(room:Room){
    const {data: roomData} = await axios.put<Room>(`/Rooms/${room.id}`,room)
    return roomData
}

export async function DeleteRoom(roomId:number){
    const {data: deletedRoom} = await axios.delete<Room>(`/Rooms/${roomId}`)
    return deletedRoom
}

export async function getRoomsFromFloor(floorId:number){
    const {data: rooms} = await axios.get<Room[]>(`/Rooms?floorId=${floorId}`)
    return rooms
}

export async function getAllRooms(){
    const {data: room} = await axios.get<Room[]>(`/Rooms`)
    return room
}

//Controllers
export async function addController(newController:Controller){
    const {data: controller} = await axios.post<Controller>(`/Controllers`,newController)
    return controller
}

export async function DeleteController(controllerId:number){
    const {data: deletedController} = await axios.delete<Controller>(`/Controllers/${controllerId}`)
    return deletedController
}


export async function updateController(controller:Controller){
    const {data: controllerData} = await axios.put<Controller>(`/Controllers/${controller.id}`,controller)
    return controllerData
}

export async function getAllController(){
    const {data: controller} = await axios.get<Controller[]>(`/Controllers`)
    return controller
}

export async function getAllControllerForRoom(roomId:number){
    const {data: controller} = await axios.get<Controller[]>(`/Controllers?roomId=${roomId}`)
    return controller
}

export async function getControllersByIds(ids: number[]) {
    const { data } = await axios.get<Controller[]>(`/Controllers`, {
        params: { id: ids },
        paramsSerializer: params => {
            return params.id.map((i: number) => `id=${i}`).join('&');
        },
    });
    return data;
}

//Scene
export async function getScene(id:number){
    const {data: scene} = await axios.get<Scene>(`/Scenes/${id}`)
    return scene
}
export async function updateScene(scene:Scene){
    const {data: sceneData} = await axios.put<Scene>(`/Scenes/${scene.id}`,scene)
    return sceneData
}
export async function AddScene(newScene:Scene){
    const {data: scene} = await axios.post<Scene>(`/Scenes`,newScene)
    return scene
}
export async function DeleteScene(sceneId:number){
    const {data: deletedScene} = await axios.delete<Scene>(`/Scenes/${sceneId}`)
    return deletedScene
}
export async function getAllScenes(){
    const {data: scenes} = await axios.get<Scene[]>(`/Scenes`)
    return scenes
}
//User Scene
export async function updateUserScene(userScene:UserScene){
    const {data: sceneData} = await axios.put<UserScene>(`/UserScenes/${userScene.id}`,userScene)
    return sceneData
}

export async function getUserScene(id:number){
    const {data: userScene} = await axios.get<UserScene>(`/UserScenes/${id}`)
    return userScene
}

export async function AddUserScene(newUserScene:UserScene){
    const {data: userScene} = await axios.post<UserScene>(`/UserScenes`,newUserScene)
    return userScene
}

export async function getAllUserScenes(){
    const {data: userScenes} = await axios.get<UserScene[]>(`/UserScenes`)
    return userScenes
}
export async function getAllActiveUserScenes(){
    const {data: userScenes} = await axios.get<UserScene[]>(`/UserScenes?isActive=true`)
    return userScenes
}

export async function DeleteUserScene(userSceneId:number){
    const {data: deletedScene} = await axios.delete<UserScene>(`/UserScenes/${userSceneId}`)
    return deletedScene
}



