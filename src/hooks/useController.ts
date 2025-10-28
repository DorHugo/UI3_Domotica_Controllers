import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import type {Controller} from "../model/Controller.ts";
import {addController,getAllControllerForRoom} from "../services/dataService.ts";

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