import React from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from '../pages/homepage';
import Login from '../pages/login';
import Register from '../pages/register';
import Chooseregister from '../pages/chooseregister';
import Navbar from '../components/navbar';
import Pendingleave from '../pages/pendingleave';
import Leaves from '../pages/leave';
import AdminLogin from '../pages/adminlogin';
import AdminRegister from '../pages/adminregister';
import Landing from '../pages/landingpage';

const AppRoutes = () => {
    return(
        <Router>
            <Routes>
                <Route path='/register' element={<Chooseregister />} />
                <Route path='/home' element={<><Home /></>} />
                <Route path='/' element={<><Landing /></>} />
                <Route path='/user/register' element={<Register />} />
                <Route path='/user/login' element={<Login />} />
                <Route path='/admin/register' element={<AdminRegister />} />
                <Route path='/admin/login' element={<AdminLogin />} />
                <Route path='/user/createleave' element={<Pendingleave />} />
                <Route path='/admin/leaves' element={<Leaves />} />
            </Routes>
        </Router>
    )
}

export default AppRoutes;