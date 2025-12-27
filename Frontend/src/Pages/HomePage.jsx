import Task from "../Components/Task";
import AddButton from "../Components/AddButton";
import { Box } from "@mui/material";
import { ItemsContext } from "../Context/ItemsContext";
import { useContext, useState } from "react";

function HomePage() {
  const { items } = useContext(ItemsContext);
  const [input, setInput] = useState("");

  return (
    <>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          margin: "auto",
        }}
      >
        <Box
          component="input"
          onChange={(e) => setInput(e.target.value)}
          sx={{ width: "50vw" }}
        />
        <AddButton />
      </Box>

      <Box
        sx={{
          width: "100vw",
          height: "100vh",
          backgroundColor: "#3d3d3dff",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
        }}
      >
        {items
          .filter(item =>
            item.title.toLowerCase().includes(input.toLowerCase())
          )
          .map(item => (
            <Task
              key={item.id}
              id={item.id}
              title={item.title}
              text={item.description} 
            />
          ))}
      </Box>
    </>
  );
}

export default HomePage;
