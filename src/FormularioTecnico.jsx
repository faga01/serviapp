import { useState } from "react";

function FormularioTecnico({alCrear}){

        const [ crearNombre, setCrearNombre] = useState('');
        const [ crearServicio, setCrearServicio] = useState('');
        const [ crearPrecio, setCrearPrecio] = useState(''); 

        async function crearTecnicos() { 
            try{
                await fetch(`${import.meta.env.VITE_API_URL}/tecnicos`, {
                method:'POST',
                headers: {'Content-type': 'application/json'},
                body: JSON.stringify({nombre:crearNombre, servicio:crearServicio, precio:Number(crearPrecio)}),
        }).then(r=>r.json()).then(console.log);
            setCrearNombre('');
            setCrearServicio('');
            setCrearPrecio('');
            alCrear();
      } catch(err){
          console.log('Error al crear:', err.message);
      }
    }  
    return (
        <div style={{border:'1px solid #ccc', padding:'10px', margin:'8px'}}>
            <h1>Registrar nuevo Técnico</h1>
            <input type="text" placeholder="Nombre" value={crearNombre} onChange={e=> setCrearNombre(e.target.value)}/>
            <input type="text" placeholder="Servicio" value={crearServicio} onChange={e=> setCrearServicio(e.target.value)}/>
            <input type="text" placeholder="Precio" value={crearPrecio} onChange={e=> setCrearPrecio(e.target.value)}/>

            <button onClick={crearTecnicos}>Agregar Nuevo Técnico</button>

        </div>
    )
};

export default FormularioTecnico;