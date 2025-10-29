import {Link, useParams} from "react-router";
import {type SyntheticEvent, useEffect, useState} from "react";
import {TypeSpace} from "../model/TypeSpace.ts";
import {useRoom} from "../hooks/useRoom.ts";
import {InteractiveRoomPlan} from "../components/Room/InteractiveRoomPlan.tsx";
import {ControllerType} from "../model/ControllerType.ts";
import {AddControllerModal} from "../components/Controller/addController.tsx";
import {TypeButton} from "../components/Controller/Type.tsx";
import {UpdateSpaceForm} from "../components/Space/updateSpaceForm.tsx";
import {Box, Button, CircularProgress, Stack, Tab, Typography} from "@mui/material"
import {TabContext, TabList, TabPanel} from "@mui/lab";
import {ControllersList} from "../components/Controller/controllerList.tsx";
import {useAllControllersFromRoom} from "../hooks/useController.ts";


function RoomManager() {
    const {roomid} = useParams<{ roomid: string }>()
    const {id} = useParams<{ id: string }>()

    const {room, isLoading: roomLoading, isError: roomError} = useRoom(Number(roomid));
    const [currentRoom, setCurrentRoom] = useState(room);

    const [modalOpen, setModalOpen] = useState(false);
    const [clickPos, setClickPos] = useState<{ x: number; y: number } | null>(null);

    const [selectedType, setSelectedType] = useState<ControllerType | null>(null);
    const [value, setValue] = useState('1');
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
                    <Button
                        variant="contained"
                        color="primary"
                        sx={{ width: "fit-content", alignSelf: "flex-start" }}
                    >
                        <Link to="/admin/floors" style={{ textDecoration: "none", color: "inherit" }}>
                            Go Back
                        </Link>
                    </Button>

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
                                        id: updatedRoom.id!,
                                    });
                                }}
                            />
                        )}
                    </Box>
                </Box>

                <Box
                    sx={{
                        flex: { xs: "1 1 100%", md: "0 0 65%" },
                        p: 3,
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

                        {/* Tab 1 */}
                        <TabPanel
                            value="1"
                            sx={{
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                                backgroundColor: "#e0e0e0",
                                minHeight: "400px",
                                p: 2
                            }}
                        >
                            <Stack spacing={2} flexWrap="wrap" justifyContent="center">
                            <Stack direction="row" spacing={2} flexWrap="wrap" justifyContent="center">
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
                            {currentRoom && (
                                <Box
                                    sx={{
                                        width: room.width,
                                        height: room.height,
                                        backgroundColor: "#fff",
                                        boxShadow: 1,
                                        borderRadius: 1,
                                        mx: "auto",
                                        my: "auto",
                                        display: "flex",
                                        justifyContent: "center",
                                        alignItems: "center",
                                    }}
                                >
                                    <InteractiveRoomPlan
                                        room={currentRoom}
                                        disabeld={selectedType ==null}
                                        onClick={({ x, y }) => {
                                            setClickPos({ x, y });
                                            setModalOpen(true);
                                        }}
                                    />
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

export default RoomManager
















