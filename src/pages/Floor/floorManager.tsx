import {useFloor} from "../../hooks/useFloor.ts";
import {Link, useParams} from "react-router";
import {FloorPlan} from "../../components/Floor/FloorPlan.tsx";
import {UpdateSpaceForm} from "../../components/Space/updateSpaceForm.tsx";
import {Button, CircularProgress, Stack} from "@mui/material";
import {TypeSpace} from "../../model/TypeSpace.ts";
import {useEffect, useState} from "react";
import RoomList from "../../components/Room/RoomList.tsx";
import ViewInArIcon from "@mui/icons-material/ViewInAr";
import {Floor3DCanvas} from "../../components/3d/Floor/Floor3DCanvas.tsx";

export function FloorManager() {
    const {id} = useParams<{ id: string }>()

    const {floor, isLoading: floorLoading, isError: floorError} = useFloor(Number(id));
    const [currentFloor, setCurrentFloor] = useState(floor);


    useEffect(() => {
        setCurrentFloor(floor!);
    }, [floor]);

    const [show3D, setShow3D] = useState(false);

    if (floorLoading)
        return <CircularProgress/>
    if (floorError || !floor)
        return <div>Error!</div>
    return (
        <div className="d-flex flex-row flex-wrap justify-content-center align-items-center">
            <Stack gap={2}>
                <Stack direction="row" spacing={2}>
                    <Button
                        variant="contained"
                        color="primary"
                        sx={{ width: "fit-content" }}
                    >
                        <Link to="/admin/floors" style={{ textDecoration: "none", color: "inherit" }}>
                            Go Back
                        </Link>
                    </Button>

                    <Button
                        variant="outlined"
                        color="primary"
                        startIcon={<ViewInArIcon />}
                        sx={{ width: "fit-content" }}
                        onClick={() => setShow3D(true)}
                    >
                        See 3D View
                    </Button>
                </Stack>
                <Floor3DCanvas
                    height={floor.height}
                    width={floor.width}
                    open={show3D}
                    floorId={floor.id!}
                    onClose={() => setShow3D(false)}
                    floorName={floor.name}
                />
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
                <RoomList floorId={floor.id!} onChange={() => console.log("werkt niet")}/>
            </Stack>
            <div className="d-flex flex-column">
                {currentFloor && (
                    <FloorPlan floor={currentFloor}/>
                )}
            </div>

        </div>
    )
}