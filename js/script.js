// 🧠 MODALES
function abrirModal(id) {
    const modal = document.getElementById(id);

    if (!modal) {
        console.error("Modal no encontrado:", id);
        return;
    }

    modal.style.display = "flex";
    modal.style.visibility = "visible";
    modal.style.opacity = "1";
    document.body.style.overflow = "hidden";
}

function cerrarModal() {
    document.querySelectorAll(".modal").forEach(m => m.style.display = "none");
    document.body.style.overflow = "auto";
}

window.onclick = function(e) {
    document.querySelectorAll(".modal").forEach(m => {
        if (e.target === m) {
            m.style.display = "none";
            document.body.style.overflow = "auto";
        }
    });
};

// 🔄 ROTACIÓN REAL
let posiciones = [4, 3, 2, 5, 6, 1];

function rotar() {
    const cancha = document.getElementById("cancha-rotacion");
    const casillas = cancha.querySelectorAll("div");

    // movimientos visuales
    const moves = [
        {x: -78, y: 78},
        {x: -78, y: -78},
        {x: 0, y: -78},
        {x: 0, y: 78},
        {x: 78, y: 0},
        {x: 78, y: 0}
    ];

    casillas.forEach((c, i) => {
        c.style.transform = `translate(${moves[i].x}px, ${moves[i].y}px)`;
    });

    // rotación lógica
    posiciones.unshift(posiciones.pop());

    setTimeout(() => {
        casillas.forEach((c, i) => {
            c.style.transform = "translate(0,0)";
            c.textContent = posiciones[i];
        });
    }, 500);
}