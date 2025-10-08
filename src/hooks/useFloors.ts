import {useQuery} from "@tanstack/react-query";
import {getAllFloors} from "../services/dataService.tsx";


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