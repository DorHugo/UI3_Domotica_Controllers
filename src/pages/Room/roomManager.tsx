import {Link, useParams} from "react-router";
import {type SyntheticEvent, useEffect, useState} from "react";
import {TypeSpace} from "../../model/TypeSpace.ts";
import {useRoom} from "../../hooks/useRoom.ts";
import {InteractiveRoomPlan} from "../../components/Room/InteractiveRoomPlan.tsx";
import {ControllerType} from "../../model/ControllerType.ts";
import {AddControllerModal} from "../../components/Controller/addController.tsx";
import {TypeButton} from "../../components/Controller/Type.tsx";
import {UpdateSpaceForm} from "../../components/Space/updateSpaceForm.tsx";
import {Box, Button, CircularProgress, Stack, Tab, Typography, Alert, Container} from "@mui/material"
import {TabContext, TabList, TabPanel} from "@mui/lab";
import {ControllersList} from "../../components/Controller/controllerList.tsx";
import {useAllControllersFromRoom} from "../../hooks/useController.ts";
import ViewInArIcon from '@mui/icons-material/ViewInAr';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import {Room3DCanvas} from "../../components/3d/Room/Room3DCanvas.tsx";


export function RoomManager() {
    const {roomid} = useParams<{ roomid: string }>()
    const {id} = useParams<{ id: string }>()

    const {room, isLoading: isRoomLoading, isError: isRoomError} = useRoom(Number(roomid));
    const {isLoading: isControllersLoading, isError: isControllersError, controllers} = useAllControllersFromRoom(Number(roomid))

    const [currentRoom, setCurrentRoom] = useState(room);
    const [modalOpen, setModalOpen] = useState(false);
    const [clickPos, setClickPos] = useState<{ x: number; y: number } | null>(null);
    const [selectedType, setSelectedType] = useState<ControllerType | null>(null);
    const [value, setValue] = useState('1');
    const [show3D, setShow3D] = useState(false)

    useEffect(() => {
        if (room) {
            setCurrentRoom(room);
        }
    }, [room]);

    const calculateScale = () => {
        if (!room) return 1;
        const maxDimension = Math.max(room.width, room.height);
        const targetSize = 400;
        return Math.max(1, targetSize / maxDimension);
    };

    const scale = calculateScale();

    const handleChange = (event: SyntheticEvent, newValue: string) => {
        event.preventDefault()
        setValue(newValue);
    };

    if (isRoomLoading || isControllersLoading) {
        return (
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    minHeight: "400px"
                }}
            >
                <CircularProgress />
            </Box>
        );
    }

    if (isRoomError || !room) {
        return (
            <Box sx={{ display: "flex", justifyContent: "center", p: 3 }}>
                <Alert severity="error">Error loading room</Alert>
            </Box>
        );
    }

    if (isControllersError || !controllers) {
        return (
            <Box sx={{ display: "flex", justifyContent: "center", p: 3 }}>
                <Alert severity="error">Error loading controllers</Alert>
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
                        to={`/admin/floor/${id}`}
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

                <Room3DCanvas
                    height={room.height}
                    width={room.width}
                    controllers={controllers}
                    open={show3D}
                    onClose={() => setShow3D(false)}
                    roomName={currentRoom?.name ?? room.name}
                />

                <Box
                    sx={{
                        display: "flex",
                        flexDirection: { xs: "column", lg: "row" },
                        gap: 4,
                        width: "100%",
                        justifyContent: "center",
                        alignItems: { xs: "center", lg: "flex-start" }
                    }}
                >
                    <Box sx={{ width: { xs: "100%", lg: "auto" }, maxWidth: "600px" }}>
                        {currentRoom && (
                            <Box
                                sx={{
                                    bgcolor: "background.paper",
                                    borderRadius: 2,
                                    boxShadow: 1,
                                    p: 3
                                }}
                            >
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
                            </Box>
                        )}
                    </Box>

                    <Box
                        sx={{
                            bgcolor: "background.paper",
                            borderRadius: 2,
                            boxShadow: 1,
                            width: { xs: "100%", lg: "auto" },
                            flex: { lg: 1 },
                            maxWidth: "900px"
                        }}
                    >
                        <TabContext value={value}>
                            <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
                                <TabList onChange={handleChange} centered>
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
                                }}
                            >
                                <Stack spacing={2} width="100%">
                                    <Box
                                        sx={{
                                            py: 2,
                                            px: 2,
                                            borderBottom: "1px solid",
                                            borderColor: "divider"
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

                                    {selectedType === null && (
                                        <Box sx={{ px: 2 }}>
                                            <Alert severity="info">
                                                Select a controller type above to place it on the room plan
                                            </Alert>
                                        </Box>
                                    )}

                                    {currentRoom && (
                                        <Box
                                            sx={{
                                                display: "flex",
                                                justifyContent: "center",
                                                alignItems: "center",
                                                minHeight: "500px",
                                                p: 1,
                                                overflow: "auto"
                                            }}
                                        >
                                            <Box
                                                sx={{
                                                    width: room.width * scale,
                                                    height: room.height * scale,
                                                    backgroundColor: selectedType === null ? "grey.100" : "background.default",
                                                    boxShadow: 1,
                                                    borderRadius: 1,
                                                    border: selectedType === null ? "2px dashed" : "1px solid",
                                                    borderColor: selectedType === null ? "grey.400" : "divider",
                                                    opacity: selectedType === null ? 0.6 : 1,
                                                    transition: "all 0.3s ease",
                                                    position: "relative"
                                                }}
                                            >
                                                <InteractiveRoomPlan
                                                    room={currentRoom}
                                                    currentType={selectedType}
                                                    disabeld={selectedType == null}
                                                    scale={scale}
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

                            <TabPanel
                                value="2"
                                sx={{
                                    p: 2,
                                    minHeight: "400px",
                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "flex-start"
                                }}
                            >
                                <ControllersList roomId={room.id!}/>
                            </TabPanel>
                        </TabContext>
                    </Box>
                </Box>
            </Stack>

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
                    onClose={() =>{ setModalOpen(false)
                        setSelectedType(null)
                    }}
                />
            )}
        </Container>
    );
}