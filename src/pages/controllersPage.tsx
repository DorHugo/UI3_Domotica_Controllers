import {CircularProgress, Typography} from "@mui/material";
import {useAllControllers} from "../hooks/useController.ts";
import type {Controller} from "../model/Controller.ts";
import {ControllerCard} from "../components/Controller/ControllerCard.tsx";

export function ControllersPage() {
    const { isError, isLoading, controllers } = useAllControllers();

    if (isLoading) return <CircularProgress />;

    if (isError || !controllers) return <Typography color="error">Error loading rooms!</Typography>;
    if (controllers.length === 0) return <Typography>No rooms available</Typography>;

    return (
        <div
            style={{
                display: "grid",
                gap: "16px",
                gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
                padding: "16px"
            }}
        >
            {controllers.map((controller: Controller) => (
                <ControllerCard key={controller.id} controller={controller} />
            ))}
        </div>
    );
}