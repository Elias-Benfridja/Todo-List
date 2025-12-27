import { Box, Typography } from '@mui/material';
import {useState} from 'react';
import { useNavigate } from 'react-router-dom';

function RegistrationPage() {
const [username, setUsername] = useState('');
const [password, setPassword] = useState('');
const navigate = useNavigate();

const register = async () => {
  try {
    const res = await fetch("http://127.0.0.1:8000/api/register/", {
     method: "POST",
     headers: { "Content-Type": "application/json" },
     body: JSON.stringify({ username, password }),
});

console.log("STATUS:", res.status);
console.log("OK:", res.ok);

    let data = null;
    try {
      data = await res.json();
    } catch {}

    if (!res.ok) {
      console.error("Registration failed:", data);
      return;
    }

    console.log("Registration success:", data);
    navigate("/login");

  } catch (err) {
    console.error("Network error:", err);
  }
};

    return (
    <>
    <Box sx={{ height: '100vh', width: '100vw', backgroundColor: '#1D1D1D', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center',justifyContent:"center" , backgroundColor: '#313030', padding: '70px', borderRadius: '10px', width: 'fit-content', height: 'fit-content' }}>
        <Typography variant="h4" sx={{ color: 'white', marginBottom: '20px' }}>Registration</Typography>
        <input type="text" onChange={(e)=>setUsername(e.target.value)} placeholder="Username" style={{ marginBottom: '10px',marginTop:"20px", padding: '10px', borderRadius: '5px', border: 'none', backgroundColor:"#232323" }} />
        <input type="password" onChange={(e)=>setPassword(e.target.value)} placeholder="Password" style={{ marginBottom: '20px', padding: '10px', borderRadius: '5px', border: 'none', backgroundColor:"#232323" }} />
        <button onClick={register} style={{ padding: '10px 20px', borderRadius: '5px', border: 'none', backgroundColor: '#232323', color: 'white', cursor: 'pointer' }}>Register</button>
    </Box>
    </Box>
    </>
    )
}

export default RegistrationPage;