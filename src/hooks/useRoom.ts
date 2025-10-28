import {useQuery} from "@tanstack/react-query";
import {getRoom} from "../services/dataService.ts";

export function useRoom(id: number) {
    const {isLoading, isError, data: room} = useQuery({
        queryKey: ['room'],
        queryFn: () => getRoom(id)
    })

    return {
        isLoading,
        isError,
        room,
    }
}