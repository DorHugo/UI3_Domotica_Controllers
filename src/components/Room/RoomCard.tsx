import {Box, Card, CardContent, Chip, CircularProgress, IconButton, Typography, Stack} from "@mui/material";
import type {Room} from "../../model/Room.ts";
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
                width: 320,
                height: 280,
                display: "flex",
                flexDirection: "column",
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
        >
            <CardContent sx={{
                pb: 2,
                flex: 1,
                display: "flex",
                flexDirection: "column",
                "&:last-child": { pb: 2 }
            }}>
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 2 }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                        <Box
                            sx={{
                                bgcolor: "primary.main",
                                color: "primary.contrastText",
                                borderRadius: "50%",
                                p: 1,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center"
                            }}
                        >
                            <MeetingRoomIcon />
                        </Box>
                        <Typography
                            variant="h6"
                            fontWeight="600"
                            sx={{
                                mb: 0,
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap",
                                maxWidth: "140px"
                            }}
                        >
                            {room.name}
                        </Typography>
                    </Box>

                    <Stack direction="row" spacing={0.5}>
                        <Link to={`/admin/floor/${room.floorId}/room/${room.id}`}>
                            <IconButton
                                size="small"
                                sx={{
                                    bgcolor: "action.hover",
                                    "&:hover": {
                                        bgcolor: "primary.main",
                                        color: "primary.contrastText"
                                    }
                                }}
                            >
                                <EditIcon fontSize="small" />
                            </IconButton>
                        </Link>
                    </Stack>
                </Box>
                <Box sx={{ mb: 2 }}>
                    <Chip
                        label={`Floor: ${floor.name}`}
                        color="primary"
                        size="small"
                        variant="outlined"
                    />
                </Box>
                <Box sx={{ flex: 1, mb: 2, minHeight: "40px" }}>
                    {room.description && (
                        <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{
                                display: "-webkit-box",
                                WebkitLineClamp: 2,
                                WebkitBoxOrient: "vertical",
                                overflow: "hidden"
                            }}
                        >
                            {room.description}
                        </Typography>
                    )}
                </Box>
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        bgcolor: "action.hover",
                        p: 1.5,
                        borderRadius: 1,
                        mt: "auto"
                    }}
                >
                    <AspectRatioIcon color="action" fontSize="small" />
                    <Typography variant="body2" color="text.secondary" fontWeight="500">
                        Size: {room.height}m × {room.width}m
                    </Typography>
                    <Chip
                        label={`${room.height * room.width}m²`}
                        size="small"
                        color="primary"
                        variant="filled"
                        sx={{ ml: "auto", fontWeight: "600" }}
                    />
                </Box>
            </CardContent>
        </Card>
    )
}