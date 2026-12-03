import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import App from './App.jsx';
import LandingPage from './pages/LandingPage.jsx';
import './styles/tokens.css';
import './styles/theme.css';
import './styles/dark-contrast.css';

function SiteRouter(){const {pathname}=useLocation();return pathname==='/'?<LandingPage/>:<App/>}
createRoot(document.getElementById('root')).render(<BrowserRouter><SiteRouter /></BrowserRouter>);
