import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {AddRoom, getRoom} from "../services/dataService.ts";
import type {Room} from "../model/Room.ts";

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

export function useAddRoom() {
    const queryClient = useQueryClient()
    const {
        mutateAsync,
        isPending,
        isError,
    } = useMutation(
        {
            mutationFn: (newRoom: Room) => {
                return AddRoom(newRoom)
            },
            onSuccess: () => queryClient.invalidateQueries({queryKey: ['Room']}),
        })

    return {
        isPending,
        isError,
        AddRoom: mutateAsync,
    }
}