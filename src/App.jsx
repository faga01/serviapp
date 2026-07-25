
import { useState, useEffect } from "react"; // importar useState
import TarjetaTecnico from "./TarjetaTecnico";  //traemos el componente 
import { useTecnicosStore } from './store';
import FormularioTecnico from "./FormularioTecnico";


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
        //const response = await fetch('http://localhost:3000/tecnicos');
        const response = await fetch(`${import.meta.env.VITE_API_URL}/tecnicos`)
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

  
  async function eliminarTecnico(id) {
    try{
        await fetch(`${import.meta.env.VITE_API_URL}/tecnicos/${id}`, { 
        method: 'DELETE'});
      cargarTecnicos();
    } catch(err){
      setError('No se pudo eliminar el tecnico');
    }
  }


  async function editarPrecio(id) {
      const nuevoPrecio = prompt('Nuevo precio');
      if(!nuevoPrecio) return;
    try{  
      await fetch(`${import.meta.env.VITE_API_URL}/tecnicos/${id}`, {
      method: 'PATCH',
      headers: {'content-type': 'application/json'},
      body: JSON.stringify({precio:Number(nuevoPrecio)}),
    });
      cargarTecnicos();
    } catch(err){
    setError('No se pudo editar');
    }
  }  

  const filtrados = tecnicos.filter(t=>t.nombre.toLowerCase().includes(busqueda.toLocaleLowerCase()))
  

  return (
    <div>
      <h1>ServiApp 🔧</h1>

        {cargando && <p>⏳ Cargando técnicos...</p>}
        {error && <p>❌ {error}</p>}

      <p>Técnicos a domicilio en Bucaramanga: {filtrados.length}</p>

      <input type="text" placeholder="Buscar servicio..." value={busqueda} onChange={e=> setBusqueda(e.target.value)} />

      <p>Resultados Filtrados: {filtrados.length}</p>

      <button onClick={cargarTecnicos}>Recargar 🔄</button>

      <FormularioTecnico alCrear={cargarTecnicos}/>

      
      {filtrados.map(t=>( 
        <TarjetaTecnico
          key={t.id}
          id={t.id}
          nombre={t.nombre}
          servicio={t.servicio}
          precio={t.precio}
          calificacion={t.calificacion}
          alEliminar={eliminarTecnico}
          alEditar={editarPrecio}
        />
      ))}

    </div>
  );
}

export default App;