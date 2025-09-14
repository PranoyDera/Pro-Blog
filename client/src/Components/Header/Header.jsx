import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import NewspaperIcon from '@mui/icons-material/Newspaper';
import { useNavigate } from 'react-router-dom';


export default function Header() {
  const Navigate=useNavigate();
const handleHomeClick=()=>{
   Navigate('/');
}
const handleAboutClick=()=>{
  Navigate('/about');
}

const handleContactsClick=()=>{
  Navigate('/contacts')
}
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="fixed" sx={{backgroundImage:"url('/NavbarBG3.png')",backgroundColor:"#4c4c4c", height:"9vh",width:"99%",marginRight:"8px", color:"white"}}>
        <Toolbar sx={{display:"flex", justifyContent:"space-between"}}>
          <Box sx={{display:"flex",alignItems:"center",gap:1}}>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            >
            <NewspaperIcon/>
          </IconButton>
          <Typography variant='h6' noWrap sx={{mr: 2,
              display: { xs: 'none', md: 'flex' },
              fontFamily: 'monospace',
              fontWeight: "bold",
              letterSpacing: '.2rem',
              color: 'inherit',
              marginRight:"20px",
              marginLeft:"0px"}}>
            PROBLOG
          </Typography>
          </Box>
          
          <Button color='inherit' onClick={handleHomeClick}>Home</Button>
          <Button color='inherit' onClick={handleAboutClick}>About</Button>
          <Button color='inherit' onClick={handleContactsClick}>Contacts</Button>
          <Button color="inherit">Logout</Button>
        </Toolbar>
      </AppBar>
    </Box>
  );
}
