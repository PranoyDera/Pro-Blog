import React from 'react';
import { Box,FormControl,InputBase,Button,TextareaAutosize, styled } from '@mui/material';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import { categories } from '../../constants/data';
import { useState,useEffect,useContext} from 'react';
import { useLocation,useNavigate,useParams } from 'react-router-dom';
import { DataContext } from '../../context/DataProvider';
import { API } from '../../service/api.jsx'


const initialPost={
   title:'',
   description:'',
   picture:'',
   username:'',
   categories:'',
   createdDate: new Date(),
}

const InputTextField=styled(InputBase)`
   flex:1;
   margin:0 30px;
   font-size: 25px;`


const TextArea=styled(TextareaAutosize)`
   width:100%;
   margin-top:30px;
   border:none;
   font-size:18px;
   &:focus-visible{
   outline:none;
   }
`


function UpdatePost() {

 const [post,setPost]=useState(initialPost);
 const [file,setFile]=useState('');
 const location=useLocation();
 const { account }=useContext(DataContext);
 const navigate=useNavigate();
 const url=post.picture ? post.picture:'/CreatePostBG3.png';
 const { id }= useParams();

 useEffect(() => {
    const fetchData=async()=>{
      let response=await API.getPostById(id);
      if(response.isSuccess){
        setPost(response.data);
      }
    }
    fetchData();
 },[])

 useEffect(() => {
  const getImage = async () => { 
      if(file) {
          const data = new FormData();
          data.append("name", file.name);
          data.append("file", file);
          
          const response = await API.uploadFile(data);
          setPost(prevPost=>({
            ...prevPost,
            picture:response.data
          }))
      }
  }
  getImage();
  post.categories = location.search?.split('=')[1] || 'All';
  post.username = account.username;
}, [file])

const handleChange=(e)=>{
  setPost({...post,[e.target.name]: e.target.value })
}

const updateBlogPost=async()=>{
   await API.updatePost(post);
   navigate(`/details/${id}`);

}

  return (
    <div style={{display:"flex",flexDirection:"column",margin:"50px 0px"}}>
      <Box sx={{width:"100%"}}>
        <Box sx={{width:"100%", marginTop:"15px",display:"flex", justifyContent:"center",alignItems:"center",overflow:'hidden'}}>
          <img src={url} alt="CreatePostBanner" 
          style={{width:"100%",height:"50vh",objectFit:"cover",objectPosition:"center"}}/>
        </Box>
      </Box>
      
      <Box sx={{margin:"10px 30px"}}>
        <FormControl sx={{display:"flex", flexDirection:"row", marginTop:"20px"}}>
          <label htmlFor='fileInput'>
            <AddCircleIcon sx={{fontSize:"40px",cursor:"pointer"}}/>
          </label>
          <input type="file" id='fileInput'
          style={{display:'none'}} 
          onChange={(e)=>{setFile(e.target.files[0])
            console.log("selected file:",e.target.files[0]);}
          } />
          <InputTextField placeholder='Title'  
          onChange={(e)=>handleChange(e)}
          value={post.title}
          name='title'
          />
            <Button variant='contained'sx={{width:"100px", height:"40px", fontSize:'medium-small'}}
            onClick={()=>updateBlogPost()}>
              Update
            </Button> 
       </FormControl>
      <TextArea
      minRows={5}
      placeholder='Whats on your Mind?'
      onChange={(e)=>handleChange(e)} 
      name='description'
      value={post.description}
      />
      </Box>
      </div>
  )
}

export default UpdatePost
