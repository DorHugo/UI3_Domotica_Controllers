import {Box, Card, CardActions, CardContent, Chip, IconButton, Typography } from "@mui/material";
import type {Room} from "../../model/Room.ts";
import DeleteIcon from "@mui/icons-material/Delete";
import { Link } from "react-router";
import EditIcon from "@mui/icons-material/Edit";


interface RoomCardView{
    room:Room
}

export function RoomCard({room}:RoomCardView){

    return(
            <Card sx={{ maxWidth: 300, cursor: "pointer", position: "relative" }} elevation={3}>
                <CardContent>
                    <Typography variant="h6" gutterBottom>
                        {room.name}
                    </Typography>

                    <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mb: 1 }}>
                        <Chip label={`Floor: ${room.floorId}`} color="primary" size="small" />
                    </Box>
                    <Typography variant="body2" color="text.secondary">
                        {room.description}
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