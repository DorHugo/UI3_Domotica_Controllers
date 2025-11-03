import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {AddScene, DeleteScene, getAllScenes, getScene, updateScene} from "../services/dataService.ts";
import type {Scene} from "../model/Scene.ts";


export function useAllScenes(){
    const {isLoading, isError, data: scenes} = useQuery({
        queryKey: ['Scene'],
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