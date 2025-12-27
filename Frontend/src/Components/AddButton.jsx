import { Button, Box, Typography, Dialog, DialogContent, IconButton } from "@mui/material";
import { useContext, useState } from "react";
import { ItemsContext } from "../Context/ItemsContext";
import AddBoxIcon from '@mui/icons-material/AddBox';

function AddButton() {
    const { addItem } = useContext(ItemsContext);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [display, setDisplay] = useState(false);

    const inputStyle = {
        width: "70%",
        margin: "10px"
    };

    const textStyle = {
        textAlign: "center",
        margin: "10px"
    };

    function handleSubmit(e) {
        e.preventDefault();
        addItem({ title, description });
        setTitle("");
        setDescription("");
        setDisplay(false);
    }

    return (
        <>
            <IconButton onClick={() => setDisplay(true)} sx={{ color: "#000000" }}>
                <AddBoxIcon />
            </IconButton>
            {display && (
                <Dialog open={display} onClose={() => setDisplay(false)} fullWidth maxWidth="sm">
                    <DialogContent>
                        <Box
                            component="form"
                            onSubmit={handleSubmit}
                            sx={{
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: "center",
                                alignItems: "center",
                                width: "100%",
                                height: "fit-content",
                                padding: "10px",
                                color: "#000000",
                                borderRadius: "20px"
                            }}
                        >
                            <Typography sx={textStyle}>Enter Task title</Typography>
                            <Box component="input" value={title} onChange={(e) => setTitle(e.target.value)} sx={inputStyle} />
                            <Typography sx={textStyle}>Enter Task description</Typography>
                            <Box component="input" value={description} onChange={(e) => setDescription(e.target.value)} sx={inputStyle} />
                            <Button type="submit" sx={{ color: "#000000" }}>Submit task</Button>
                        </Box>
                    </DialogContent>
                </Dialog>
            )}
        </>
    );
}

export default AddButton;
