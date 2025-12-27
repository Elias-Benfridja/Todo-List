import { Button, Box, Typography, Dialog, DialogContent, IconButton } from "@mui/material";
import { useContext, useState } from "react";
import { ItemsContext } from "../Context/ItemsContext";
import ChangeCircleIcon from '@mui/icons-material/ChangeCircle';

function ModifyButton({ id, oldTitle = "", oldText = "" }) {
  const { modifyItem } = useContext(ItemsContext);
  const [title, setTitle] = useState(oldTitle);
  const [text, setText] = useState(oldText);
  const [display, setDisplay] = useState(false);

  const inputStyle = {
    width: "70%",
    margin: "10px"
  };
  const textStyle = {
    textAlign: "center",
    margin: "10px"
  };

  const Submit = async (e) => {
    e.preventDefault();
    setDisplay(false);

    const updatedFields = {};
    if (title !== oldTitle) updatedFields.title = title;
    if (text !== oldText) updatedFields.description = text;

    if (Object.keys(updatedFields).length > 0) {
      await modifyItem(id, updatedFields);
    }
  };

  return (
    <>
      <IconButton onClick={() => setDisplay(true)} sx={{ color: "#000000" }}>
        <ChangeCircleIcon />
      </IconButton>

      {display && (
        <Dialog open={display} onClose={() => setDisplay(false)} fullWidth maxWidth="sm">
          <DialogContent>
            <Box
              component="form"
              onSubmit={Submit}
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
              <Typography sx={textStyle}>Enter new title</Typography>
              <Box
                component="input"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                sx={inputStyle}
              />
              <Typography sx={textStyle}>Enter new description</Typography>
              <Box
                component="input"
                value={text}
                onChange={(e) => setText(e.target.value)}
                sx={inputStyle}
              />
              <Button type="submit" sx={{ color: "#000000" }}>Submit task</Button>
            </Box>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}

export default ModifyButton;
