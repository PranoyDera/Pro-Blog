import UpdatePost from "../Components/create/UpdatePost"

export const API_NOTIFICATION_MSGS={
   loading:{
    title:'loading...',
    messages:'Data is Being loaded,please wait'
   },
   Success:{
    tite:'Success',
    messages:'Data is loaded Successfully'
   },
   responseFailure:{
     tite:'Error',
    messages:'An error occured while fetching the data from the server,please try again.'
   },
   requestFailure:{
     tite:'Error',
    messages:'An error occured while parsing the data'
   },
   networkError:{
     tite:'Error',
    messages:'Unable to connect with server'
   }
}



//API SERVICE CALLS:
export const serviceURLS={
   userSignup:{URL:'/signup',method:'POST'},
   userLogin:{URL:'/login',method:'POST'},
   uploadFile:{URL:'/file/upload',method:'POST'},
   createPost:{URL:'create',method:'POST'},
   getAllPosts:{URL:'/posts',method:'GET',params:true},
   getPostById:{URL:'post',method:'GET',query:true},
   updatePost:{URL:'post',method:'PUT',query:true},
   deletePost:{URL:'delete',method:'DELETE',query:true},
   newComment:{URL:'/comments/new',method:'POST'}
}
