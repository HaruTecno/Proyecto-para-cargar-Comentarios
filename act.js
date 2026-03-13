const btnCargar = document.getElementById("btnCargar");
const selectUsuarios = document.getElementById("miSelect");
const divDatos = document.getElementById("datos");

btnCargar.addEventListener("click", () => {
    fetch('https://jsonplaceholder.typicode.com/users')
    .then(response => response.json())
    .then(usuarios => {
        let opciones = '<option value="">Selecciona un usuario...</option>';
        usuarios.forEach(usr => {
            opciones += `<option value="${usr.id}">${usr.username}</option>`;
        });
        selectUsuarios.innerHTML = opciones;
    })
    .catch(error => console.error("Error al cargar usuarios:", error));
});

selectUsuarios.addEventListener("change", (e) => {
    const userId = e.target.value;
    
    if (!userId) {
        divDatos.innerHTML = ""; 
        return;
    }

    fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`)
    .then(response => response.json())
    .then(posts => {
        let texto = "";
        posts.forEach(post => {
            texto += `
            <div class="col-md-6 mb-4">
                <div class="card shadow-sm h-100">
                    <div class="card-body">
                        <h5 class="card-title text-dark">${post.title}</h5>
                        <p class="card-text text-secondary">${post.body}</p>
                        
                        <div class="mt-3">
                            <button class="btn btn-outline-success btn-sm me-2" onclick="verComentarios(${post.id})">Ver Comentarios</button>
                            <button class="btn btn-outline-danger btn-sm" onclick="ocultarComentarios(${post.id})">Ocultar</button>
                        </div>
                        
                        <div id="comentarios-${post.id}" class="mt-3"></div>
                    </div>
                </div>
            </div>`;
        });
        divDatos.innerHTML = texto;
    })
    .catch(error => console.error("Error al cargar publicaciones:", error));
});


const verComentarios = (postId) => {
    fetch(`https://jsonplaceholder.typicode.com/comments?postId=${postId}`)
    .then(response => response.json())
    .then(comentarios => {
        const contenedor = document.getElementById(`comentarios-${postId}`);
        
        let htmlComentarios = `<h6 class="text-secondary border-bottom pb-2">Comentarios:</h6><ul class="list-group list-group-flush border rounded mb-2">`;
        
        comentarios.forEach(comentario => {
            htmlComentarios += `
            <li class="list-group-item bg-light">
                <strong>${comentario.email}</strong><br> 
                <small>${comentario.body}</small>
            </li>`;
        });
        
        htmlComentarios += `</ul>`;
        contenedor.innerHTML = htmlComentarios;
    })
    .catch(error => console.error("Error al cargar comentarios:", error));
};

const ocultarComentarios = (postId) => {
    const contenedor = document.getElementById(`comentarios-${postId}`);
    if (contenedor) {
        contenedor.innerHTML = "";
    }
};

window.verComentarios = verComentarios;
window.ocultarComentarios = ocultarComentarios;