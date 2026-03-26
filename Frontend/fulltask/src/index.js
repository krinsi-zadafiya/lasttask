import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ReactDOM from 'react-dom/client';
import './index.css';
import './login.css';
import App from './App';
import Login from './login.js';
import 'primereact/resources/themes/lara-light-indigo/theme.css';
import 'primereact/resources/primereact.min.css';
import Nav from './Nav.js';
import Home from './home';
import ProtectedRoute from './ProtectedRoute.js';
import Logout from './logout.js';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(

  <React.StrictMode>
    <BrowserRouter>

      <Nav />
      <Routes>
        <Route path='/App' element={<App />}></Route>
        <Route path='/login' element={<Login />}></Route>
        <Route path='/logout' element={<Logout />}></Route>

        <Route element={<ProtectedRoute isAuthenticated={Login} />}>
          <Route path="/home" element={<Home />} />
        </Route>
        
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);