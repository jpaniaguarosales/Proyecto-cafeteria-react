import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";

function Cabecera({ nombre }) {
  return (
    <header>
      <h1>{nombre}</h1>;
    </header>
  );
}

const productos = [
  { id: 1, nombre: "Café solo", precio: 1.2, descripcion: "Un café solo." },
  { id: 2, nombre: "Cortado", precio: 1.4, descripcion: "Un cortado." },
  { id: 3, nombre: "Té", precio: 1.5, descripcion: "Un té." },
  { id: 4, nombre: "Tostada", precio: 2, descripcion: "El avocado-toast de toda la vida." },
  { id: 5, nombre: "Zumo de naranja", precio: 2.2, descripcion: "Vitaminas a precio desorbitado." },
];

function Oferta() {
  const [visible, setVisible] = useState(false);

  return (
    <div>
      <button onClick={() => setVisible(!visible)}>
        {visible ? "Ocultar oferta" : "Mostrar oferta"}
      </button>

      {visible && <p>Oferta: el segundo café a mitad de precio</p>}

    </div>
  );
}

function Producto({ nombre, precio, descripcion, anadirAlPedido }) {
  return (
    <div>
      <h3>{nombre}</h3>
      <p>{descripcion}</p>
      <p>Precio: {precio}</p>
      <button onClick={anadirAlPedido}>Pedir</button>
    </div>
  );
}

function Pedido({ pedido, quitarLinea }) {
  return (
    <div>
      <h2>Pedido</h2>
      <ul>
        {pedido.map((linea) => (
          <li key={linea.id}>
            {linea.nombre} : {linea.precio} €{" "}
            <button onClick={() => quitarLinea(linea.id)}>Quitar</button>

          </li>
        ))}
      </ul>
    </div>
  );
}

function CampoControlado({ setCliente }) {
  const [nombre, setNombre] = useState("");
  const [nota, setNota] = useState("");
  return (
    <div>
      <h2>Formulario</h2>
      <form onSubmit={(e) => {
        e.preventDefault();
        const nomLimpio = nombre.trim();
        if (nomLimpio !== "") {
          setCliente(nomLimpio);

        }
      }
      }>
        <input placeholder="Nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} /><br />
        <section>
          <textarea placeholder="Nota" value={nota} onChange={(e) => setNota(e.target.value)} /><br />
          <p>Caracteres: {nota.length}</p>
        </section>
        <button type="submit">Enviar</button>
      </form>
    </div >
  )
}


function App() {
  // Estado del pedidoi (vive aquí porque App es padre de Producto y Pedido)
  const [pedido, setPedido] = useState([]);
  const [cliente, setCliente] = useState("");

  function anadirAlPedido(producto) {
    const nuevaLinea = {
      id: Date.now(),
      nombre: producto.nombre,
      precio: producto.precio,
    };

    setPedido([...pedido, nuevaLinea]);
  }

  function quitarLinea(id) {
    const listaNueva = pedido.filter((linea) => linea.id !== id);

    setPedido(listaNueva);
  }

  return (
    <>
      <Cabecera nombre="Balmaseda" />

      <Oferta />
      <hr />

      <div>
        <h2>La carta</h2>
        {productos.map((p) => (
          <Producto key={p.id}
            nombre={p.nombre}
            precio={p.precio}
            descripcion={p.descripcion}
            anadirAlPedido={() => anadirAlPedido(p)}
          />
        ))}

      </div>
      <hr />
      <CampoControlado setCliente={setCliente} />
      <div>
        {cliente && <p>Usted {cliente},  a realizado el pedido: </p>}
      </div>
      <hr />

      <Pedido pedido={pedido} quitarLinea={quitarLinea} />

    </>
  );
}

export default App;
