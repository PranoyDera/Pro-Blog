import React from 'react'
import { Typography,Box,styled } from '@mui/material'

function Banner() {
  return (
    <Box sx={{
      backgroundImage:"url('/Background1.png')",
        backgroundSize:"cover",
        backgroundRepeat:"no-repeat",
        backgroundPosition:"center",
        height:"35vh",
        width:"100%",
        color:"white",
        marginTop:"64px",
        padding:0,
        justifyContent:"center",
        alignItems:"center",
        display:'flex',
        flexDirection:'column'
    }}>
      <Box component="img" 
      src="/logo.png.png"
      sx={{position: "absolute",
          top: "22vh",
          left: "50%",
          transform: "translate(-50%, -50%)", // Centers the image
          width: 300, // Adjust size as needed
          height: 300,}}/>
      <Typography variant='h3' sx={{justifyContent:"center",alignItems:"center", lineHeight:"1",marginTop:"100px"}}>
        PRO-BLOG
      </Typography>
      <Typography variant='h5'>
        Inspire Ideas
      </Typography>
    </Box>
  )
}

export default Banner
