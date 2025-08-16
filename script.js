let first_element = true;

function loadFile(event) {
    const file = event.target.files[0];
    if (!file) {
        alert("Por favor selecciona un archivo válido");
        return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const contenido = e.target.result;
            const datos = JSON.parse(contenido);
            const div_grids = document.getElementById("div_grids");

            // Limpiar antes de cargar
            div_grids.innerHTML = "";

            if (!datos.images || !Array.isArray(datos.images)) {
                throw new Error("Formato JSON inválido: falta el array 'images'");
            }

            datos.images.forEach((item, index) => {
                const figure = document.createElement("figure");
                figure.classList.add("item");

                figure.addEventListener("click", () => selectItem(figure));

                const img = document.createElement("img");
                img.src = item.image;
                img.alt = item.caption || `Imagen ${index + 1}`;
                img.loading = "lazy"; // Carga diferida para mejor rendimiento

                const caption = document.createElement("figcaption");
                caption.textContent = item.caption || `Imagen ${index + 1}`;

                figure.appendChild(img);
                figure.appendChild(caption);

                div_grids.appendChild(figure);
            });

        } catch (err) {
            console.error("Error:", err);
            alert("Error al procesar el archivo: " + err.message);
        }
    };

    reader.readAsText(file);
}

function selectItem(element) {
    const caption = element.querySelector("figcaption");

    // Si ya tiene clase, la removemos
    if (caption.classList.contains("orange") || caption.classList.contains("red")) {
        caption.classList.remove("orange", "red");
        if (caption.classList.contains("orange")) {
            first_element = true; // Permitir nueva selección si era el primero
        }
        return;
    }

    // Aplicar nueva selección
    if (first_element) {
        caption.classList.add("orange");
        first_element = false;
    } else {
        caption.classList.add("red");
    }
}

function removeClassFromAll(className) {
    document.querySelectorAll(`.${className}`).forEach(el => {
        el.classList.remove(className);
    });
}

function restore() {
    removeClassFromAll("orange");
    removeClassFromAll("red");
    first_element = true;
}

function clearGrid() {
    const div_grids = document.getElementById("div_grids");
    div_grids.innerHTML = '<div class="empty-state">Carga un archivo JSON para comenzar</div>';
    first_element = true;
}