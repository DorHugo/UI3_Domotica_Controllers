import {useFloors} from "../hooks/useFloors.ts";
import {FloorPlan} from "../components/Floor/FloorPlan.tsx";
import {useState} from "react";
import "../components/Floor/Floor.scss"
import {Link} from "react-router-dom";
import {CircularProgress} from "@mui/material";
import {TypeSpace} from "../model/TypeSpace.ts";
import {AddSpaceForm} from "../components/Space/AddSpaceFrom.tsx";
import {addFloorToSelect} from "../components/Floor/addFloor.ts";


export function FloorsPage() {
    const {floors, isLoading, isError} = useFloors();
    const [selectedFloorId, setSelectedFloorId] = useState<number | null>(null);


    const [openAddModal, setOpenAddModal] = useState(false);


    if (isLoading) return <CircularProgress/>

    if (isError || !floors) return <div>Error!</div>

    const selectedFloor = floors.find(floor => floor.id === selectedFloorId);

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
                    {floors.map((floor) => (
                        <option key={floor.id} value={floor.id}>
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
                    <AddSpaceForm
                        open={openAddModal}
                        onClose={() => setOpenAddModal(false)}
                        typeSpace={TypeSpace.floor}
                        onChange={(newFloor) => {
                            addFloorToSelect({...newFloor,id:newFloor.id!});
                            setOpenAddModal(false);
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
        </div>
    )
}