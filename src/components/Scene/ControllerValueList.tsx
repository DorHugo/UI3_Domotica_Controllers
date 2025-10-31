import {List, ListItem, ListItemText, Stack} from "@mui/material";
import RemoveIcon from '@mui/icons-material/Remove';
import type {Controller} from "../../model/Controller.ts";
import {ControllerTypeInput} from "../Controller/ControllerTypeInput.tsx";

interface ControllerValueProp {
    controller: Controller[];
    onDelete: (controller: Controller) => void;
    onChange: (controller: Controller) => void;
}

export function ControllerValueList({ controller, onDelete,onChange }: ControllerValueProp) {
    const updateController = (id: number, newValue: number) => {
        const updated = controller.find((c) => c.id === id);
        if (!updated) return;
        const newController = { ...updated, value: newValue };
        onChange(newController);
    }
    return (
        <List
            sx={{
                width: '100%',
                maxWidth: 360,
                bgcolor: 'background.paper',
                maxHeight: 300,
                overflowY: 'auto',
                borderRadius: 2,
                p: 1,
            }}
        >
            {controller.length === 0 ? (
                <ListItem>
                    <ListItemText primary="Geen controllers toegevoegd" />
                </ListItem>
            ) : (
                controller.map((ctrl) => (
                    <ListItem key={ctrl.id} sx={{ flexDirection: 'column', alignItems: 'flex-start', gap: 1 }}>
                        <Stack direction="row" justifyContent="space-between" alignItems="center" width="100%">
                            <ListItemText primary={ctrl.name} />
                            <RemoveIcon
                                onClick={() => onDelete(ctrl)}
                                sx={{ cursor: 'pointer' }}
                            />
                        </Stack>

                        <ControllerTypeInput
                            type={ctrl.type}
                            value={ctrl.value}
                            onChange={(value: number) => updateController(ctrl.id!, value)}
                        />
                    </ListItem>
                ))
            )}
        </List>
    );
}