import {Link, useParams} from "react-router";
import {useEffect, useState} from "react";
import {Button, CircularProgress, Stack} from "@mui/material";
import {TypeSpace} from "../model/TypeSpace.ts";
import {useRoom} from "../hooks/useRoom.ts";
import {InteractiveRoomPlan} from "../components/Room/InteractiveRoomPlan.tsx";
import {ControllerType} from "../model/ControllerType.ts";
import {AddControllerModal} from "../components/Controller/addController.tsx";
import {TypeButton} from "../components/Controller/Type.tsx";
import {UpdateSpaceForm} from "../components/Space/updateSpaceForm.tsx";


export function RoomManager() {
    const {roomid} = useParams<{ roomid: string }>()
    const {id} = useParams<{ id: string }>()

    const {room, isLoading: roomLoading, isError: roomError} = useRoom(Number(roomid));
    const [currentRoom, setCurrentRoom] = useState(room);

    const [modalOpen, setModalOpen] = useState(false);
    const [clickPos, setClickPos] = useState<{ x: number; y: number } | null>(null);

    const [selectedType, setSelectedType] = useState<ControllerType | null>(null);
    //TODO : Use effect kan miss weg
    useEffect(() => {
        setCurrentRoom(room!);
    }, [room]);

    if (roomLoading)
        return <CircularProgress/>
    if (roomError || !room)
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
                    {currentRoom && (
                        <UpdateSpaceForm
                            space={currentRoom}
                            typeSpace={TypeSpace.room}
                            onChange={
                                async (updatedRoom) => {
                                    setCurrentRoom({...updatedRoom, floorId: Number(id)});
                                }
                            }
                        />
                    )}
                </div>
                <TypeButton
                    type={ControllerType.Light}
                    selected={selectedType === ControllerType.Light}
                    onClick={setSelectedType}
                />
                <TypeButton
                    type={ControllerType.Lock}
                    selected={selectedType === ControllerType.Lock}
                    onClick={setSelectedType}
                />
                <TypeButton
                    type={ControllerType.Audio}
                    selected={selectedType === ControllerType.Audio}
                    onClick={setSelectedType}
                />
                <TypeButton
                    type={ControllerType.Heating}
                    selected={selectedType === ControllerType.Heating}
                    onClick={setSelectedType}
                />

            </Stack>
            <div className="d-flex flex-column">
                {currentRoom && (
                    <InteractiveRoomPlan room={currentRoom}
                                         onClick={({x, y}) => {
                                             setClickPos({x, y});
                                             setModalOpen(true);
                                         }}/>
                )}
                {modalOpen && clickPos && selectedType && (
                    <AddControllerModal
                        controller={
                            {
                                id: NaN,
                                name: "",
                                upcCode: "",
                                description: null,
                                defaultValue: 0,
                                value: 0,
                                roomId: room.id,
                                x: clickPos.x,
                                y: clickPos.y,
                                type: selectedType
                            }
                        }
                        onClose={() => setModalOpen(false)}
                    />
                )}
            </div>
        </div>
    )
}
















