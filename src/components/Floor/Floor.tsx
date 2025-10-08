import "./Floor.scss"
import type {Floor} from "../../model/Floor.ts";

interface FloorPlanView {
    floor:Floor;
}

export function FloorPlan({floor}:FloorPlanView) {

    return (
        <div className="floor-plan-wrapper">
            <h2 className="floor-plan-title">{floor.name}</h2>
            <div style={{ position: "relative",padding:25 }}>
                <div style={{
                    margin:"auto",
                    left: floor.x,
                    top: floor.y,
                    width: floor.width,
                    height: floor.height,
                    border: "1px solid #333",
                    backgroundColor: "lightblue"
                }} />
            </div>
        </div>
    );
}