let tareas = [];
let continuar = true;
while (continuar) {
<<<<<<< HEAD
    let opcion = prompt("\n1.Crear\n2.Filtrado\n3.Ver todas\n4.Marcar completada\n5.Salir");
=======
    let opcion = prompt("\n1.Crear\n2.convertir\n3.Ver todas\n4.Marcar completada\n5.Salir");
>>>>>>> a6ce4fd8e047a163c04aff190abd525f65fa336f
    if (opcion == "1") {
        let titulo = prompt("Título:");
        let desc = prompt("Descripción:");
        if (titulo && desc) {
            tareas.push({titulo, desc, completada: false});
            console.log("Tarea creada");
        }
    } else if (opcion == "2") {
        if (tareas.length == 0) {
            console.log("No hay tareas.");
        } else {
            let estado = prompt("completada/no completada");
            let resultado = [];
            let i = 0;
            while (i < tareas.length) {
                if ((estado == "completada" && tareas[i].completada) || 
                    (estado == "no completada" && !tareas[i].completada)) {
                    resultado.push(tareas[i]);
                }
                i = i + 1;
            }
            if (resultado.length == 0) {
                console.log("No hay tareas " + estado + ".");
            } else {
                let j = 0;
                while (j < resultado.length) {
                    console.log((j+1) + ". " + resultado[j].titulo + " - " + resultado[j].desc);
                    j = j + 1;
                }
            }
        }
    } else if (opcion == "3") {
        if (tareas.length == 0) {
            console.log("No hay tareas.");
        } else {
            console.log("=== TODAS LAS TAREAS ===");
            let k = 0;
            while (k < tareas.length) {
                let estado = tareas[k].completada ? "✓" : "✗";
                console.log((k+1) + ". " + tareas[k].titulo + " - " + tareas[k].desc + " [" + estado + "]");
                k = k + 1;
            }
        }
    } else if (opcion == "4") {
        if (tareas.length == 0) {
            console.log("No hay tareas.");
        } else {
            console.log("== TAREAS NO COMPLETADAS ==");
            let m = 0;
            while (m < tareas.length) {
                if (!tareas[m].completada) {
                    console.log((m+1) + ". " + tareas[m].titulo);
                }
                m = m + 1;
            }
            let num = prompt("Número de tarea a marcar:");
            let indice = parseInt(num) - 1;
            if (indice >= 0 && indice < tareas.length) {
                if (tareas[indice].completada == false) {
                    tareas[indice].completada == true;
                    console.log(" Tarea marcada como completada");
                } else {
                    console.log("La tarea ya está completada.");
                }
            } else {
                console.log("Número inválido.");
            }
        }
    } else if (opcion == "5") {
        continuar = false;
        console.log("¡Hasta luego!");
    } else {
        console.log("Opción inválida.");
    }
}