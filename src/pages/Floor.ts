export function removeFloorFromSelect(floorid:number){
    const select = document.getElementById(floorid.toString()) as HTMLOptionElement
    select.remove();
}