import type {Scene} from "../../model/Scene.ts";
import {
    Box, Card,
    CardContent,
    CardHeader, CircularProgress,
    Divider,
    IconButton,
    List,
    ListItem,
    ListItemText,
    Typography
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import {useRangeControllers} from "../../hooks/useController.ts";


interface SceneCardProp {
    scene: Scene
}


export function SceneCard({scene}:SceneCardProp){
    //Get controllers
    const ids = scene.controllerValue.map(c => c.id);
    const {isLoading,isError,controllers} = useRangeControllers(ids)
    if(isLoading){
        return <CircularProgress/>
    }
    if(isError || !controllers)
        return <div>Error</div>

    //get scene timeslot
    return (
        <Card
            key={scene.id}
            sx={{
                flex: "1 1 300px",
                maxWidth: "350px",
                minWidth: "300px",
                height: "360px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                borderRadius: 4,
                boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                transition: "all 0.3s ease",
                "&:hover": {
                    boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
                    transform: "translateY(-4px)",
                },
            }}
        >
            <CardHeader
                title={scene.name}
                subheader={scene.description}
            />
            <Divider />

            <CardContent sx={{ flexGrow: 1, overflowY: "auto", p: 2 }}>
                <Typography
                    variant="subtitle2"
                    fontWeight="bold"
                    gutterBottom
                >
                    Linked Controllers:
                </Typography>
                <List dense sx={{ p: 0 }}>
                    {controllers.map((ctrl, idx) => (
                        <ListItem key={idx} disableGutters>
                            <ListItemText
                                primary={ctrl.name}
                                secondary={`Value: ${ctrl.value}`}
                            />
                        </ListItem>
                    ))}
                </List>
            </CardContent>
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    p: 2,
                    pt: 0,
                }}
            >
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>

                </Box>

                <Box>
                    <IconButton color="primary">
                        <EditIcon />
                    </IconButton>
                    <IconButton color="error">
                        <DeleteIcon />
                    </IconButton>
                </Box>
            </Box>
        </Card>

    )
}