import {useQuery} from "@tanstack/react-query";
import {getFloor} from "../services/dataService.tsx";



export function useFloor(id: number) {
    const {isLoading, isError, data: floor} = useQuery({
        queryKey: ['floor'],
        queryFn: () => getFloor(id)
    })

    return {
        isLoading,
        isError,
        floor,
    }
}

