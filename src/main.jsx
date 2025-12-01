import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import '../node_modules/bootstrap/dist/css/bootstrap.css';


import '../node_modules/bootstrap-icons/font/bootstrap-icons.css';
import '../node_modules/bootstrap/dist/js/bootstrap.bundle.js';
import { DataGrid } from './components/data-grid.jsx'
import { Navbar } from './components/navbar.jsx';
import { FormNew } from './components/form-new.jsx';
import { ControlledDemo } from './components/controlled-demo.jsx';



createRoot(document.getElementById('root')).render(
<StrictMode>
<ControlledDemo/>
</StrictMode>,
)
