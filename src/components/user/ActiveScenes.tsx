import {Box, CircularProgress, Paper, Typography} from "@mui/material";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import {useAllScenes} from "../../hooks/useScene.ts";
import {SceneTimeSlotDiv} from "./SceneTimeSlot.tsx";


export function ActiveScenes(){
    const {isLoading,isError,scenes} = useAllScenes();
    if(isLoading) return <CircularProgress />;
    if(isError || !scenes) return <div>Error</div>;

    return (<Paper sx={{ p: { xs: 2, md: 3 }, borderRadius: 3, mb: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
            <PlayArrowIcon sx={{ color: '#3f51b5' }} />
            <Typography variant="h6" fontWeight="bold" sx={{ fontSize: { xs: '1rem', md: '1.25rem' } }}>
                Active Scenes
            </Typography>
        </Box>
        {scenes.map((scene) => (
            <Box
                key={scene.id}
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    mb: 2,
                    p: 2,
                    borderRadius: 2,
                    bgcolor: '#f5f5f5',
                }}
            >
                <Box
                    sx={{
                        width: 12,
                        height: 12,
                        borderRadius: '50%',
                        animation: 'pulse 2s infinite',
                        '@keyframes pulse': {
                            '0%, 100%': { opacity: 1 },
                            '50%': { opacity: 0.5 },
                        },
                    }}
                />
                <Box sx={{ flex: 1 }}>
                    <Typography variant="subtitle2" fontWeight="600" sx={{ fontSize: { xs: '0.85rem', md: '0.875rem' } }}>
                        {scene.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                        <SceneTimeSlotDiv scene={scene}/>
                    </Typography>
                </Box>
            </Box>
        ))}
    </Paper>)
}