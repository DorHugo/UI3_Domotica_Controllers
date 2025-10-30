import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {AddScene, AddSceneTimeslot, getAllScenes} from "../services/dataService.ts";
import type {Scene} from "../model/Scene.ts";
import type {SceneTimeslot} from "../model/SceneTimeslot.ts";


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

export function useAddScene() {
    const queryClient = useQueryClient()
    const {
        mutateAsync,
        isPending,
        isError,
    } = useMutation(
        {
            mutationFn: (newScene: Scene) => {
                return AddScene(newScene)
            },
            onSuccess: () => queryClient.invalidateQueries({queryKey: ['Scene']}),
        })

    return {
        isPending,
        isError,
        AddScene: mutateAsync
    }
}

export function useAddSceneTimeSlot() {
    const queryClient = useQueryClient()
    const {
        mutate,
        isPending,
        isError,
    } = useMutation(
        {
            mutationFn: (newSceneTimeSlot: SceneTimeslot) => {
                return AddSceneTimeslot(newSceneTimeSlot)
            },
            onSuccess: () => queryClient.invalidateQueries({queryKey: ['SceneTimeslot']}),
        })

    return {
        isPending,
        isError,
        AddSceneTimeslot: mutate,
    }
}