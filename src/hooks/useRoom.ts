import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {AddRoom, DeleteRoom, getAllRooms, getRoom} from "../services/dataService.ts";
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

export function useAllRooms() {
    const {isLoading, isError, data: rooms} = useQuery({
        queryKey: ['room'],
        queryFn: () => getAllRooms()
    })

    return {
        isLoading,
        isError,
        rooms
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


export function useDeleteRoom() {
    const queryClient = useQueryClient()
    const {
        mutate,
        isPending,
        isError,
    } = useMutation(
        {
            mutationFn: (roomid: number) => {
                return DeleteRoom(roomid)
            },
            onSuccess: () => queryClient.invalidateQueries({queryKey: ['Room']}),
        })

    return {
        isPending,
        isError,
        DeleteRoom:mutate,
    }
}