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
                            <button class="btn btn-outline-danger btn-sm me-2" onclick="ocultarComentarios(${post.id})">Ocultar</button>
                            <button class="btn btn-outline-primary btn-sm" onclick="mostrarFormulario(${post.id})">Agregar Comentario</button>
                        </div>
                        
                        <div id="comentarios-${post.id}" class="mt-3"></div>

                        <div id="formulario-${post.id}" class="mt-3 d-none bg-light p-3 border rounded">
                            <h6 class="text-primary mb-3">Nuevo Comentario</h6>
                            <input type="email" id="email-${post.id}" class="form-control form-control-sm mb-2" placeholder="Tu correo (ej: hola@correo.com)">
                            <textarea id="body-${post.id}" class="form-control form-control-sm mb-2" placeholder="Escribe tu comentario aquí..."></textarea>
                            <button class="btn btn-primary btn-sm w-100" onclick="enviarComentario(${post.id})">Publicar</button>
                        </div>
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
        
        let htmlComentarios = `<h6 class="text-secondary border-bottom pb-2">Comentarios:</h6><ul class="list-group list-group-flush border rounded mb-2" id="lista-comentarios-${postId}">`;
        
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


const mostrarFormulario = (postId) => {
    const form = document.getElementById(`formulario-${postId}`);
    form.classList.toggle('d-none'); 
};

const enviarComentario = (postId) => {
    const emailInput = document.getElementById(`email-${postId}`);
    const bodyInput = document.getElementById(`body-${postId}`);
    
    const email = emailInput.value;
    const body = bodyInput.value;

    if (!email || !body) {
        alert("Por favor completa tu correo y el comentario.");
        return;
    }

    fetch('https://jsonplaceholder.typicode.com/comments', {
        method: 'POST',
        body: JSON.stringify({
            postId: postId,
            name: 'Nuevo Usuario', 
            email: email,
            body: body
        }),
        headers: {
            'Content-type': 'application/json; charset=UTF-8',
        },
    })
    .then(response => response.json())
    .then(nuevoComentario => {
        const contenedor = document.getElementById(`comentarios-${postId}`);
        let lista = document.getElementById(`lista-comentarios-${postId}`);

        if (!lista) {
            contenedor.innerHTML = `<h6 class="text-secondary border-bottom pb-2">Comentarios:</h6><ul class="list-group list-group-flush border rounded mb-2" id="lista-comentarios-${postId}"></ul>`;
            lista = document.getElementById(`lista-comentarios-${postId}`);
        }

        const nuevoLi = document.createElement('li');
        nuevoLi.className = "list-group-item bg-info-subtle"; 
        nuevoLi.innerHTML = `<strong>${nuevoComentario.email}</strong><br><small>${nuevoComentario.body}</small>`;
        
        lista.appendChild(nuevoLi);

        emailInput.value = "";
        bodyInput.value = "";
        mostrarFormulario(postId);
        
        alert("¡Comentario agregado con éxito!");
    })
    .catch(error => console.error("Error al enviar el comentario:", error));
};

window.verComentarios = verComentarios;
window.ocultarComentarios = ocultarComentarios;
window.mostrarFormulario = mostrarFormulario;
window.enviarComentario = enviarComentario;