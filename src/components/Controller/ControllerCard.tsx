import type {Controller} from "../../model/Controller.ts";
import {Box, Card, CardContent, Chip, CircularProgress, IconButton, Typography, Stack, Divider, Alert} from "@mui/material";
import {Link} from "react-router";
import EditIcon from "@mui/icons-material/Edit";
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
        return (
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    minHeight: "200px"
                }}
            >
                <CircularProgress/>
            </Box>
        );
    }

    if (isError || !room) {
        return (
            <Box sx={{ p: 2 }}>
                <Alert severity="error">Error loading room data!</Alert>
            </Box>
        );
    }

    return (
        <Card
            sx={{
                width: "100%",
                maxWidth: 380,
                minHeight: 320,
                height: "100%",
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
            <CardContent sx={{ pb: 2, flexGrow: 1, display: "flex", flexDirection: "column" }}>
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 2 }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, flex: 1, minWidth: 0 }}>
                        <Box
                            sx={{
                                bgcolor: "secondary.main",
                                color: "secondary.contrastText",
                                borderRadius: "50%",
                                p: 1,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                flexShrink: 0
                            }}
                        >
                            <SettingsRemoteIcon fontSize="small" />
                        </Box>
                        <Typography
                            variant="h6"
                            fontWeight="600"
                            sx={{
                                mb: 0,
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap"
                            }}
                        >
                            {controller.name}
                        </Typography>
                    </Box>

                    <IconButton
                        component={Link}
                        to={`/admin/floor/${room.floorId}/room/${room.id}`}
                        size="small"
                        sx={{
                            bgcolor: "action.hover",
                            flexShrink: 0,
                            "&:hover": {
                                bgcolor: "primary.main",
                                color: "primary.contrastText"
                            }
                        }}
                    >
                        <EditIcon fontSize="small"/>
                    </IconButton>
                </Box>

                <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mb: 2 }}>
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

                <Box sx={{ mb: 2, minHeight: "48px", flexGrow: 1 }}>
                    {controller.description ? (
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
                            {controller.description}
                        </Typography>
                    ) : (
                        <Typography
                            variant="body2"
                            color="text.disabled"
                            sx={{ fontStyle: "italic" }}
                        >
                            No description available
                        </Typography>
                    )}
                </Box>

                <Divider sx={{ my: 2 }} />

                <Stack spacing={1.5}>
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            bgcolor: "action.hover",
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
                            sx={{
                                fontWeight: "600",
                                bgcolor: "background.paper",
                                border: "1px solid",
                                borderColor: "divider"
                            }}
                        />
                    </Box>

                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            bgcolor: "primary.light",
                            p: 1.5,
                            borderRadius: 1,
                            border: "1px solid",
                            borderColor: "primary.main"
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