import HomePage from './Pages/HomePage'
import RegistrationPage from './Pages/RegistrationPage'
import LoginPage from './Pages/LoginPage'
import ItemsProvider from './Context/ItemsContext'
import { createTheme, ThemeProvider, CssBaseline } from '@mui/material'
import {Routes, Route} from 'react-router-dom'
import "@fontsource/inter/300.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";

function App() {
  const theme = createTheme({
    typography: {
      fontFamily: "Inter, sans-serif"  
    }
  })

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <ItemsProvider>
        <Routes>
          <Route path='/homepage' element={<HomePage />} />
          <Route path='/register' element={<RegistrationPage />} />
          <Route path='/login' element={<LoginPage />} />
        </Routes>
      </ItemsProvider>
    </ThemeProvider>
  )
}

export default App
