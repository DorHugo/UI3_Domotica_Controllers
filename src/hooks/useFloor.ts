import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {getFloor} from "../services/dataService.ts";
import type {Floor} from "../model/Floor.ts";
import {AddFloor} from "../services/dataService.ts"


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

export function useAddFloor() {
    const queryClient = useQueryClient()
    const {
        mutateAsync,
        isPending,
        isError,
    } = useMutation(
        {
            mutationFn: (newFloor: Floor) => {
                return AddFloor(newFloor)
            },
            onSuccess: () => queryClient.invalidateQueries({queryKey: ['Floor']}),
        })

    return {
        isPending,
        isError,
        AddFloor: mutateAsync,
    }
}

