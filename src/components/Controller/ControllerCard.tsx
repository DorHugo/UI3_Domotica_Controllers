import type {Controller} from "../../model/Controller.ts";
import {Box, Card, CardContent, Chip, CircularProgress, IconButton, Typography, Stack, Divider} from "@mui/material";
import {Link} from "react-router";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import {useRoom} from "../../hooks/useRoom.ts";
import {ControllerType} from "../../model/ControllerType.ts";
import SettingsRemoteIcon from '@mui/icons-material/SettingsRemote';
import TuneIcon from '@mui/icons-material/Tune';
import ShowChartIcon from '@mui/icons-material/ShowChart';

interface ControllerCardView {
    controller: Controller
}

export function ControllerCard({controller}: ControllerCardView) {
    const {isLoading, isError, room} = useRoom(controller.roomId!)

    if (isLoading) {
        return <CircularProgress/>
    }
    if (isError || !room) {
        return <div>Error!</div>
    }

    return (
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
            <CardContent sx={{pb: 1}}>
                {/* Header met icon en actions */}
                <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 2}}>
                    <Box sx={{display: "flex", alignItems: "center", gap: 1.5}}>
                        <Box
                            sx={{
                                bgcolor: "secondary.main",
                                color: "white",
                                borderRadius: "50%",
                                p: 1,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center"
                            }}
                        >
                            <SettingsRemoteIcon/>
                        </Box>
                        <Typography variant="h6" fontWeight="600" sx={{mb: 0}}>
                            {controller.name}
                        </Typography>
                    </Box>

                    <Stack direction="row" spacing={0.5}>
                        <Link to={`/admin/floor/${room.floorId}/room/${room.id}`}>
                            <IconButton
                                size="small"
                                sx={{
                                    bgcolor: "grey.100",
                                    "&:hover": {bgcolor: "primary.light", color: "primary.main"}
                                }}
                            >
                                <EditIcon fontSize="small"/>
                            </IconButton>
                        </Link>
                        <IconButton
                            size="small"
                            sx={{
                                bgcolor: "grey.100",
                                "&:hover": {bgcolor: "error.light", color: "error.main"}
                            }}
                            onClick={(e) => {
                                e.stopPropagation();
                            }}
                        >
                            <DeleteIcon fontSize="small"/>
                        </IconButton>
                    </Stack>
                </Box>

                {/* Type en Room chips */}
                <Box sx={{display: "flex", gap: 1, flexWrap: "wrap", mb: 2}}>
                    <Chip
                        label={ControllerType[controller.type]}
                        color="secondary"
                        size="small"
                        variant="outlined"
                    />
                    <Chip
                        label={room.name}
                        color="primary"
                        size="small"
                        variant="outlined"
                    />
                </Box>

                {/* Description */}
                {controller.description && (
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
                        {controller.description}
                    </Typography>
                )}

                <Divider sx={{ my: 2 }} />

                {/* Values Section */}
                <Stack spacing={1.5}>
                    {/* Default Value */}
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            bgcolor: "grey.50",
                            p: 1.5,
                            borderRadius: 1
                        }}
                    >
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <TuneIcon color="action" fontSize="small" />
                            <Typography variant="body2" color="text.secondary" fontWeight="500">
                                Default Value
                            </Typography>
                        </Box>
                        <Chip
                            label={controller.defaultValue ?? "N/A"}
                            size="small"
                            sx={{ fontWeight: "600", bgcolor: "white" }}
                        />
                    </Box>

                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            bgcolor: "primary.50",
                            p: 1.5,
                            borderRadius: 1,
                            border: "1px solid",
                            borderColor: "primary.200"
                        }}
                    >
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <ShowChartIcon color="primary" fontSize="small" />
                            <Typography variant="body2" color="primary.main" fontWeight="600">
                                Current Value
                            </Typography>
                        </Box>
                        <Chip
                            label={controller.value ?? "N/A"}
                            size="small"
                            color="primary"
                            sx={{ fontWeight: "600" }}
                        />
                    </Box>
                </Stack>
            </CardContent>
        </Card>
    )
}