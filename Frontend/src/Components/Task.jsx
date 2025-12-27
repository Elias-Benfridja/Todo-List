import { Box, Button, Typography, Dialog, DialogContent, Checkbox, IconButton } from "@mui/material";
import { useState, useContext } from "react";
import { ItemsContext } from "../Context/ItemsContext";
import DisabledByDefaultIcon from '@mui/icons-material/DisabledByDefault';
import ModifyButton from "./ModifyButton";

function Task({ id, title = "placeholder", text = "", completed = false }) {
  const [display, setDisplay] = useState(false);
  const [checked, setChecked] = useState(completed);
  const { removeItem, modifyItem } = useContext(ItemsContext);


  const toggleComplete = async () => {
    const updated = { completed: !checked };
    setChecked(!checked);
    await modifyItem(id, updated);
  };

  return (
    <Box
      sx={{
        width: "50%",
        padding: "5px",
        backgroundColor: "#ffffff",
        color: "black",
        margin: "10px",
        borderRadius: "10px",
        display: "flex",
        alignItems: "center",
      }}
    >
      {/* Modify Button */}
      <ModifyButton oldTitle={title} id={id} oldText={text} />

      {/* Title button to open dialog */}
      <Box
        component="button"
        onClick={() => setDisplay(true)}
        sx={{
          color: "black",
          width: "100%",
          backgroundColor: "inherit",
          border: "none",
          textDecoration: checked ? "line-through" : "none",
          textAlign: "left",
          padding: "5px",
        }}
      >
        {title}
      </Box>

      {/* Delete button */}
      <IconButton
        onClick={() => removeItem(id)}
        sx={{ color: "#000000", marginLeft: "5px" }}
      >
        <DisabledByDefaultIcon />
      </IconButton>

      {/* Checkbox for completion */}
      <Checkbox size="small" checked={checked} onChange={toggleComplete} />

      {/* Dialog for task description */}
      <Dialog open={display} onClose={() => setDisplay(false)} fullWidth maxWidth="sm">
        <DialogContent>
          <Typography
            sx={{
              width: "100%",
              padding: "10px",
              wordBreak: "break-word",
              whiteSpace: "normal",
              overflowWrap: "break-word",
            }}
          >
            {text || "No description provided."}
          </Typography>
        </DialogContent>
      </Dialog>
    </Box>
  );
}

export default Task;
