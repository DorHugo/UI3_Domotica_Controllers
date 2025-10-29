import {useMutation, useQueryClient} from "@tanstack/react-query";
import {updateFloor, updateRoom} from "../services/dataService.ts";
import type {Space} from "../model/Space.ts";

export function useSaveFloor() {
    const queryClient = useQueryClient()

    const {mutate: updateFloorMutation, isPending, isError, error} = useMutation({
        mutationFn: (space: Space) => updateFloor(space),
        onSuccess: async (space: Space) => {
            await queryClient.invalidateQueries({queryKey: ["floors"]})
            await queryClient.invalidateQueries({queryKey: ["floors", space.id]})
        }
    })
    return {updateFloorMutation, isPending, isError, error}
}

export function useSaveRoom() {
    const queryClient = useQueryClient()

    const {mutate: updateRoomMutation, isPending, isError, error} = useMutation({
        mutationFn: ({ space, floorId }: { space: Space; floorId: number }) => updateRoom({...space,floorId:floorId,id:space.id!}),
        onSuccess: async (space: Space) => {
            await queryClient.invalidateQueries({queryKey: ["rooms"]})
            await queryClient.invalidateQueries({queryKey: ["rooms", space.id]})
        }
    })
    return {updateRoomMutation, isPending, isError, error}
}
