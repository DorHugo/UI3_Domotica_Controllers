import {useFloor} from "../hooks/useFloor.ts";
import {useParams} from "react-router";
import {FloorPlan} from "../components/Floor/Floor.tsx";
import "./floorManager.scss"
import {SpaceForm} from "../components/SpaceForm/SpaceForm";
import {CircularProgress} from "@mui/material";
import {TypeSpace} from "../model/TypeSpace.ts";
import {useEffect, useState} from "react";

export function FloorManager() {
    const {id} = useParams<{ id: string }>()

    const {floor, isLoading:floorLoading, isError:floorError} = useFloor(Number(id));
    const [currentFloor, setCurrentFloor] = useState(floor);

    useEffect(() => {
        setCurrentFloor(floor!);
    }, [floor]);

    if (floorLoading)
        return <CircularProgress/>
    if (floorError|| !floor)
        return <div>Error!</div>

    return (
        <div className="d-flex flex-row flex-wrap justify-content-center align-items-center">
            <div className="d-flex flex-column">
                {currentFloor && (
                    <SpaceForm
                        space={currentFloor}
                        typeSpace={TypeSpace.floor}
                        onChange={
                        async (updatedFloor) =>
                        {
                            setCurrentFloor(updatedFloor)
                        }
                    }
                    />
                )}
            </div>
            <div className="d-flex flex-column">
                {currentFloor && (
                    <FloorPlan floor={currentFloor}/>
                )}
            </div>
        </div>
    )
}