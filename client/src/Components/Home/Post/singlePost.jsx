import React from 'react'
import { Box,Typography,styled } from '@mui/material';
import { addElipsis } from '../../../utils/common-utils';


const Container=styled(Box)`
   border: 2px solid #d3cede;
   width: 300px; 
   flex-grow: 1;
   border-radius:10px;
   margin:10px;
   height:315px;
   display:flex;
   align-items:center;
   justify-content:space-between;
   flex-direction:column;
   & > p {
   padding:0 10px 5px 5px;
   }
   `;

const Image=styled('img')({
    width:'100%',
    borderRadius:'8px',
    objectFit:'cover',
    height:'150px'
})

const Text=styled(Typography)`
   color:#878787;
   font-size: 12px;
`;
const Heading=styled(Typography)`
   font-size:18px;
   font-weight:600;    
`;
const Details=styled(Typography)`
   font-size:14px;
   word-break:break-word;
   `;


function SinglePost({post}) {

  const url=post.picture?post.picture:'/CreatePostBG.png';

  return (
    <Container>
      <Image src={url} alt='blog'/>
      <Text>{post.categories}</Text>
      <Heading>{post.title}</Heading>
      <Text>{addElipsis(post.username,20)}</Text>
      <Details>{addElipsis(post.description,100)}</Details>
    </Container>
  )
}

export default SinglePost
