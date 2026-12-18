import { useState, useEffect } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";

function Cabecera({ nombre }) {
  return (
    <header>
      <h1>{nombre}</h1>
    </header>
  );
}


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
  let contador = 0;

  return (
    <div>
      <h2>Pedido</h2>
      <ul>
        {pedido.map((linea) => {
          contador += linea.precio;
          return (
            <li key={linea.id}>
              {linea.nombre} : {linea.precio} €{" "}
              <button onClick={() => quitarLinea(linea.id)}>Quitar</button>

            </li>

          )
        }
        )}
      </ul>

      {pedido.length > 0 && (
        <div>
          <p>Total pedido: {Number(contador).toLocaleString()} €</p>
          <button>Mostrar</button>
        </div>
      )}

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

  // Para cargar la carta
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function cargar() {
      setCargando(true);
      try {
        const res = await fetch("/carta.json");

        if (!res.ok) {
          setError(true);
        } else {
          setProductos(await res.json());
        }
      } catch {
        setError(true);
      }

      setCargando(false);
    }

    cargar();
  }, []);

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

  if (cargando) return <p>Cargando...</p>;
  if (error) {
    return <p>No se ha podido cargar la carta</p>;
  }

  return (
    <>
      <Cabecera nombre="Balmaseda" />

      <Oferta />
      <main>

        <section>
          <h2>La carta</h2>
          <div>
            {productos.map((p) => (
              <Producto key={p.id}
                nombre={p.nombre}
                precio={p.precio}
                descripcion={p.descripcion}
                anadirAlPedido={() => anadirAlPedido(p)}
              />
            ))}

          </div>
        </section>
        <aside>
          <CampoControlado setCliente={setCliente} />
          
            {cliente && <p>Usted {cliente},  a realizado el pedido: </p>}
          
          <hr />

          <Pedido pedido={pedido} quitarLinea={quitarLinea} />
        </aside>
      </main>
    </>
  );
}

export default App;
