import {Box, Chip, CircularProgress, Divider, Paper, Typography} from "@mui/material";
import ScheduleIcon from "@mui/icons-material/Schedule";
import {useAllScenes} from "../../../hooks/useScene.ts";


export function ScheduledScenes() {
    const {isLoading,isError,scenes} = useAllScenes();
    if(isLoading) return <CircularProgress />;
    if(isError || !scenes) return <div>Error</div>;
    console.log(scenes);
    return (<Paper sx={{p: {xs: 2, md: 3}, borderRadius: 3}}>
        <Box sx={{display: 'flex', alignItems: 'center', gap: 1, mb: 3}}>
            <ScheduleIcon sx={{color: '#3f51b5'}}/>
            <Typography variant="h6" fontWeight="bold" sx={{fontSize: {xs: '1rem', md: '1.25rem'}}}>
                Schedule
            </Typography>
        </Box>
        {scenes.map((scene) => (
            <Box key={scene.id} sx={{mb: 3}}>
                <Box sx={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1}}>
                    <Typography variant="subtitle2" fontWeight="600" sx={{fontSize: {xs: '0.85rem', md: '0.875rem'}}}>
                        {scene.name}
                    </Typography>
                    <Chip
                        label={scene.description}
                        size="small"
                        sx={{bgcolor: '#e3f2fd', color: '#1976d2', fontWeight: 600}}
                    />
                </Box>
                <Box sx={{display: 'flex', gap: 0.5, flexWrap: 'wrap'}}>
                    {scene.sceneTimeSlot ? (
                        <div>{scene.sceneTimeSlot.startTime} : {scene.sceneTimeSlot.endTime}</div>
                    ) : (
                        <div>No schedule set</div>
                    )}
                </Box>
                <Divider sx={{mt: 2}}/>
            </Box>
        ))}
    </Paper>)
}