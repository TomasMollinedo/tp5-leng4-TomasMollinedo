import './App.css'
import Encabezado from './Componentes/Encabezado'
import {BrowserRouter, Routes, Route } from 'react-router-dom'
import Uploader from './Paginas/Uploader'
import Contacto from './Paginas/Contacto'
import Servicios from './Paginas/Servicios'
import API from './Paginas/API'

function Home() { return null; }

function App() {

  return (
    <>
      <BrowserRouter basename='/tp5-leng4-TomasMollinedo'>
        <Encabezado/>
      <Routes>
				<Route path="/" element={<Home/>}/>
				<Route path="/Uploader" element={<Uploader/>}/>
        <Route path="/Contacto" element={<Contacto/>}/>
        <Route path="/Servicios" element={<Servicios/>}/>
        <Route path="/API" element={<API/>}/>
			</Routes>
      </BrowserRouter>
		</>
  )
}

export default App;
