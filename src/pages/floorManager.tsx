import {useFloor} from "../hooks/useFloor.ts";
import {useParams} from "react-router";
import {FloorPlan} from "../components/Floor/Floor.tsx";
import "./floorManager.scss"

export function FloorManager() {
    const {id} = useParams<{ id: string }>()

    const {floor, isLoading:floorLoading, isError:floorError} = useFloor(Number(id));

    if (floorLoading)
        return <div>loading...</div>
    if (floorError|| !floor)
        return <div>Error!</div>

    return (
        <div className="d-flex flex-row flex-wrap justify-content-center align-items-center">
            <form>
                <div className="d-flex flex-column">
                    <label className="form-label">Naam</label>
                    <input type="text" placeholder="Naam verdieping" value={floor.name} className="form-control"/>


                    <label className="form-label">Descriptie</label>
                    <input type="text" placeholder="Descriptie" className="form-control" value={floor.description!}/>

                    <label className="form-label">Hight/width</label>
                    <input type="number" placeholder="Hight/width" className="form-control" value={floor.height}/>

                    <label className="form-label">x/y</label>
                    <input type="number" placeholder="x/y" className="form-control" value={floor.x}/>
                </div>
            </form>

            <div className="d-flex flex-column">
                    <FloorPlan floor={floor} />
            </div>
        </div>
    )
}