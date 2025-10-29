import {useFloor} from "../hooks/useFloor.ts";
import {Link, useParams} from "react-router";
import {FloorPlan} from "../components/Floor/FloorPlan.tsx";
import "./floorManager.scss"
import {UpdateSpaceForm} from "../components/Space/updateSpaceForm.tsx";
import {Button, CircularProgress, Stack} from "@mui/material";
import {TypeSpace} from "../model/TypeSpace.ts";
import {useEffect, useState} from "react";
import {RoomList} from "../components/Room/RoomList.tsx";

export function FloorManager() {
    const {id} = useParams<{ id: string }>()

    const {floor, isLoading: floorLoading, isError: floorError} = useFloor(Number(id));
    const [currentFloor, setCurrentFloor] = useState(floor);

    useEffect(() => {
        setCurrentFloor(floor!);
    }, [floor]);

    if (floorLoading)
        return <CircularProgress/>
    if (floorError || !floor)
        return <div>Error!</div>

    return (
        <div className="d-flex flex-row flex-wrap justify-content-center align-items-center">
            <Stack gap={2}>
                <Stack direction="row" gap={2}>
                    <Button className="btn-primary">
                        <Link to="/admin/floors">Add room</Link>
                    </Button>
                    <Button className="btn-primary">
                        <Link to="/admin/floors">Change Room</Link>
                    </Button>
                    <Button className="btn-primary">
                        <Link to="/admin/floors">Go Back</Link>
                    </Button>
                </Stack>

                <div className="d-flex flex-column">
                    {currentFloor && (
                        <UpdateSpaceForm
                            space={currentFloor}
                            typeSpace={TypeSpace.floor}
                            onChange={
                                async (updatedFloor) => {
                                    setCurrentFloor({...updatedFloor,id: updatedFloor.id!});
                                }
                            }
                        />
                    )}
                </div>
                <RoomList floorId={floor.id}/>
            </Stack>
            <div className="d-flex flex-column">
                {currentFloor && (
                    <FloorPlan floor={currentFloor}/>
                )}
            </div>

        </div>
    )
}