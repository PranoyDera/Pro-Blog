import React from 'react';
import { useState,useEffect } from 'react';
import { API } from '../../../service/api.jsx'
import { Box,Grid } from '@mui/material';
import SinglePost from './singlePost.jsx';
import { useSearchParams,Link } from 'react-router-dom';




export default function Posts() {

const [posts,setPosts]=useState([]);
const [searchParams]=useSearchParams();
const category=searchParams.get('category');

useEffect(()=>{
    const fetchData = async()=>{
    let response=await API.getAllPosts({category:category||''});
    if(response.isSuccess){
        setPosts(response.data);
    }
    }
    fetchData();
},[category])
return (
    <Box sx={{ width: '100%', padding: '20px' }}>
      {posts && posts.length > 0 ? (
        <Grid sx={{justifyContent:'space-between',display:'flex',flexDirection:'row'}}>
          {posts.map((post) => (
            <Grid item key={post.id} lg={3} sm={4} xs={12}> 
              <Link to={`/details/${post._id}`} style={{textDecoration:'none',color:'inherit'}}>
              <SinglePost post={post} />
              </Link>
            </Grid>
          ))}
        </Grid>
      ) : (
        <Box sx={{ color: '#878787', margin: '30px 50px', fontSize: 18 }}>
          No data available to display
        </Box>
      )}
    </Box>
  );
}