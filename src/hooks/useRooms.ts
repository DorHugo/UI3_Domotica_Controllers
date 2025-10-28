import {useQuery} from "@tanstack/react-query";
import {getRoomsFromFloor} from "../services/dataService.ts";


export function useRooms(floorId: number) {
    const {isLoading, isError, data: rooms} = useQuery({
        queryKey: ['rooms', floorId],
        queryFn: () => getRoomsFromFloor(floorId)
    })

    return {
        isLoading,
        isError,
        rooms,
    }
}