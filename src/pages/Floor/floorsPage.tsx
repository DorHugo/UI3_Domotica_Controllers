import {useFloors} from "../../hooks/useFloors.ts";
import {FloorPlan} from "../../components/Floor/FloorPlan.tsx";
import {useEffect, useState} from "react";
import "../../components/Floor/Floor.scss"
import {Link} from "react-router-dom";
import {Button, CircularProgress, Dialog, DialogActions, DialogTitle} from "@mui/material";
import {TypeSpace} from "../../model/TypeSpace.ts";
import {AddSpaceForm} from "../../components/Space/AddSpaceFrom.tsx";
import {useDeleteFloor} from "../../hooks/useFloor.ts";
import type {Floor} from "../../model/Floor.ts";

export function FloorsPage() {
    const {floors, isLoading, isError} = useFloors();
    const [selectedFloorId, setSelectedFloorId] = useState<number | null>(null);
    const {isError:DeletingError,isPending:DeletingPending,DeleteFloor} = useDeleteFloor();


    const [openAddModal, setOpenAddModal] = useState(false);
    const [openDeleteModal, setOpenDeleteModal] = useState(false);
    const [floorList,setFloorList] = useState<Floor[]>(floors ?? [])

    useEffect(() => {
        if (floors) {
            setFloorList(floors);
        }
    }, [floors]);

    const handleDeleteFloor = () => {
        if(selectedFloorId) {
            DeleteFloor(selectedFloorId)
            setFloorList(prev => prev.filter(floor => floor.id !== selectedFloorId))
        }
        if(DeletingError)
            console.log("Deleting room")
        if(DeletingPending)
            console.log("Deleting pending room")

        setOpenDeleteModal(false)
        setSelectedFloorId(null)
    }

    if (isLoading) return <CircularProgress/>

    if (isError || !floors) return <div>Error!</div>

    const selectedFloor = floorList.find(floor => floor.id === selectedFloorId);

    return (
        <div className="floors-page-container">
            <div className="controls-bar">
                <select
                    name="floors"
                    id="FloorSelectElement"
                    className="floor-select"
                    onChange={(e) => setSelectedFloorId(Number(e.target.value))}
                >
                    <option value="">Choose a floor</option>
                    {floorList.map((floor) => (
                        <option key={floor.id} id={floor.id+""} value={floor.id}>
                            {floor.name}
                        </option>
                    ))}
                </select>
                <div className="button-group">

                    {selectedFloor ? (
                        <Link to={`/admin/floor/${selectedFloor.id}`} className="floor-action-button">
                            Edit Floor
                        </Link>
                    ) : <button className="floor-action-button" disabled title="Select a floor first">
                        Edit Floor
                    </button>}
                    <input type="button" value="Add new Floor" className="floor-action-button add-new"
                           onClick={() => setOpenAddModal(true)}
                    />
                    <input type="button" value="DeleteFloor" className="floor-action-button add-new"
                           onClick={() => setOpenDeleteModal(true)} disabled={!selectedFloor}
                    />
                    <AddSpaceForm
                        open={openAddModal}
                        onClose={() => setOpenAddModal(false)}
                        typeSpace={TypeSpace.floor}
                        onChange={(newFloor) => {
                            setOpenAddModal(false);
                            setFloorList(prev => [...prev, newFloor]);
                        }}
                    />
                </div>
            </div>
            <div className="floor-plan-wrapper">
                {selectedFloor ? (
                    <FloorPlan
                        floor={selectedFloor}
                    />
                ) : (
                    <div className="no-floor-selected">No floor selected</div>
                )}
            </div>
            <Dialog
                open={openDeleteModal}
                keepMounted
                onClose={() => setOpenDeleteModal(false)}
                aria-describedby="alert-dialog-slide-description"
            >
                <DialogTitle>{"Are you sure you want to delete the room"}</DialogTitle>
                <DialogActions>
                    <Button onClick={() => setOpenDeleteModal(false)}>Disagree</Button>
                    <Button onClick={handleDeleteFloor}>Agree</Button>
                </DialogActions>
            </Dialog>
        </div>
    )
}