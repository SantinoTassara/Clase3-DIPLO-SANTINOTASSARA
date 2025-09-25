class tarea {
    constructor(id, titulo, completado = false) {
        this.id = id;
        this.titulo = titulo;
        this.completado = completado;
    }
    toogleCompletado() {
        this.completado = !this.completado;
    }

}
class gestorTareas {
    constructor() {
        this.tareas = [];
    }

    agregarTarea(titulo) {
        const id = this.tareas.length + 1;
        const nuevaTarea = new tarea(id, titulo);
        this.tareas.push(nuevaTarea);
    }
    listarTareas() {
        this.tareas.forEach(tarea => {
            console.log(`${tarea.titulo} - ${tarea.completado}`);
        });
    }

    buscarPorTitulo(titulo) {
        const tareaBuscada = this.tareas.find(tarea => tarea.titulo === titulo);
        return tareaBuscada;
    }

    listarCompletadas() {
        const tareasCompletadas = this.tareas.filter(tarea => tarea.completado);
        tareasCompletadas.forEach(tarea => {
            console.log(`${tarea.titulo} - ${tarea.completado}`);
        });
    }

}

function cargarTareas() {
    return new Promise((resolve) => {
        setTimeout(() => {
            const tareas = [
                new tarea(1, "tarea 1", true),
                new tarea(2, "tarea 2"),
                new tarea(3, "tarea 3"),
            ];
            resolve(tareas);
        }, 2000);
    });
}


async function main() {
    const gestor = new gestorTareas();
    await cargarTareas().then(tareas => {
        tareas.forEach(tarea => gestor.tareas.push(tarea));
    });

    gestor.listarTareas();

    gestor.agregarTarea("tarea 4");

    console.log("----------------------------------------------------")

    gestor.listarTareas();

    console.log("--------------------Tareas Completadas---------------------")

    gestor.listarCompletadas();

    console.log("-----------------------------------------")

    const tareaBuscada = gestor.buscarPorTitulo("tarea 2");
    console.log(tareaBuscada);

    console.log("-----------------------------------------")

    const titulos = gestor.tareas.map(tarea => tarea.titulo);
    console.log(titulos);

    console.log("-----------------------------------------")
    console.log("Alumno: Santino Tassara");
}

main();