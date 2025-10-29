import {Box, Card, CardActions, CardContent, Chip, CircularProgress, IconButton, Typography} from "@mui/material";
import {ControllerType} from "../../model/ControllerType.ts";
import {useAllControllersFromRoom} from "../../hooks/useController.ts";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";

interface ControllerListView {
    roomId: number
}

export function ControllersList({roomId}: ControllerListView) {
    const {isLoading,isError,controllers} = useAllControllersFromRoom(roomId)

    if(isLoading) return <CircularProgress/>
    if(isError || !controllers)
        return null

    return (
        <Box
            sx={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)', // altijd 2 per rij
                gap: 2,
                justifyContent: 'center', // centraalt de grid
                margin: '0 auto',
            }}
        >
            {controllers.map((controller) => (
                <Card
                    key={controller.id}
                    sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        width: 300,  // vaste breedte
                        height: 200, // vaste hoogte
                    }}
                >
                    <CardContent sx={{ flexGrow: 1, overflow: 'hidden' }}>
                        <Typography
                            variant="h6"
                            component="div"
                            gutterBottom
                            sx={{ wordWrap: 'break-word' }} // zorgt dat tekst automatisch wrapt
                        >
                            {controller.name}
                        </Typography>
                        <Typography sx={{ mb: 1.5 }}>
                            <Chip label={`${ControllerType[controller.type]}`} size="small" />
                        </Typography>
                        <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ wordWrap: 'break-word', overflow: 'hidden' }}
                        >
                            {controller.description}
                        </Typography>
                    </CardContent>
                    <CardActions disableSpacing sx={{alignItems: 'right'}}>
                        <IconButton aria-label="add to favorites">
                            <DeleteIcon/>
                        </IconButton>
                        <IconButton aria-label="share">
                            <EditIcon/>
                        </IconButton>
                    </CardActions>
                </Card>
            ))}
        </Box>
    );
}