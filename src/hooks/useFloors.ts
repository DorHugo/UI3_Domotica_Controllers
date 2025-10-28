import {useQuery} from "@tanstack/react-query";
import {getAllFloors} from "../services/dataService.ts";


export function useFloors() {
    const {isLoading, isError, data: floors} = useQuery({
        queryKey: ['floors'],
        queryFn: () => getAllFloors()
    })

    return {
        isLoading,
        isError,
        floors,
    }
}