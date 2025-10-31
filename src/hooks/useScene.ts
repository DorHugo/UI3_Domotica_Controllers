import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {
    AddScene,
    AddSceneTimeslot,
    DeleteScene,
    getAllScenes,
    getScene,
    getSceneTimeSlot,
    updateScene,
    updateSceneTimeslot
} from "../services/dataService.ts";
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

export function useDeleteScene() {
    const queryClient = useQueryClient()
    const {
        mutate,
        isPending,
        isError,
    } = useMutation(
        {
            mutationFn: (sceneId: number) => {
                return DeleteScene(sceneId)
            },
            onSuccess: () => queryClient.invalidateQueries({queryKey: ['Scene']}),
        })

    return {
        isPending,
        isError,
        DeleteScene:mutate,
    }
}

export function useSceneTimeSlot(id: number) {
    const {isLoading, isError, data: sceneTimeSlot} = useQuery({
        queryKey: ['SceneTimeSlots',id],
        queryFn: () => getSceneTimeSlot(id)
    })

    return {
        isLoading,
        isError,
        sceneTimeSlot,
    }
}


export function useScene(id: number) {
    const {isLoading, isError, data: scene} = useQuery({
        queryKey: ['Scene',id],
        queryFn: () => getScene(id)
    })

    return {
        isLoading,
        isError,
        scene,
    }
}

export function useUpdateSceneTimeslot() {
    const queryClient = useQueryClient()

    const {mutate: UpdateSceneTimeslot, isPending, isError} = useMutation({
        mutationFn: (sceneTimeslot: SceneTimeslot) => {
            return  updateSceneTimeslot(sceneTimeslot)
        },
        onSuccess: async (sceneTimeslot: SceneTimeslot) => {
            await queryClient.invalidateQueries({queryKey: ["SceneTimeslot"]})
            await queryClient.invalidateQueries({queryKey: ["SceneTimeslot", sceneTimeslot.id]})
        }
    })
    return {UpdateSceneTimeslot, isPending, isError}
}

export function useUpdateScene() {
    const queryClient = useQueryClient()

    const {mutate: UpdateScene, isPending, isError} = useMutation({
        mutationFn: (scene: Scene) => {
            return  updateScene(scene)
        },
        onSuccess: async (scene: Scene) => {
            await queryClient.invalidateQueries({queryKey: ["Scene"]})
            await queryClient.invalidateQueries({queryKey: ["Scene", scene.id]})
        }
    })
    return {UpdateScene, isPending, isError}
}