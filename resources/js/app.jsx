import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './components/App';
import './bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';   // ✅ Bootstrap CSS
import '../../public/css/style.css';
import '../../public/css/bootstrap.min.css';


ReactDOM.createRoot(document.getElementById('app')).render(
    <BrowserRouter>
        <App />
    </BrowserRouter>
);
