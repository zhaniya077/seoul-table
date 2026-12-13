import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import {ShopProvider} from './context/ShopContext'
import './index.css'
import App from './App.jsx'
createRoot(document.getElementById('root')).render(<StrictMode><BrowserRouter><ShopProvider><Routes><Route path="*" element={<App/>}/></Routes></ShopProvider></BrowserRouter></StrictMode>)
