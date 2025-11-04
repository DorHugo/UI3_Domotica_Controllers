import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import type {UserScene} from "../model/UserScene.ts";
import {
    AddUserScene,
    DeleteUserScene,
    getAllActiveUserScenes,
    getAllUserScenes,
    getUserScene,
    updateUserScene
} from "../services/dataService.ts";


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

export function useUpdateUserScene() {
    const queryClient = useQueryClient()

    const {mutate: UpdateUserScene, isPending, isError} = useMutation({
        mutationFn: (userScene: UserScene) => {
            return  updateUserScene(userScene)
        },
        onSuccess: async (userScene: UserScene) => {
            await queryClient.invalidateQueries({queryKey: ["UserScene"]})
            await queryClient.invalidateQueries({queryKey: ["UserScene", userScene.id]})
        }
    })
    return {UpdateUserScene, isPending, isError}
}


export function useUserScene(id: number) {
    const {isLoading, isError, data: userScene} = useQuery({
        queryKey: ['UserScene',id],
        queryFn: () => getUserScene(id)
    })

    return {
        isLoading,
        isError,
        userScene
    }
}

export function useDeleteUserScene() {
    const queryClient = useQueryClient()
    const {
        mutate,
        isPending,
        isError,
    } = useMutation(
        {
            mutationFn: (userSceneId: number) => {
                return DeleteUserScene(userSceneId)
            },
            onSuccess: () => queryClient.invalidateQueries({queryKey: ['UserScene']}),
        })

    return {
        isPending,
        isError,
        DeleteUserScene:mutate,
    }
}