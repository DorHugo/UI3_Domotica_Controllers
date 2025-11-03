import {useFloors} from "../../../hooks/useFloors.ts";
import {Box, CircularProgress, Paper, Typography} from "@mui/material";
import {FloorControllerList} from "../FloorControllerList.tsx";
interface ControllersTabProps {
    searchQuery: string;
}
export function ControllersTab({searchQuery}: ControllersTabProps){
    const {isLoading,isError,floors} = useFloors()

    if(isLoading) return <CircularProgress/>
    if(isError || !floors) return <div>Error: {isError}</div>

    return (
        <Box>
            {floors.map((floor) => (
                <Paper key={floor.id} sx={{ mb: 3, borderRadius: 3, overflow: 'hidden' }}>
                    <Box sx={{ p: { xs: 2, md: 3 }, bgcolor: '#3f51b5', color: 'white' }}>
                        <Typography variant="h6" fontWeight="bold" sx={{ fontSize: { xs: '1rem', md: '1.25rem' } }}>
                            {floor.name}
                        </Typography>
                    </Box>
                    <Box sx={{ p: { xs: 2, md: 3 } }}>
                        <FloorControllerList floor={floor} searchQuery={searchQuery}/>
                    </Box>
                </Paper>
            ))}
        </Box>)
}