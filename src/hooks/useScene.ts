import {useQuery} from "@tanstack/react-query";
import {getAllScenes} from "../services/dataService.ts";


export function useAllScenes(){
    const {isLoading, isError, data: scenes} = useQuery({
        queryKey: ['rooms'],
        queryFn: () => getAllScenes()
    })

    return {
        isLoading,
        isError,
        scenes
    }
}