import {CircularProgress, Typography, Container, Box} from "@mui/material";
import {useAllControllers} from "../../hooks/useController.ts";
import type {Controller} from "../../model/Controller.ts";
import {ControllerCard} from "../../components/Controller/ControllerCard.tsx";

export function ControllersPage() {
    const { isError, isLoading, controllers } = useAllControllers();

    if (isLoading) return (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
            <CircularProgress />
        </Box>
    );

    if (isError || !controllers) return (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
            <Typography color="error">Error loading controllers!</Typography>
        </Box>
    );

    if (controllers.length === 0) return (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
            <Typography>No controllers available</Typography>
        </Box>
    );

    return (
        <Container maxWidth="xl" sx={{ py: 4 }}>
            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: {
                        xs: "repeat(1, 1fr)",
                        sm: "repeat(2, 1fr)",
                        md: "repeat(3, 1fr)",
                        lg: "repeat(4, 1fr)"
                    },
                    gap: 3,
                    justifyItems: "center",
                }}
            >
                {controllers.map((controller: Controller) => (
                    <ControllerCard key={controller.id} controller={controller} />
                ))}
            </Box>
        </Container>
    );
}