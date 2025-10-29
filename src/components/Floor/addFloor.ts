import type {Floor} from "../../model/Floor.ts";

export function addFloorToSelect(newFloor: Floor) {
    const selectElement = document.getElementById("FloorSelectElement")
    if(!selectElement)
        return null

    selectElement.insertAdjacentHTML(
        "beforeend",
        `<option value="${newFloor.id}">${newFloor.name}</option>`
    );
}