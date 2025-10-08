import "./Floor.scss"

interface FloorPlanView {
    heightFloor:number;
    widthFloor:number;
    name:string;
}

export function FloorPlan({heightFloor, widthFloor,name}:FloorPlanView) {
    const planStyle = {
        height: `${heightFloor}px`,
        width: `${widthFloor}px`,
    };

    return (
        <div className="floor-plan-wrapper">
            <h2 className="floor-plan-title">{name}</h2>
            <div className="floor-plan-grid" style={planStyle}>
            </div>
        </div>
    );
}