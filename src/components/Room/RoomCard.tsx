import {Box, Card, CardContent, Chip, CircularProgress, IconButton, Typography, Stack} from "@mui/material";
import type {Room} from "../../model/Room.ts";
import DeleteIcon from "@mui/icons-material/Delete";
import { Link } from "react-router";
import EditIcon from "@mui/icons-material/Edit";
import {useFloor} from "../../hooks/useFloor.ts";
import MeetingRoomIcon from '@mui/icons-material/MeetingRoom';
import AspectRatioIcon from '@mui/icons-material/AspectRatio';

interface RoomCardView{
    room:Room
}

export function RoomCard({room}:RoomCardView){
    const {floor, isLoading: floorLoading, isError: floorError} = useFloor(room.floorId);

    if (floorLoading)
        return <CircularProgress/>
    if (floorError || !floor)
        return <div>Error!</div>

    return(
        <Card
            sx={{
                maxWidth: 320,
                minWidth: 280,
                cursor: "pointer",
                transition: "all 0.3s ease",
                "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: 6
                },
                borderRadius: 2,
                overflow: "visible"
            }}
            elevation={2}
            className="h-100"
        >
            <CardContent sx={{ pb: 1 }}>
                {/* Header met icon en actions */}
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 2 }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                        <Box
                            sx={{
                                bgcolor: "primary.main",
                                color: "white",
                                borderRadius: "50%",
                                p: 1,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center"
                            }}
                        >
                            <MeetingRoomIcon />
                        </Box>
                        <Typography variant="h6" fontWeight="600" sx={{ mb: 0 }}>
                            {room.name}
                        </Typography>
                    </Box>

                    <Stack direction="row" spacing={0.5}>
                        <Link to={`/admin/floor/${room.floorId}/room/${room.id}`}>
                            <IconButton
                                size="small"
                                sx={{
                                    bgcolor: "grey.100",
                                    "&:hover": { bgcolor: "primary.light", color: "primary.main" }
                                }}
                            >
                                <EditIcon fontSize="small" />
                            </IconButton>
                        </Link>
                        <IconButton
                            size="small"
                            sx={{
                                bgcolor: "grey.100",
                                "&:hover": { bgcolor: "error.light", color: "error.main" }
                            }}
                            onClick={(e) => {
                                e.stopPropagation();
                            }}
                        >
                            <DeleteIcon fontSize="small" />
                        </IconButton>
                    </Stack>
                </Box>

                {/* Floor chip */}
                <Box sx={{ mb: 2 }}>
                    <Chip
                        label={`Floor: ${floor.name}`}
                        color="primary"
                        size="small"
                        variant="outlined"
                    />
                </Box>

                {/* Description */}
                {room.description && (
                    <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                            mb: 2,
                            display: "-webkit-box",
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden",
                            minHeight: "40px"
                        }}
                    >
                        {room.description}
                    </Typography>
                )}

                {/* Dimensions */}
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        bgcolor: "grey.50",
                        p: 1.5,
                        borderRadius: 1,
                        mt: 2
                    }}
                >
                    <AspectRatioIcon color="action" fontSize="small" />
                    <Typography variant="body2" color="text.secondary" fontWeight="500">
                        Size: {room.height}m × {room.width}m
                    </Typography>
                    <Chip
                        label={`${room.height * room.width}m²`}
                        size="small"
                        sx={{ ml: "auto", fontWeight: "600" }}
                    />
                </Box>
            </CardContent>
        </Card>
    )
}