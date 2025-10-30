import type {Controller} from "../../model/Controller.ts";
import {Box, Card, CardActions, CardContent, Chip, CircularProgress, IconButton, Typography} from "@mui/material";
import {Link} from "react-router";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import {useRoom} from "../../hooks/useRoom.ts";
import {ControllerType} from "../../model/ControllerType.ts";

interface ControllerCardView {
    controller: Controller
}
export function ControllerCard({controller}:ControllerCardView){
    const {isLoading,isError,room} = useRoom(controller.roomId!)

    if(isLoading){
        return <CircularProgress/>
    }
    if(isError || !room){
        return <div>Error !</div>
    }
    return(
        <Card sx={{ maxWidth: 300, cursor: "pointer", position: "relative" }} elevation={3}>
            <CardContent>
                <Typography variant="h6" gutterBottom>
                    {controller.name}
                </Typography>

                <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mb: 1 }}>
                    <Chip label={`${ControllerType[controller.type]}`} color="primary" size="small" />
                    <Chip label={`${room.name}`} color="primary" size="small" />
                </Box>
                <Typography variant="body2" color="text.secondary">
                    {controller.description}
                </Typography>
            </CardContent>

            <CardActions sx={{ position: "absolute", top: 0, right: 0 }}>
                <Link to={`/admin/floor/${room.floorId}/room/${room.id}`} >
                    <IconButton edge="end" aria-label="edit">
                        <EditIcon/>
                    </IconButton>
                </Link>
                <IconButton
                    size="small"
                    color="error"
                    onClick={(e) => {
                        e.stopPropagation();
                    }}
                >
                    <DeleteIcon />
                </IconButton>
            </CardActions>
        </Card>
    )
}