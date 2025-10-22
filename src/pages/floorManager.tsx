import {useFloor} from "../hooks/useFloor.ts";
import {useParams} from "react-router";
import {FloorPlan} from "../components/Floor/Floor.tsx";
import "./floorManager.scss"
import { SpaceForm } from "../components/SpaceForm/SpaceForm";

export function FloorManager() {
    const {id} = useParams<{ id: string }>()

    const {floor, isLoading:floorLoading, isError:floorError} = useFloor(Number(id));

    if (floorLoading)
        return <div>loading...</div>
    if (floorError|| !floor)
        return <div>Error!</div>

    return (
        <div className="d-flex flex-row flex-wrap justify-content-center align-items-center">
                <div className="d-flex flex-column">
                    <SpaceForm space={
                        {
                            id:floor.id,
                            name:floor.name,
                            description:floor.description,
                            height:floor.height,
                            x:floor.x
                        }
                    } />
                </div>
            <div className="d-flex flex-column">
                    <FloorPlan floor={floor} />
            </div>
        </div>
    )
}