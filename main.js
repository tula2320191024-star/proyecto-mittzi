// 1. Menú hamburguesa interactivo
const btnMenu = document.getElementById('btn-menu');
const navMenu = document.getElementById('nav-menu');

btnMenu.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// 2. Cargar artículos dinámicamente usando Fetch API
async function cargarArticulos() {
    try {
        const respuesta = await fetch('data/articles.json');
        const datos = await respuesta.json();
        const contenedor = document.getElementById('grid-articulos');

        datos.forEach(articulo => {
            const card = `
                <article class="card">
                    <img src="${articulo.imagen}" alt="${articulo.titulo}" loading="lazy">
                    <div class="card-content">
                        <h3>${articulo.titulo}</h3>
                        <p>${articulo.resumen}</p>
                    </div>
                </article>
            `;
            contenedor.innerHTML += card;
        });
    } catch (error) {
        console.error("Error al cargar los artículos:", error);
    }
}

// 3. Validación de formulario con Expresiones Regulares
const formulario = document.getElementById('contact-form');

formulario.addEventListener('submit', (e) => {
    e.preventDefault();

    const correo = document.getElementById('correo').value;
    const telefono = document.getElementById('telefono').value;

    // Regex: Email estándar y Teléfono de exactamente 10 dígitos
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const telRegex = /^\d{10}$/;

    if (!emailRegex.test(correo)) {
        alert("Por favor, introduce un correo electrónico válido.");
        return;
    }

    if (!telRegex.test(telefono)) {
        alert("El teléfono debe tener exactamente 10 dígitos numéricos.");
        return;
    }

    alert("¡Gracias por registrarte! Pronto recibirás noticias nuestras.");
    formulario.reset();
});

// Inicializar carga
cargarArticulos();