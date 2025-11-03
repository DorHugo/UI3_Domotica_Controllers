import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import type {UserScene} from "../model/UserScene.ts";
import {AddUserScene, getAllActiveUserScenes, getAllUserScenes} from "../services/dataService.ts";


export function useAddUserScene() {
    const queryClient = useQueryClient()
    const {
        mutate,
        isPending,
        isError,
    } = useMutation(
        {
            mutationFn: (newUserScene: UserScene) => {
                return AddUserScene(newUserScene)
            },
            onSuccess: () => queryClient.invalidateQueries({queryKey: ['UserScene']}),
        })

    return {
        isPending,
        isError,
        AddUserScene: mutate
    }
}

export function useAllUserScenes(){
    const {isLoading, isError, data: userScenes} = useQuery({
        queryKey: ['UserScene'],
        queryFn: () => getAllUserScenes()
    })

    return {
        isLoading,
        isError,
        userScenes
    }
}

export function useAllActiveUserScenes(){
    const {isLoading, isError, data: userScenes} = useQuery({
        queryKey: ['UserScene'],
        queryFn: () => getAllActiveUserScenes()
    })

    return {
        isLoading,
        isError,
        userScenes
    }
}