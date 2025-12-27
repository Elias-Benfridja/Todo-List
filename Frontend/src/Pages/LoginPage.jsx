import { Box, Typography } from '@mui/material';
import {useState} from 'react';
import { useNavigate } from 'react-router-dom';
import { useItems } from '../Context/ItemsContext';


function LoginPage() {
const [username, setUsername] = useState('');
const [password, setPassword] = useState('');
const { setToken } = useItems();
const navigate = useNavigate();
    const login = async () => {
    const res = await fetch('http://127.0.0.1:8000/api/token/',{
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'},
        body: JSON.stringify({username, password}),
    });
    const data = await res.json();
    
    if (res.ok) {
      localStorage.setItem("access", data.access);
      localStorage.setItem("refresh", data.refresh);
      setToken(data.access); 
      navigate("/homepage"); 
    }else{
        console.log("failed to login")
    }
}


    return (
    <>
    <Box sx={{ height: '100vh', width: '100vw', backgroundColor: '#1D1D1D', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center',justifyContent:"center" , backgroundColor: '#313030', padding: '70px', borderRadius: '10px', width: 'fit-content', height: 'fit-content' }}>
        <Typography variant="h4" sx={{ color: 'white', marginBottom: '20px' }}>Login</Typography>
        <input type="text" onChange={(e)=>setUsername(e.target.value)} placeholder="Username" style={{ marginBottom: '10px',marginTop:"20px", padding: '10px', borderRadius: '5px', border: 'none', backgroundColor:"#232323" }} />
        <input type="password" onChange={(e)=>setPassword(e.target.value)} placeholder="Password" style={{ marginBottom: '20px', padding: '10px', borderRadius: '5px', border: 'none', backgroundColor:"#232323" }} />
        <button onClick={login} style={{ padding: '10px 20px', borderRadius: '5px', border: 'none', backgroundColor: '#232323', color: 'white', cursor: 'pointer' }}>Login</button>
    </Box>
    </Box>
    </>
    )
}

export default LoginPage;