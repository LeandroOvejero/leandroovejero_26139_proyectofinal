// URL base de la API
const API_URL = "http://localhost:8080/api/articulos";

// Cuando se carga la página, muestra el listado
document.addEventListener("DOMContentLoaded", listarArticulos);

// Manejador del formulario
document.getElementById("form-articulo").addEventListener("submit", guardarArticulo);

// Botón para cancelar edición
document.getElementById("cancelar").addEventListener("click", () => {
    // Limpiar todos los campos del formulario
    document.getElementById("form-articulo").reset();
    // Borrar el ID oculto del formulario
    document.getElementById("idArticulo").value = "";
});

// === Listar todos los artículos ===
function listarArticulos() {
    // Llamada GET a la API para obtener todos los artículos
    fetch(API_URL)
        .then(response => response.json()) // Convierte la respuesta a JSON
        .then(data => {
            const tbody = document.getElementById("tabla-articulos"); // Obtiene el cuerpo de la tabla
            tbody.innerHTML = ""; // Limpia la tabla antes de insertar nuevos datos
            data.forEach(articulo => {
                const fila = document.createElement("tr"); // Crea una fila de tabla
                // Inserta columnas con los datos del artículo y botones de acción
                fila.innerHTML = `
                    <td>${articulo.id}</td>
                    <td>${articulo.nombre}</td>
                    <td>${articulo.precio.toFixed(2)}</td>
                    <td>
                        <button class="btn btn-warning btn-sm" onclick="editarArticulo(${articulo.id})">Editar</button>
                        <button class="btn btn-danger btn-sm" onclick="eliminarArticulo(${articulo.id})">Eliminar</button>
                    </td>
                `;
                tbody.appendChild(fila); // Agrega fila al cuerpo de la tabla
            });
        })
        .catch(error => console.error("Error al listar artículos:", error)); // Manejo de errores
}

// === Guardar o actualizar un artículo ===
function guardarArticulo(event) {
    event.preventDefault(); // Evita el comportamiento por defecto del formulario

    // Obtener los valores de los campos del formulario
    const id = document.getElementById("idArticulo").value;
    const nombre = document.getElementById("nombre").value.trim();
    const precio = parseFloat(document.getElementById("precio").value);

    // Validación de campos
    if (!nombre || isNaN(precio) || precio <= 0) {
        alert("Por favor complete correctamente los campos.");
        return;
    }

    // Creamos un objeto artículo con los datos del formulario
    const articulo = { nombre, precio };
    // Determina si es una edición (PUT) o creación (POST)
    const url = id ? `${API_URL}/${id}` : API_URL;
    const metodo = id ? "PUT" : "POST";

    // Envia el artículo al backend usando fetch
    fetch(url, {
        method: metodo,
        headers: { "Content-Type": "application/json" }, // Indica que el cuerpo es JSON
        body: JSON.stringify(articulo) // Convertir el objeto a JSON
    })
    .then(response => {
        if (!response.ok) throw new Error("Error al guardar"); // Verifica la respuesta exitosa
        return response.json();
    })
    .then(() => {
        // Limpia el formulario y recarga la tabla
        document.getElementById("form-articulo").reset();
        document.getElementById("idArticulo").value = "";
        listarArticulos();
    })
    .catch(error => console.error("Error al guardar artículo:", error)); // Manejo de errores
}

// === Cargar artículo en el formulario para edición ===
function editarArticulo(id) {
    // Llamada GET para obtener los datos del artículo por su ID
    fetch(`${API_URL}/${id}`)
        .then(response => response.json()) // Convierte la respuesta a JSON
        .then(articulo => {
            // Cargamos los datos del artículo en el formulario
            document.getElementById("idArticulo").value = articulo.id;
            document.getElementById("nombre").value = articulo.nombre;
            document.getElementById("precio").value = articulo.precio;
        })
        .catch(error => console.error("Error al obtener artículo:", error)); // Manejo de errores
}

// === Eliminar un artículo ===
function eliminarArticulo(id) {
    // Confirmación antes de eliminar
    if (confirm("¿Deseás eliminar este artículo?")) {
        // Llamada DELETE al backend
        fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        })
        .then(response => {
            if (!response.ok) throw new Error("Error al eliminar"); // Verifica que la respuesta sea exitosa
            listarArticulos(); // Actualiza la lista de artículos
        })
        .catch(error => console.error("Error al eliminar artículo:", error)); // Manejo de errores
    }
}
// === Buscar un artículo por ID ===
function buscarPorId() {
    const id = document.getElementById('buscarId').value;
    if (!id) {
        alert("Por favor, ingresá un número de ID válido.");
        return;
    }

    // Usa la misma constante API_URL que ya definió Gise
    fetch(`${API_URL}/${id}`)
        .then(response => {
            if (!response.ok) {
                throw new Error("Artículo no encontrado");
            }
            return response.json();
        })
        .then(articulo => {
            const tbody = document.getElementById('tabla-articulos');
            tbody.innerHTML = ''; // Limpiar lista

            const fila = document.createElement("tr");
            fila.innerHTML = `
                <td>${articulo.id}</td>
                <td>${articulo.nombre}</td>
                <td>${articulo.precio.toFixed(2)}</td>
                <td>
                    <button class="btn btn-warning btn-sm" onclick="editarArticulo(${articulo.id})">Editar</button>
                    <button class="btn btn-danger btn-sm" onclick="eliminarArticulo(${articulo.id})">Eliminar</button>
                </td>
            `;
            tbody.appendChild(fila);
        })
        .catch(error => {
            alert("Error: No existe ningún artículo con el ID " + id);
            console.error("Error al buscar artículo:", error);
        });
}

// === Volver a mostrar todos ===
function restablecerTabla() {
    document.getElementById('buscarId').value = '';
    listarArticulos(); // Llama directo a la función que ya traía el 2, 6 y 7
}