import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {AddFloor, deleteFloor, getFloor} from "../services/dataService.ts";
import type {Floor} from "../model/Floor.ts";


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

export function useDeleteFloor() {
    const queryClient = useQueryClient()
    const {
        mutate,
        isPending,
        isError,
    } = useMutation(
        {
            mutationFn: (floorId: number) => {
                return deleteFloor(floorId)
            },
            onSuccess: () => queryClient.invalidateQueries({queryKey: ['Floor']}),
        })

    return {
        isPending,
        isError,
        DeleteFloor:mutate,
    }
}
