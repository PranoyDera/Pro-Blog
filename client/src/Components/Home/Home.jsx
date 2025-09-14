import React from 'react'
import Banner from '../Banner/Banner.jsx'
import Categories from './Categories.jsx'
import { Box,Grid2} from '@mui/material'
import Posts from './Post/Posts.jsx'

function Home() {
  return (
    <Box>
        <Banner/>
        <Grid2 container>
          <Grid2 item lg={2} sm={2} xs={12}>
            <Categories/>
          </Grid2>
          <Grid2 container item xs={12} sm={10} lg={10}>
            <Posts/>
          </Grid2>
        </Grid2>
    </Box>
  )
}

export default Home
