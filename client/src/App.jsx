import { useState,useEffect } from 'react'
import './App.css'
//components
import Login from './Components/Accounts/Login.jsx'
import DataProvider from './context/dataProvider.jsx'
import Home from './Components/Home/Home.jsx'
import {BrowserRouter,Routes,Route, Outlet,Navigate} from 'react-router-dom';
import About from './Components/About/About.jsx'
import Contacts from './Components/Contacts/Contacts.jsx'
import CreatePost from './Components/create/CreatePost.jsx'
import Header from './Components/Header/Header.jsx'
import DetailView from './Components/details/DetailView.jsx';
import UpdatePost from './Components/create/UpdatePost.jsx'


const PrivateRoute=({isAunthicated,...props})=>{
  return isAunthicated ? 
  <>
    <Header/>
    <Outlet />
  </>:
    <Navigate replace to="/login"/>
}



function App() {

  const [isAunthicated,isUserAunthicated]=useState(false);



  return (
    <>
     <DataProvider>
        <BrowserRouter>
        <div>
                <Routes>
                      <Route path='/login'element={<Login isUserAunthicated={isUserAunthicated}/>}/> 
                        
                        <Route path='/' element={<PrivateRoute isAunthicated={isAunthicated}/>}>
                            <Route index element={<Home/>}/>
                            <Route path='/about' element={<About/>}/>
                            <Route path='/contacts' element={<Contacts/>}/>
                        </Route>
                        
                        <Route path='/create' element={<PrivateRoute isAunthicated={isAunthicated}/>}>
                        <Route path='/create' element={<CreatePost/>}/>
                        </Route>

                        <Route path='/details/:id' element={<PrivateRoute isAunthicated={isAunthicated}/>}>
                        <Route path='/details/:id' element={<DetailView/>}/>
                        </Route>

                        <Route path='/update/:id' element={<PrivateRoute isAunthicated={isAunthicated}/>}>
                        <Route path='/update/:id' element={<UpdatePost/>}/>
                        </Route>
                </Routes>
        </div>
        </BrowserRouter>
     </DataProvider>
    </>
  )
}

export default App
