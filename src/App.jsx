
import { useState, useEffect } from "react"; // importar useState
import TarjetaTecnico from "./TarjetaTecnico";  //traemos el componente 
import { useTecnicosStore } from './store';

/**
const tecnicos = [
  { nombre: 'pedro', servicio: 'plomeria', precio: 150000, calificacion: 4.8, disponible: true },
  { nombre: 'ana', servicio: 'electricidad', precio: 200000, calificacion: 4.9, disponible: false },
  { nombre: 'luis', servicio: 'cerrajeria', precio: 80000, calificacion: 4.5, disponible: true },
  { nombre: 'maria', servicio: 'plomeria', precio: 120000, calificacion: 4.7, disponible: true },
];
*/


function App() {

  const [busqueda, setBusqueda] = useState('');
  //const [tecnicos, setTecnicos] = useState([]);
  //const [cargando, setCargando] = useState(true);
  //const [error, setError] = useState(null);
  const { tecnicos, cargando, error, setTecnicos, setCargando, setError } = useTecnicosStore();

 // useEffect(()=>{
    async function cargarTecnicos() { 
      try{
        //const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const response = await fetch('http://localhost:3000/tecnicos');
        const data = await response.json();
        setTecnicos(data);
      } catch(err){
          setError('No se pudieron cargar los técnicos');
      } finally{
          setCargando(false);
      }    
    }
   // cargarTecnicos();
  //},[])

  
  useEffect(()=>{
    cargarTecnicos();
  }, []);
  

  const filtrados = tecnicos.filter(t=>t.nombre.toLowerCase().includes(busqueda.toLocaleLowerCase()))

  

  return (
    <div>
      <h1>ServiApp 🔧</h1>

        {cargando && <p>⏳ Cargando técnicos...</p>}
        {error && <p>❌ {error}</p>}

      <p>Técnicos a domicilio en Bucaramanga: {filtrados.length}</p>

      <input type="text" placeholder="Buscar servicio..." value={busqueda} onChange={e=> setBusqueda(e.target.value)} />

      <button onClick={cargarTecnicos}>Recargar 🔄</button>

      { /*
      <ul>
        {tecnicos.map(t=>(
          //<li key={t.nombre} style={{listStyle: 'none'}}>
          //  {t.nombre} - {t.servicio} - ${t.precio}
          //</li>
          <TarjetaTecnico
            key={t.nombre}
            nombre={t.nombre}
            servicio={t.servicio}
            precio={t.precio}
            calificacion={t.calificacion}
          /> 

        ))}
      </ul>
      */}

      <p>Resultados Filtrados: {filtrados.length}</p>

      {filtrados.map(t=>(
        <TarjetaTecnico
          key={t.id}
          nombre={t.nombre}
          servicio={t.servicio}
          precio={t.precio}
          calificacion={t.calificacion}
        />
      ))}

    </div>
  );
}

export default App;