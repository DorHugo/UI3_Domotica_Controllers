import {useFloor} from "../../hooks/useFloor.ts";
import {Link, useParams} from "react-router";
import {FloorPlan} from "../../components/Floor/FloorPlan.tsx";
import {UpdateSpaceForm} from "../../components/Space/updateSpaceForm.tsx";
import {Button, CircularProgress, Stack, Box, Container, Grid, Alert} from "@mui/material";
import {TypeSpace} from "../../model/TypeSpace.ts";
import {useEffect, useState} from "react";
import RoomList from "../../components/Room/RoomList.tsx";
import ViewInArIcon from "@mui/icons-material/ViewInAr";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import {Floor3DCanvas} from "../../components/3d/Floor/Floor3DCanvas.tsx";

export function FloorManager() {
    const {id} = useParams<{ id: string }>()

    const {floor, isLoading: floorLoading, isError: floorError,refetch:RefetchFloor} = useFloor(Number(id));
    const [currentFloor, setCurrentFloor] = useState(floor);

    useEffect(() => {
        setCurrentFloor(floor!);
    }, [floor]);

    const [show3D, setShow3D] = useState(false);

    if (floorLoading) {
        return (
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    minHeight: "400px"
                }}
            >
                <CircularProgress/>
            </Box>
        );
    }

    if (floorError || !floor) {
        return (
            <Box sx={{ display: "flex", justifyContent: "center", p: 3 }}>
                <Alert severity="error">Error loading floor data!</Alert>
            </Box>
        );
    }

    return (
        <Container maxWidth="xl" sx={{ py: 3 }}>
            <Stack spacing={3} alignItems="center">
                <Stack direction="row" spacing={2}>
                    <Button
                        variant="contained"
                        color="primary"
                        startIcon={<ArrowBackIcon />}
                        component={Link}
                        to="/admin/floors"
                        sx={{ textDecoration: "none" }}
                    >
                        Go Back
                    </Button>

                    <Button
                        variant="outlined"
                        color="primary"
                        startIcon={<ViewInArIcon />}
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

                <Grid container spacing={4} justifyContent="center">
                    <Grid item xs={12} lg={5} sx={{ display: "flex", justifyContent: "center" }}>
                        <Stack spacing={3} sx={{ width: "100%", maxWidth: "600px" }}>
                            {currentFloor && (
                                <Box
                                    sx={{
                                        bgcolor: "background.paper",
                                        borderRadius: 2,
                                        boxShadow: 1,
                                        p: 3
                                    }}
                                >
                                    <UpdateSpaceForm
                                        space={currentFloor}
                                        typeSpace={TypeSpace.floor}
                                        onChange={async (updatedFloor) => {
                                            setCurrentFloor({...updatedFloor, id: updatedFloor.id!});
                                        }}
                                    />
                                </Box>
                            )}

                            <Box
                                sx={{
                                    bgcolor: "background.paper",
                                    borderRadius: 2,
                                    boxShadow: 1,
                                    p: 3
                                }}
                            >
                                <RoomList
                                    floorId={floor.id!}
                                    onChange={() => RefetchFloor()}
                                />
                            </Box>
                        </Stack>
                    </Grid>

                    <Grid item xs={12} lg={7} sx={{ display: "flex", justifyContent: "center" }}>
                        {currentFloor && (
                            <Box
                                sx={{
                                    bgcolor: "background.paper",
                                    borderRadius: 2,
                                    boxShadow: 1,
                                    p: 3,
                                    minHeight: "500px",
                                    width: "100%"
                                }}
                            >
                                <FloorPlan floor={currentFloor}/>
                            </Box>
                        )}
                    </Grid>
                </Grid>
            </Stack>
        </Container>
    );
}