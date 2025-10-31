import {type SyntheticEvent, useState} from 'react';
import {Box, Paper, Tab, Tabs, TextField, Typography,} from '@mui/material';
import {ScheduledScenes} from "../components/user/ScheduledScenes.tsx";
import {ActiveScenes} from "../components/user/ActiveScenes.tsx";
import {ScenesTab} from "../components/user/ScenesTab.tsx";
import {ControllersTab} from "../components/user/ControllersTab.tsx";

export function UserDashboard() {
    const [searchQuery, setSearchQuery] = useState('');
    const [activeTab, setActiveTab] = useState(0);

    const handleTabChange = (event: SyntheticEvent, newValue: number) => {
        event.preventDefault()
        setActiveTab(newValue);
    };

    return (
        <Box sx={{ minHeight: '100vh', bgcolor: '#f5f7fa', p: { xs: 2, sm: 3, md: 4 } }}>
            <Box sx={{ maxWidth: 1400, mx: 'auto' }}>
                {/* Header */}
                <Box sx={{ mb: { xs: 3, md: 4 } }}>
                    <Typography variant="h3" fontWeight="bold" sx={{ mb: 1, color: '#2c3e50', fontSize: { xs: '1.75rem', md: '3rem' } }}>
                        Dashboard
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                        Control your domotica system
                    </Typography>
                </Box>

                <TextField
                    fullWidth
                    placeholder="Search controllers or rooms..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    sx={{
                        mb: 3,
                        '& .MuiOutlinedInput-root': {
                            bgcolor: 'white',
                            borderRadius: 3,
                            '& fieldset': { borderColor: '#e0e0e0' },
                        }
                    }}
                />

                {/* Tabs */}
                <Paper sx={{ mb: 3, borderRadius: 3, overflow: 'hidden' }}>
                    <Tabs
                        value={activeTab}
                        onChange={handleTabChange}
                        variant="fullWidth"
                        sx={{
                            bgcolor: 'white',
                            '& .MuiTab-root': {
                                textTransform: 'none',
                                fontSize: { xs: 14, md: 16 },
                                fontWeight: 600,
                                minHeight: { xs: 56, md: 64 },
                            },
                        }}
                    >
                        <Tab label="Controllers" />
                        <Tab label="Scenes" />
                    </Tabs>
                </Paper>

                {/* Main Content */}
                <Box sx={{ display: 'flex', flexDirection: { xs: 'column', lg: 'row' }, gap: 3 }}>
                    {/* Left Side - Controllers/Scenes */}
                    <Box sx={{ flex: 1 }}>
                        {activeTab === 0 ? (
                           <ControllersTab />
                        ) : (
                            <ScenesTab/>
                        )}
                    </Box>

                    {/* Right Sidebar */}
                    <Box sx={{ width: { xs: '100%', lg: 350 } }}>
                        {/* Active Scenes: TODO : ZORGEN DAT DE ACTIVE EN SCHEDULED WORDEN OPGEDEELD */}
                        <ActiveScenes/>
                        {/* Scheduled Scenes */}
                        <ScheduledScenes/>
                    </Box>
                </Box>
            </Box>
        </Box>
    );
}