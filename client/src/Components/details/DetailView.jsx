import React from 'react'
import {Box,Typography,styled} from '@mui/material';
import { useParams,Link, useNavigate } from 'react-router-dom';
import { useEffect,useState,useContext } from 'react';
import {API} from '../../service/api.jsx';
import {Edit,Delete} from '@mui/icons-material';
import {DataContext} from '../../context/DataProvider.jsx'
import Comments from './Comments.jsx';

const Container=styled(Box)`
      margin: 63px 100px`


const Image=styled('img')({
  width:'100%',
  height:'50vh',
  objectFit:'cover'
})

const Heading=styled(Typography)`
   font-size: 38px;
   font-weight:600;
   text-align:center;
   margin:40px 0 10px 0;
   word-break:break-word; `


const EditIcon=styled(Edit)`
  float:left;
  margin-top:10px;
  border:1px solid #878787;
  padding:3px;
  border-radius:10px;`

const DeleteIcon=styled(Delete)`
  float:right;
  margin-top:10px;
  padding:3px;
  border:1px solid #878787;
  border-radius:10px;`

const Author=styled(Box)`
   color: #878787;
   display:flex;
   margin:5px;`

const Description=styled(Typography)`
   word-break:break-word;`



function DetailView() {

  const [post,setPost]=useState({});
  
  const {id}=useParams();
  const { account }=useContext(DataContext);

  const url=post.picture?post.picture:'/typewriter2.jpg'
  const navigate=useNavigate();

  useEffect(()=>{
    const fetchData=async()=>{
      let response=await API.getPostById(id);
      if (response.isSuccess){
        setPost(response.data);
      }
    }
    fetchData()
  },[])


const deletBlog = async() =>{
  let response = await API.deletePost(post._id);
  if(response.isSuccess){
    navigate('/');
  }
}

  return (
    <Container>
     <Image src={url} alt="blog"/>
     <Box>
      {
        account.username===post.username && <>
        <Link to={`/update/${post._id}`}><EditIcon color='primary'/></Link> 
         <DeleteIcon sx={{cursor:"pointer"}} onClick={deletBlog} color='error'/>
        </>
      }
     
     </Box>
     <Heading >{post.title}</Heading>
     <Author>
      <Typography>Author: <Box component="span" style={{fontWeight:'600'}}>{post.username}</Box></Typography>
      <Typography style={{marginLeft:"auto"}}>created At: {new Date(post.createdDate).toDateString()}</Typography>
     </Author>
     <Description>Description:{post.description}</Description>
     <Comments post={post}/>
    </Container>
  )
}

export default DetailView
