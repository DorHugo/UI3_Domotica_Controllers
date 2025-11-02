import {
    Box,
    Typography,
    Button, CircularProgress,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import {useAllScenes} from "../../hooks/useScene.ts";
import {SceneCard} from "../../components/Scene/SceneCard.tsx";
import {Link} from "react-router";
import {useState} from "react";

export function ScenesPage() {
    const {isLoading, isError, scenes} = useAllScenes();
    const [deletedIds, setDeletedIds] = useState<Set<number>>(new Set());
    if (isLoading) {
        return <CircularProgress/>
    }
    if (isError || !scenes) {
        return <div>Error</div>;
    }
    const filteredScenes = scenes.filter(scene => !deletedIds.has(scene.id!));

    return (
        <Box
            sx={{
                p: 4,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
            }}
        >
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    width: "100%",
                    maxWidth: "1200px",
                    mb: 4,
                }}
            >
                <Typography variant="h3" fontWeight="bold">
                    Scenes
                </Typography>

                <Button
                    variant="contained"
                    startIcon={<AddIcon/>}
                    sx={{
                        borderRadius: 3,
                        px: 3,
                        py: 1,
                        textTransform: "none",
                        fontWeight: "bold",
                    }}
                    component={Link}
                    to="/admin/scene/add"
                >
                    Add Scene
                </Button>
            </Box>
            <Box
                sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 3,
                    justifyContent: "center",
                }}
            >
                {filteredScenes.map((scene) => (
                    <SceneCard key={scene.id}
                               scene={scene}
                               onDelete={(sceneId) => {
                                   setDeletedIds(prev => new Set(prev).add(sceneId));
                               }}
                    />
                ))}
            </Box>
        </Box>
    );
}
