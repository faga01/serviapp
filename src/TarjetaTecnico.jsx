
function TarjetaTecnico({nombre, servicio, precio, calificacion, id, alEliminar}){
    return (
        <div style={{border: '1px solid #ccc', padding: '10px', margin:'8px', borderRadius:'8px'}}>
            <h3>{nombre}</h3>
            <p>Correo: {servicio}</p>
            <p>Telefono: {precio}</p>
            <p>Indice: {calificacion}</p>

            <button onClick={()=>alEliminar(id)}>Eliminar</button>
        </div>
    );
};

export default TarjetaTecnico;