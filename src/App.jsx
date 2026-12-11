import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function Cabecera() {
  return <h1>Balmaseda</h1>;
}

function Producto({nombre, precio, descripcion}) {
  return (
    <div>
      <ul>
        <li>Nombre: {nombre}</li>
        <li>Precio: {precio}</li>
        <li>Descripcion: {descripcion}</li>
      </ul>
    </div>
  )
}

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Cabecera />
    <hr />

    <Producto nombre="Café solo" precio={1.2} descripcion="Un café solo" />
    <Producto nombre="Cortado" precio={1.4} descripcion="Un cortado" />
    <Producto nombre="Té" precio={1.5} descripcion="Un té" />
    <Producto nombre="Tostada" precio={2.0} descripcion="El avocado-toast de toda la vida" />
    <Producto nombre="Zumo de naranja" precio={2.2} descripcion="Vitaminas a precio desorbitado" />
    </>
  )
}

export default App
