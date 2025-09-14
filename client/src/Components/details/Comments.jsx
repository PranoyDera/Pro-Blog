import { AddComment } from '@mui/icons-material';
import { Box, Button, TextareaAutosize } from '@mui/material'
import React from 'react'
import { API } from '../../service/api';
import { useState } from 'react';
import { DataContext } from '../../context/DataProvider';
import { useContext } from 'react';


function Comments({ post }) {


const initialValue= {
  name:'',
  postId:'',
  comments:'',
  date:new Date()
}
const { account } = useContext(DataContext);
const [comment,setComment]=useState(initialValue);

const handleChange = (e) => {
  setComment({
    ...comment,
    name: account.username,
    postId: post._id,
    comments: e.target.value
  });
};


const addComment = async(e) =>{
  let response=await API.newComment(comment);
  if(response.isSuccess){
    setComment(initialValue);
  }
}

  return (
    <Box sx={{marginTop:'2em'}}>
      <Box sx={{display:"flex",width:'100%',alignItems:'center',justifyContent:"space-between"}}>
        <Box sx={{display:"flex",gap:1,width:'100%'}}>
         <img src='/DummyUser.png' style={{height:"50px",width:"50px",borderRadius:"34px",}}/>
         <TextareaAutosize minRows={4} placeholder='share your thoughts...' style={{borderRadius:'8px',width:'90%'}}
         onChange={(e)=>handleChange(e)}/>
         </Box>
         <Box sx={{ alignSelf: 'flex-end' }}>
          <Button variant='contained' size='small'  style={{backgroundColor:"black",color:'white',height:40}}
          onClick={(e) => addComment(e)}

          >
            Post</Button>
        </Box>
      </Box>
      <Box>
        
      </Box>
    </Box>
  )
}

export default Comments
