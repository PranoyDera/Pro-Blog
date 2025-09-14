import { Box,TextField,Button, Typography} from '@mui/material';
import { useState,useContext } from 'react';
import { API } from '../../service/api.jsx';
import { DataContext } from '../../context/dataProvider.jsx';
import { useNavigate } from 'react-router-dom';




const signupInitialValues={
   email : '',
   username: '',
   password: '',
}

const loginInitialValues={
   username:'',
   password:'',
}

const Login = ({ isUserAunthicated })=>{
   const [account,toggleAccount]=useState('login');
   const [signup,setSignup]=useState(signupInitialValues);
   const [login,setLogin]=useState(loginInitialValues);
   const [error,setError]=useState('');
   const {setAccount}=useContext(DataContext);
   const navigate=useNavigate();
   

   const toggleSignup=()=>{
      account==='login'?toggleAccount('signup'):toggleAccount('login');
   }
   const onInputChange= (e) =>{
      setSignup({...signup,[e.target.name]:e.target.value})
   }


  const onValueChange=(e)=>{
   setLogin({...login,[e.target.name]:e.target.value})
  }
  
  const loginUser = async () => {
   try {
      let response = await API.userLogin(login);

      if (response?.isSuccess) {
         setError('');
         
         sessionStorage.setItem('accessToken', `Bearer ${response.data.accessToken}`);
         sessionStorage.setItem('refreshToken', `Bearer ${response.data.refreshToken}`);

         setAccount({ username: response.data.username, email: response.data.email });

         setTimeout(() => {
            isUserAunthicated(true);
            navigate('/');
         }, 0); 
         
      } else {
         setError('Something went wrong! Please try again later.');
      }
   } catch (error) {
      setError('Failed to connect to the server. Please try again later.');
   }
};

   const userSignUp = async () => {
      if (!signup.email || !signup.username || !signup.password) {
          setError("All fields are required!");
          return;
      }
  
      try {
          let response = await API.userSignup(signup);
          console.log("✅ Signup API response:", response);
  
          if (response?.isSuccess) {
              setError('');
              setSignup(signupInitialValues);
              toggleAccount('login');
          } else {
              setError(response?.message || "Something went wrong! Please try again later.");
          }
      } catch (error) {
          setError("Failed to connect to the server. Please try again later.");
      }
  };
  
  
  
   return (
       <Box>
         {
         account === 'login'?
                 <Box 
                     sx={{
                     alignItems:'center', 
                     justifyContent:'center', 
                     display:'flex', 
                     flexDirection:'column', 
                     width:'400px',
                     height:'600px', 
                     margin:'auto', 
                     boxShadow:'5'
                     }}>
                     <img src='/Logo-ProBlog.png' alt='' width='300px' margin='auto'/>
                     <Box 
                     sx={{
                        alignItems:'center', 
                        justifyContent:'center', 
                        display:'flex', 
                        flexDirection:'column', 
                        margin:'10px', 
                        width:'600px' 
                        }}>
                     <TextField id="username-field" label="Username" variant="filled" sx={{paddingBottom:'10px'}} name="username" value={login.username} onChange={(e)=>onValueChange(e)} />
                     <TextField id="password-field" label="Password" variant="filled" sx={{paddingBottom:'10px'}} name="password" value={login.password} onChange={(e)=>onValueChange(e)}/>

                     {error&&<Typography style={{fontSize:"10px",lineHeight:"0",color:"red",fontWeight:'600',marginTop:'10px'}}>{error}</Typography>}

                     <Button variant="contained" style={{marginTop:'15px', width:"218px", backgroundColor:"#43766c"}} onClick={()=>loginUser()}>
                        Login
                     </Button>
                     <Typography style={{marginTop:'3px', marginBottom:'3px'}}>OR</Typography>
                     <Button 
                     variant="outlined" 
                     sx={{
                        marginBottom:"25px",
                        width:"218px",
                        color:"#43766c",
                        borderColor:'#43766c'
                        }}
                        onClick={()=>toggleSignup()}>
                           Create an account
                        </Button>
                     </Box> 
                  </Box>
                     
           :
            <Box     //sign up code box
               sx={{
               alignItems:'center', 
               justifyContent:'center', 
               display:'flex', 
               flexDirection:'column', 
               width:'400px',
               height:'650px', 
               margin:'auto', 
               boxShadow:'5'
               }}>
               <img src='/Logo-ProBlog.png' alt='' width='250px' margin='auto'/>
               <Box 
               sx={{
               alignItems:'center', 
               justifyContent:'center', 
               display:'flex', 
               flexDirection:'column', 
               margin:'10px', 
               width:'600px' 
               }}>
               <TextField id="email-field" label="Email Id" variant="filled" sx={{paddingBottom:'10px'}} onChange={(e)=>onInputChange(e)} name='email'/>
               <TextField id="username-field" label="Username" variant="filled" sx={{paddingBottom:'10px'}} onChange={(e)=>onInputChange(e)} name='username'/>
               <TextField id="password-field" label="Password" variant="filled" sx={{paddingBottom:'10px'}} onChange={(e)=>onInputChange(e)} name='password'/>
              
              {error&&<Typography style={{fontSize:"10px",lineHeight:"0",color:"red",fontWeight:'600',marginTop:'10px'}}>{error}</Typography>}
              
               <Button variant="outlined" 
               style={{marginTop:'15px', width:"218px", color:"#43766c",borderColor:'#43766c'}} 
               onClick={userSignUp}>
                  Signup
               </Button>
               <Typography style={{marginTop:'3px', marginBottom:'3px'}}>OR</Typography>
               <Button 
               variant="contained" 
               sx={{
               marginBottom:"25px",
               width:"218px",
               backgroundColor:"#43766c",
               }}
               onClick={()=>toggleSignup()}>
               Already Have an account
               </Button>
               </Box> 
               </Box> 
          }
       </Box>
   )
}

export default Login;