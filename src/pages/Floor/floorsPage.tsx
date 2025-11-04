import {useFloors} from "../../hooks/useFloors.ts";
import {FloorPlan} from "../../components/Floor/FloorPlan.tsx";
import {useEffect, useState} from "react";
import {Link} from "react-router-dom";
import {
    Button,
    CircularProgress,
    Dialog,
    DialogActions,
    DialogTitle,
    Box,
    Stack,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Alert,
    Typography,
    Container
} from "@mui/material";
import {TypeSpace} from "../../model/TypeSpace.ts";
import {AddSpaceForm} from "../../components/Space/AddSpaceFrom.tsx";
import {useDeleteFloor} from "../../hooks/useFloor.ts";
import type {Floor} from "../../model/Floor.ts";
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

export function FloorsPage() {
    const {floors, isLoading: isFloorsLoading, isError: isFloorsError} = useFloors();
    const {isError: isDeletingError, isPending: isDeletingPending, DeleteFloor} = useDeleteFloor();

    const [selectedFloorId, setSelectedFloorId] = useState<number | null>(null);
    const [openAddModal, setOpenAddModal] = useState(false);
    const [openDeleteModal, setOpenDeleteModal] = useState(false);
    const [floorList, setFloorList] = useState<Floor[]>(floors ?? []);

    useEffect(() => {
        if (floors) {
            setFloorList(floors);
        }
    }, [floors]);

    const handleDeleteFloor = () => {
        if (selectedFloorId) {
            DeleteFloor(selectedFloorId)
            setFloorList(prev => prev.filter(floor => floor.id !== selectedFloorId))
        }
        if (isDeletingError)
            console.error("Error deleting floor")
        if (isDeletingPending)
            console.log("Deleting floor...")

        setOpenDeleteModal(false)
        setSelectedFloorId(null)
    }

    if (isFloorsLoading) return (
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
            <CircularProgress />
        </Box>
    )

    if (isFloorsError || !floors) return (
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
            <Alert severity="error">Error loading floors</Alert>
        </Box>
    )

    const selectedFloor = floorList.find(floor => floor.id === selectedFloorId);

    return (
        <Container maxWidth="xl" sx={{ py: 4 }}>
            <Box sx={{ mb: 4 }}>
                <Typography variant="h4" component="h1" gutterBottom fontWeight="bold" textAlign="center">
                    Floor Management
                </Typography>

                <Stack
                    direction={{ xs: "column", md: "row" }}
                    spacing={2}
                    alignItems="center"
                    justifyContent="space-between"
                    sx={{
                        p: 2,
                        bgcolor: "background.paper",
                        borderRadius: 2,
                        boxShadow: 1
                    }}
                >
                    <FormControl sx={{ minWidth: 250 }}>
                        <InputLabel id="floor-select-label">Choose a floor</InputLabel>
                        <Select
                            labelId="floor-select-label"
                            id="FloorSelectElement"
                            value={selectedFloorId ?? ""}
                            label="Choose a floor"
                            onChange={(e) => setSelectedFloorId(Number(e.target.value))}
                        >
                            <MenuItem value="">
                                <em>None</em>
                            </MenuItem>
                            {floorList.map((floor) => (
                                <MenuItem key={floor.id} value={floor.id}>
                                    {floor.name}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>

                    <Stack
                        direction={{ xs: "column", sm: "row" }}
                        spacing={1}
                    >
                        {selectedFloor ? (
                            <Button
                                component={Link}
                                to={`/admin/floor/${selectedFloor.id}`}
                                variant="outlined"
                                color="primary"
                                startIcon={<EditIcon />}
                            >
                                Edit Floor
                            </Button>
                        ) : (
                            <Button
                                variant="outlined"
                                color="primary"
                                startIcon={<EditIcon />}
                                disabled
                            >
                                Edit Floor
                            </Button>
                        )}

                        <Button
                            variant="contained"
                            color="primary"
                            startIcon={<AddIcon />}
                            onClick={() => setOpenAddModal(true)}
                        >
                            Add New Floor
                        </Button>

                        <Button
                            variant="outlined"
                            color="error"
                            startIcon={<DeleteIcon />}
                            onClick={() => setOpenDeleteModal(true)}
                            disabled={!selectedFloor}
                        >
                            Delete Floor
                        </Button>
                    </Stack>
                </Stack>
            </Box>

            <Box
                sx={{
                    width: "100%",
                    p: 3,
                    bgcolor: "background.paper",
                    borderRadius: 2,
                    boxShadow: 1,
                    overflow: "auto"
                }}
            >
                {selectedFloor ? (
                    <FloorPlan floor={selectedFloor} />
                ) : (
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            minHeight: "400px"
                        }}
                    >
                        <Alert severity="info" sx={{ maxWidth: 400 }}>
                            Please select a floor from the dropdown above to view its plan
                        </Alert>
                    </Box>
                )}
            </Box>

            <AddSpaceForm
                open={openAddModal}
                onClose={() => setOpenAddModal(false)}
                typeSpace={TypeSpace.floor}
                onChange={(newFloor) => {
                    setOpenAddModal(false);
                    setFloorList(prev => [...prev, newFloor]);
                }}
            />

            <Dialog
                open={openDeleteModal}
                keepMounted
                onClose={() => setOpenDeleteModal(false)}
                aria-describedby="alert-dialog-description"
            >
                <DialogTitle>
                    Are you sure you want to delete this floor?
                </DialogTitle>
                <DialogActions>
                    <Button onClick={() => setOpenDeleteModal(false)} color="inherit">
                        Cancel
                    </Button>
                    <Button
                        onClick={handleDeleteFloor}
                        color="error"
                        variant="contained"
                        disabled={isDeletingPending}
                    >
                        {isDeletingPending ? "Deleting..." : "Delete"}
                    </Button>
                </DialogActions>
            </Dialog>
        </Container>
    )
}