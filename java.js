let alumnos = [
    {
        nombre: "Alba",
        notas: [8, 4, 8],
        Asistencias: "75%",
    },
    {
        nombre: "Alcorta",
        notas: [0, 7, 9],
        Asistencias: "70%",
    },
    {
        nombre: "Birt",
        notas: [8, 0, 8],
        Asistencias: "80%",
    },
     {
        nombre: "Bustos",
        notas: [6, 5, 6],
        Asistencias: "85%",
    },
    {
        nombre: "Benja",
        notas: [7, 5, 7],
        Asistencias: "75%",
    },
     {
        nombre: "Cordoba",
        notas: [9, 9, 9],
        Asistencias: "75%",
    },
     {
        nombre: "Correa",
        notas: [10, 5, 10],
        Asistencias: "75%",
    },
     {
        nombre: "Diez",
        notas: [10, 10, 10],
        Asistencias: "50%",
    },
     {
        nombre: "Duarte",
        notas: [7, 10, 6],
        Asistencias: "80%",
    },
     {
        nombre: "Fernandez",
        notas: [7, 7, 7],
        Asistencias: "70%",
    },
     {
        nombre: "Figueroa",
        notas: [8, 6, 8],
        Asistencias: "80%",
    }
];

let alumnos2 = [
    {
        nombre: "Sosa",
        notas: [7, 8, 9],
        Asistencias: "80%",
    },
    {
        nombre: "Paz",
        notas: [9, 8, 7],
        Asistencias: "90%",
    },
    {
        nombre: "Nazar",
        notas: [10, 5, 6],
        Asistencias: "75%",
    },
    {
        nombre: "Molina",
        notas: [7, 5, 9],
        Asistencias: "80%",
    },
    {
        nombre: "Lopez",
        notas: [6, 6, 5],
        Asistencias: "75%",
    },
    {
        nombre: "Cordoba",
        notas: [5, 5, 5],
        Asistencias: "70%",
    },
    {
        nombre: "Brito",
        notas: [6, 6, 6],
        Asistencias: "70%",
    },
    {
        nombre: "Adler",
        notas: [4, 5, 7],
        Asistencias: "75%",
    }
];

function calcularPromedio(notas) {
    let suma = 0;
    for (let i = 0; i < notas.length; i++) {
        suma += notas[i];
    }
    return suma / notas.length;
}

function determinarAprobacion(alumno) {
    let promedio = calcularPromedio(alumno.notas);
    let asistencia = parseInt(alumno.Asistencias);
    if (promedio >= 6 && asistencia >= 75) { 
        return "Aprobado";
    } else {
        return "Reprobado";
    }
}

//mostrar en orden alfabetico con sus notas y asistencias mas si esta aprobado o no
function mostrarAlumnos() {
    console.log("\n--- Lista de Alumnos ---");
    alumnos.sort((a, b) => a.nombre.localeCompare(b.nombre));
    for (let i = 0; i < alumnos.length; i++) {
        let alumno = alumnos[i];
        let promedio = calcularPromedio(alumno.notas);
        let aprobacion = determinarAprobacion(alumno);
        console.log(`Nombre: ${alumno.nombre}, Notas: ${alumno.notas.join(", ")}, Asistencias: ${alumno.Asistencias}, Promedio: ${promedio.toFixed(2)}, Estado: ${aprobacion}`);
    }
}
mostrarAlumnos(); // Muestra la lista original

//permitir agregar por consola a nuevo alumno con sus notas y asistencias y luego muestrar la lista actualizada
function agregarAlumno(nombre, notas, asistencias) {
    let nuevoAlumno = {
        nombre: nombre,
        notas: notas,
        Asistencias: asistencias,
    };
    alumnos.push(nuevoAlumno);
    mostrarAlumnos(); // Vuelve a ordenar y mostrar la lista con el nuevo integrante
}

// Función para concatenar el array alumnos actualizado con alumnos2
function concatenarListas() {
    alumnos = alumnos.concat(alumnos2);
    mostrarAlumnos(); // Muestra la lista final combinada y ordenada
}



// Función para mostrar solo los alumnos aprobados
function mostrarAprobados() {
    console.log("\n--- Lista de Alumnos Aprobados ---");
    for (let i = 0; i < alumnos.length; i++) {
        let alumno = alumnos[i];
        if (determinarAprobacion(alumno) === "Aprobado") {
            let promedio = calcularPromedio(alumno.notas);
            console.log(`Nombre: ${alumno.nombre}, Promedio: ${promedio.toFixed(2)}, Asistencias: ${alumno.Asistencias}`);
        }
    }
}

// Función para mostrar todos los alumnos ordenados según su promedio (de mayor a menor)
function mostrarPorPromedio() {
    console.log("\n--- Lista de Alumnos Ordenados por Promedio ---");
    alumnos.sort((a, b) => calcularPromedio(b.notas) - calcularPromedio(a.notas));
    
    for (let i = 0; i < alumnos.length; i++) {
        let alumno = alumnos[i];
        let promedio = calcularPromedio(alumno.notas);
        let aprobacion = determinarAprobacion(alumno);
        console.log(`Nombre: ${alumno.nombre}, Promedio: ${promedio.toFixed(2)}, Notas: ${alumno.notas.join(", ")}, Asistencias: ${alumno.Asistencias}, Estado: ${aprobacion}`);
    }
}

// concatenarListas(); // Muestra la lista combinada y ordenada
// mostrarAprobados(); // Muestra solo los alumnos aprobados
// mostrarPorPromedio(); // Muestra todos los alumnos ordenados por promedio
// Ejemplo de cómo agregar un nuevo alumno
//agregarAlumno("Gomez", [9, 8, 7], "85%");