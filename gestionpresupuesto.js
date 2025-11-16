// Variables globales para almacenar el presupuesto y la lista de gastos
let presupuesto = 0; // Presupuesto inicial
let gastos = []; // Lista de gastos
let idGasto = 0; // Contador para IDs únicos de gastos

// Función constructora para crear un nuevo gasto
export function CrearGasto(descripcion, valor, fecha, ...etiquetas) {
    this.id = idGasto++; // Asignar ID único
    this.descripcion = descripcion; // Descripción del gasto
    this.valor = valor; // Valor del gasto
    this.fecha = fecha; // Fecha del gasto
    this.etiquetas = etiquetas; // Etiquetas opcionales
}

// Función para listar todos los gastos
export function listarGastos() {
    return gastos; // Retornar la lista de gastos
}

// Función para añadir un gasto a la lista
export function anyadirGasto(gasto) {
    gastos.push(gasto); // Agregar el gasto a la lista
}

// Función para borrar un gasto por ID
export function borrarGasto(id) {
    gastos = gastos.filter(g => g.id !== id); // Filtrar y eliminar el gasto
}

// Función para calcular el total de gastos
export function calcularTotalGastos() {
    return gastos.reduce((total, g) => total + g.valor, 0); // Sumar todos los valores
}

// Función para calcular el balance (presupuesto - total gastos)
export function calcularBalance() {
    return presupuesto - calcularTotalGastos(); // Calcular balance
}

// Función para mostrar el presupuesto actual
export function mostrarPresupuesto() {
    return presupuesto; // Retornar el presupuesto
}

// Función para actualizar el presupuesto
export function actualizarPresupuesto(nuevo) {
    presupuesto = nuevo; // Asignar nuevo presupuesto
}

// Función para cargar una lista de gastos
export function cargarGastos(nuevosGastos) {
    gastos = nuevosGastos; // Asignar nueva lista de gastos
}
