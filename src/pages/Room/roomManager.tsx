import {Link, useParams} from "react-router";
import {type SyntheticEvent, useEffect, useState} from "react";
import {TypeSpace} from "../../model/TypeSpace.ts";
import {useRoom} from "../../hooks/useRoom.ts";
import {InteractiveRoomPlan} from "../../components/Room/InteractiveRoomPlan.tsx";
import {ControllerType} from "../../model/ControllerType.ts";
import {AddControllerModal} from "../../components/Controller/addController.tsx";
import {TypeButton} from "../../components/Controller/Type.tsx";
import {UpdateSpaceForm} from "../../components/Space/updateSpaceForm.tsx";
import {Box, Button, CircularProgress, Stack, Tab, Typography, Alert} from "@mui/material"
import {TabContext, TabList, TabPanel} from "@mui/lab";
import {ControllersList} from "../../components/Controller/controllerList.tsx";
import {useAllControllersFromRoom} from "../../hooks/useController.ts";
import ViewInArIcon from '@mui/icons-material/ViewInAr';
import {Room3DCanvas} from "../../components/3d/Room/Room3DCanvas.tsx";


export function RoomManager() {
    const {roomid} = useParams<{ roomid: string }>()
    const {id} = useParams<{ id: string }>()

    const {room, isLoading: roomLoading, isError: roomError} = useRoom(Number(roomid));
    const [currentRoom, setCurrentRoom] = useState(room);

    const [modalOpen, setModalOpen] = useState(false);
    const [clickPos, setClickPos] = useState<{ x: number; y: number } | null>(null);

    const [selectedType, setSelectedType] = useState<ControllerType | null>(null);
    const [value, setValue] = useState('1');

    const [show3D, setShow3D] = useState(false);

    //TODO : Use effect kan miss weg
    useEffect(() => {
        setCurrentRoom(room!);
    }, [room]);
    //TODO  miss andere manier?
    const {isLoading,isError,controllers} = useAllControllersFromRoom(Number(roomid))

    if (isLoading) {
        return true
    }

    if (isError || !controllers) {
        return true
    }


    const handleChange = (event: SyntheticEvent, newValue: string) => {
        event.preventDefault()
        setValue(newValue);
    };

    if (roomLoading)
        return <CircularProgress/>
    if (roomError || !room)
        return <div>Error!</div>

    return (
        <div
            style={{
                width: "100%",
                minHeight: "100vh",
                padding: "2rem",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                backgroundColor: "#f5f5f5"
            }}
        >
            <Typography variant="h4" fontWeight="bold" gutterBottom textAlign="center">
                {currentRoom?.name || "Loading..."}
            </Typography>
            <Box
                sx={{
                    display: "flex",
                    flexDirection: { xs: "column", md: "row" },
                    gap: 4,
                    alignItems: "flex-start",
                    width: "100%",
                    maxWidth: "1100px",
                    justifyContent: "flex-start",
                }}
            >
                <Box
                    sx={{
                        flex: { xs: "1 1 100%", md: "0 0 25%" },
                        display: "flex",
                        flexDirection: "column",
                        gap: 3,
                    }}
                >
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
                    <Room3DCanvas
                        height={room.height}
                        width={room.width}
                        controllers={controllers}
                        open={show3D}
                        onClose={() => setShow3D(false)}
                        roomName={currentRoom!.name ?? ""}
                    />
                    <Box
                        sx={{
                            p: 3,
                            border: "1px solid #ddd",
                            borderRadius: 2,
                            boxShadow: 2,
                            backgroundColor: "#fafafa",
                        }}
                    >
                        {currentRoom && (
                            <UpdateSpaceForm
                                space={currentRoom}
                                typeSpace={TypeSpace.room}
                                onChange={async (updatedRoom) => {
                                    setCurrentRoom({
                                        ...updatedRoom,
                                        floorId: Number(id),
                                    });
                                }}
                            />
                        )}
                    </Box>
                </Box>

                <Box
                    sx={{
                        flex: { xs: "1 1 100%", md: "0 0 65%" },
                        border: "1px solid #ddd",
                        borderRadius: 2,
                        boxShadow: 2,
                        backgroundColor: "#fff",
                    }}
                >

                    <TabContext value={value}>
                        <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
                            <TabList onChange={handleChange} aria-label="lab API tabs example" centered>
                                <Tab label="Interactive Room Plan" value="1" />
                                <Tab label="Controller List" value="2" />
                            </TabList>
                        </Box>

                        <TabPanel
                            value="1"
                            sx={{
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                                minHeight: "400px",
                                p: 0,
                                pt: 0,
                            }}
                        >
                            <Stack spacing={2} width="100%">
                                <Box
                                    sx={{
                                        py: 1,
                                        px: 2,
                                        backgroundColor: "#f9f9f9",
                                        borderBottom: "1px solid #e0e0e0",
                                    }}
                                >
                                    <Stack direction="row" spacing={1.5} flexWrap="wrap" justifyContent="center" alignItems="center">
                                        <Typography variant="body2" fontWeight="bold" sx={{ mr: 1 }}>
                                            Select Type:
                                        </Typography>
                                        <TypeButton
                                            type={ControllerType.Light}
                                            selected={selectedType === ControllerType.Light}
                                            disabeld={false}
                                            onClick={setSelectedType}
                                        />
                                        <TypeButton
                                            type={ControllerType.Lock}
                                            disabeld={false}
                                            selected={selectedType === ControllerType.Lock}
                                            onClick={setSelectedType}
                                        />
                                        <TypeButton
                                            type={ControllerType.Audio}
                                            disabeld={controllers.some(c => c.type === ControllerType.Audio)}
                                            selected={selectedType === ControllerType.Audio}
                                            onClick={setSelectedType}
                                        />
                                        <TypeButton
                                            type={ControllerType.Heating}
                                            selected={selectedType === ControllerType.Heating}
                                            disabeld={controllers.some(c => c.type === ControllerType.Heating)}
                                            onClick={setSelectedType}
                                        />
                                    </Stack>
                                </Box>

                                {/* Alert when nothing selected */}
                                {selectedType === null && (
                                    <Alert severity="info" sx={{ mx: 2 }}>
                                        Select a controller type above to place it on the room plan
                                    </Alert>
                                )}

                                {/* Room Plan - Centered */}
                                {currentRoom && (
                                    <Box
                                        sx={{
                                            display: "flex",
                                            justifyContent: "center",
                                            alignItems: "center",
                                            minHeight: "400px",
                                            p: 3,
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                width: room.width,
                                                height: room.height,
                                                backgroundColor: selectedType === null ? "#f0f0f0" : "#fff",
                                                boxShadow: 1,
                                                borderRadius: 1,
                                                border: selectedType === null ? "2px dashed #ccc" : "1px solid #e0e0e0",
                                                opacity: selectedType === null ? 0.6 : 1,
                                                transition: "all 0.3s ease",
                                            }}
                                        >
                                            <InteractiveRoomPlan
                                                room={currentRoom}
                                                currentType={selectedType}
                                                disabeld={selectedType == null}
                                                onClick={({ x, y }) => {
                                                    setClickPos({ x, y });
                                                    setModalOpen(true);
                                                }}
                                            />
                                        </Box>
                                    </Box>
                                )}
                            </Stack>
                        </TabPanel>

                        {/* Tab 2 */}
                        <TabPanel
                            value="2"
                            sx={{
                                p: 0,
                                minHeight: "400px",
                                display: "flex",
                                flexDirection: "column",
                            }}
                        >
                            <ControllersList roomId={room.id!}/>
                        </TabPanel>
                    </TabContext>
                </Box>
            </Box>

            {/* Modal */}
            {modalOpen && clickPos && selectedType !== null && selectedType !== undefined && (
                <AddControllerModal
                    controller={{
                        name: "",
                        upcCode: "",
                        description: null,
                        defaultValue: 0,
                        value: 0,
                        roomId: room.id,
                        x: clickPos.x,
                        y: clickPos.y,
                        type: selectedType,
                    }}
                    onClose={() => setModalOpen(false)}
                />
            )}
        </div>

    )
}