
function TarjetaTecnico({nombre, servicio, precio, calificacion, id, alEliminar, alEditar}){
    return (
        <div style={{border: '1px solid #ccc', padding: '10px', margin:'8px', borderRadius:'8px'}}>
            <h3>{nombre}</h3>
            <p>Servicio: {servicio}</p>
            <p>Precio: {precio}</p>
            <p>Indice: {calificacion}</p>

            <button onClick={()=>alEditar(id)}>Editar</button>
            <button onClick={()=>alEliminar(id)}>Eliminar</button>
        </div>
    );
};

export default TarjetaTecnico;