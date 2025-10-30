import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import type {Controller} from "../model/Controller.ts";
import {
    addController,
    DeleteController,
    getAllController,
    getAllControllerForRoom,
    getControllersByIds,
    updateController
} from "../services/dataService.ts";

export function useAddController() {
    const queryClient = useQueryClient()
    const {
        mutate,
        isPending,
        isError,
    } = useMutation(
        {
            mutationFn: (newController: Controller) => {
                return addController(newController)
            },
            onSuccess: () => queryClient.invalidateQueries({queryKey: ['controller']}),
        })

    return {
        isPending,
        isError,
        AddController: mutate,
    }
}

export function useAllControllersFromRoom(id: number) {
    const {isLoading, isError, data: controllers} = useQuery({
        queryKey: ['controller',id],
        queryFn: () => getAllControllerForRoom(id)
    })

    return {
        isLoading,
        isError,
        controllers,
    }
}
export function useAllControllers() {
    const {isLoading, isError, data: controllers} = useQuery({
        queryKey: ['controller'],
        queryFn: () => getAllController()
    })

    return {
        isLoading,
        isError,
        controllers,
    }
}



export function useRangeControllers(ids:number[]) {
    const enabled = ids.length > 0;
    console.log(ids)
    const {isLoading, isError, data: controllers} = useQuery({
        queryKey: ['controller',ids],
        queryFn: () => getControllersByIds(ids),
        enabled
    })

    return {
        isLoading,
        isError,
        controllers,
    }
}

export function useDeleteController() {
    const queryClient = useQueryClient()
    const {
        mutate,
        isPending,
        isError,
    } = useMutation(
        {
            mutationFn: (controllerId: number) => {
                return DeleteController(controllerId)
            },
            onSuccess: () => queryClient.invalidateQueries({queryKey: ['Controller']}),
        })

    return {
        isPending,
        isError,
        DeleteController:mutate,
    }
}

export function useUpdateController() {
    const queryClient = useQueryClient()

    const {mutate: updateControllerMutation, isPending, isError} = useMutation({
        mutationFn: (controller: Controller) => {
           return  updateController(controller)
        },
        onSuccess: async (controller: Controller) => {
            await queryClient.invalidateQueries({queryKey: ["Controller"]})
            await queryClient.invalidateQueries({queryKey: ["Controller", controller.id]})
        }
    })
    return {updateControllerMutation, isPending, isError}
}