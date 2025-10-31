import type {Scene} from "../../model/Scene.ts";
import {
    Box, Button,
    Card,
    CardContent,
    CardHeader, Dialog, DialogActions, DialogTitle,
    Divider,
    IconButton,
    List,
    ListItem,
    ListItemText, Snackbar,
    Typography
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import {useDeleteScene} from "../../hooks/useScene.ts";
import {useState} from "react";
import {Link} from "react-router";


interface SceneCardProp {
    scene: Scene
    onDelete:(sceneId: number) => void;
}


export function SceneCard({scene,onDelete}:SceneCardProp){
    const {isPending,isError,DeleteScene} = useDeleteScene();
    const [openDeleteModal, setOpenDeleteModal] = useState(false);

    const handleDeleteScene = () => {
        DeleteScene(scene.id!)
        setOpenDeleteModal(false);
        onDelete(scene.id!)
    }
    //get scene timeslot
    return (
        <><Card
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
                subheader={scene.description}/>
            <Divider/>

            <CardContent sx={{flexGrow: 1, overflowY: "auto", p: 2}}>
                <Typography
                    variant="subtitle2"
                    fontWeight="bold"
                    gutterBottom
                >
                    Linked Controllers:
                </Typography>
                <List dense sx={{p: 0}}>
                    {scene.controllerValue.map((ctrl, idx) => (
                        <ListItem key={idx} disableGutters>
                            <ListItemText
                                primary={ctrl.controllerName}
                                secondary={`Value: ${ctrl.value}`}/>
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
                <Box sx={{display: "flex", alignItems: "center", gap: 2}}>

                </Box>

                <Box>
                    <IconButton color="primary"
                                component={Link}
                                to={`/admin/scene/edit/${scene.id}`}>
                        <EditIcon/>
                    </IconButton>
                    <IconButton color="error">
                        <DeleteIcon onClick={() => setOpenDeleteModal(true)} />
                    </IconButton>
                </Box>
            </Box>
        </Card><Dialog
            open={openDeleteModal}
            keepMounted
            onClose={() => setOpenDeleteModal(false)}
            aria-describedby="alert-dialog-slide-description"
        >
            <DialogTitle>{"Are you sure you want to delete the room"}</DialogTitle>
            <DialogActions>
                <Button onClick={() => setOpenDeleteModal(false)}>Disagree</Button>
                <Button onClick={handleDeleteScene}>Agree</Button>
            </DialogActions>
        </Dialog>
            <Snackbar
                open={isError}
                autoHideDuration={6000}
                message="Faield to delete scene"
            />
            <Snackbar
                open={isPending}
                autoHideDuration={6000}
                message="Deleting scene"
            />
        </>
    )
}