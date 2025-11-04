import {Box, Button, Card, CardContent, CircularProgress, Dialog, IconButton, Typography} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import {SceneDetailDialog} from "./SceneDetailDialog.tsx";
import {useState} from "react";
import {useAllUserScenes, useDeleteUserScene} from "../../../hooks/useUserScene.ts";
import type {UserScene} from "../../../model/UserScene.ts";
import {Link} from "react-router";

interface ScenesTabProps {
    searchQuery: string;
}

export function ScenesTab({searchQuery}: ScenesTabProps){
    const {isLoading,isError,userScenes:scenes} = useAllUserScenes();
    const [selectedScene, setSelectedScene] = useState<UserScene | null >(null);
    const {isPending,isError:deleteError,DeleteUserScene} = useDeleteUserScene();


    if(isLoading) return <CircularProgress />;
    if(isError || !scenes) return <div>Error</div>;

    const filteredScenes = scenes.filter(scene => {
        const query = searchQuery.toLowerCase();
        const sceneName = scene.name.toLowerCase();

        return sceneName.includes(query);
    });

    if (filteredScenes.length === 0) {
        return null;
    }

    const handleDelete = (sceneId: number, event: React.MouseEvent) => {
        event.stopPropagation();
        DeleteUserScene(sceneId);
    };

    if(isPending) return <CircularProgress />;
    if(deleteError) return <div>Error</div>;

    return(
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6" fontWeight="bold" sx={{ color: '#2c3e50' }}>
                    Available Scenes
                </Typography>
                <Button
                    variant="contained"
                    color="primary"
                    startIcon={<AddIcon />}
                    component={Link}
                    to="/user/scene/add"
                    sx={{ borderRadius: 2 }}
                >
                    Add Scene
                </Button>
            </Box>

            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }, gap: 2 }}>
                {filteredScenes.map((scene) => (
                    <Card
                        key={scene.id}
                        sx={{
                            borderRadius: 3,
                            transition: 'all 0.3s',
                            cursor: 'pointer',
                            '&:hover': { transform: 'translateY(-4px)', boxShadow: 4 }
                        }}
                        onClick={() => setSelectedScene(scene)}
                    >
                        <CardContent>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                                <Typography variant="h6" fontWeight="600" sx={{ flex: 1, fontSize: { xs: '1rem', md: '1.25rem' } }}>
                                    {scene.name}
                                </Typography>
                                <IconButton
                                    size="small"
                                    component={Link}
                                    to={`/user/scene/update/${scene.id}`}
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    <EditIcon fontSize="small" />
                                </IconButton>
                                <IconButton
                                    size="small"
                                    onClick={(e) => handleDelete(scene.id!, e)}
                                    color="error"
                                >
                                    <DeleteIcon fontSize="small" />
                                </IconButton>
                            </Box>
                            <Typography variant="body2" color="text.secondary">
                                {scene.description}
                            </Typography>
                        </CardContent>
                    </Card>
                ))}
            </Box>

            <Dialog
                open={selectedScene != null}
                onClose={()=> setSelectedScene(null)}
                maxWidth="sm"
                fullWidth
            >
                <SceneDetailDialog scene={selectedScene!} onClose={()=> setSelectedScene(null)}/>
            </Dialog>
        </Box>
    )
}