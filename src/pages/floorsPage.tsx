import {useFloors} from "../hooks/useFloors.ts";
import {FloorPlan} from "../components/Floor/Floor.tsx";
import {useState} from "react";
import "../components/Floor/Floor.scss"


export function FloorsPage(){
    const {floors, isLoading, isError} = useFloors();
    const [selectedFloorId, setSelectedFloorId] = useState<number | null>(null);

    if (isLoading) return <div>Loading...</div>
    if (isError || !floors) return <div>Error!</div>

    const selectedFloor = floors.find(floor => floor.id === selectedFloorId);

    return(
        <div className="floors-page-container">
            <div className="controls-bar">
                <select
                    name="floors"
                    id="floors"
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
                    <input type="button" value="Edit Floor" className="floor-action-button" />
                    <input type="button" value="Add new Floor" className="floor-action-button add-new" />
                </div>
            </div>
            {selectedFloor && (
                <FloorPlan
                    name={selectedFloor.name}
                    heightFloor={selectedFloor.height}
                    widthFloor={selectedFloor.width}
                />
            )}
        </div>
    )
}