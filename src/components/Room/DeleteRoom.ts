

export function removeRoomFromList(roomId: number) {
    const roomElement = document.getElementById(roomId.toString()) as HTMLElement
    roomElement.remove()
}