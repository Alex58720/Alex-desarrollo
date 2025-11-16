// Importar funciones del módulo de gestión de presupuesto
import { CrearGasto, listarGastos, anyadirGasto, borrarGasto, calcularTotalGastos, calcularBalance, mostrarPresupuesto, actualizarPresupuesto, cargarGastos } from './js/gestionpresupuesto.js';

// Función para cargar el presupuesto desde localStorage
function loadPresupuesto() {
    // Obtener el presupuesto almacenado en localStorage
    const storedPresupuesto = localStorage.getItem('presupuesto');
    if (storedPresupuesto) {
        // Actualizar el presupuesto con el valor almacenado
        actualizarPresupuesto(parseFloat(storedPresupuesto));
    }
    // Actualizar la visualización del presupuesto
    updatePresupuestoDisplay();
}

// Función para guardar el presupuesto en localStorage
function savePresupuesto() {
    // Guardar el presupuesto actual en localStorage
    localStorage.setItem('presupuesto', mostrarPresupuesto());
}

// Función para cargar los gastos desde localStorage
function loadExpenses() {
    // Obtener los gastos almacenados en localStorage
    const storedExpenses = localStorage.getItem('gastos');
    if (storedExpenses) {
        // Parsear los datos JSON y crear objetos Gasto
        const gastosData = JSON.parse(storedExpenses);
        const nuevosGastos = gastosData.map(gastoData => {
            // Crear un nuevo gasto con los datos almacenados
            const gasto = new CrearGasto(gastoData.descripcion, gastoData.valor, new Date(gastoData.fecha).toISOString(), ...gastoData.etiquetas);
            gasto.id = gastoData.id;
            return gasto;
        });
        // Cargar los gastos en el sistema
        cargarGastos(nuevosGastos);
    }
    // Mostrar los gastos y actualizar totales
    displayExpenses();
    updateTotal();
}

// Función para guardar los gastos en localStorage
function saveExpenses() {
    // Obtener la lista de gastos y convertir a JSON
    const gastos = listarGastos();
    localStorage.setItem('gastos', JSON.stringify(gastos.map(gasto => ({
        id: gasto.id,
        descripcion: gasto.descripcion,
        valor: gasto.valor,
        fecha: gasto.fecha,
        etiquetas: gasto.etiquetas
    }))));
}

// Función para añadir un nuevo gasto
function addExpense() {
    // Obtener valores del formulario
    const description = document.getElementById('description').value.trim();
    const amount = parseFloat(document.getElementById('amount').value);
    const date = document.getElementById('date').value;
    const tags = document.getElementById('tags').value.trim().split(',').map(tag => tag.trim()).filter(tag => tag);

    // Validar que la descripción y el monto sean válidos
    if (description && !isNaN(amount) && amount > 0) {
        // Crear y añadir el nuevo gasto
        const newExpense = new CrearGasto(description, amount, date, ...tags);
        anyadirGasto(newExpense);
        // Guardar y actualizar la interfaz
        saveExpenses();
        displayExpenses();
        updateTotal();
        // Limpiar el formulario
        document.getElementById('description').value = '';
        document.getElementById('amount').value = '';
        document.getElementById('date').value = '';
        document.getElementById('tags').value = '';
    } else {
        // Mostrar alerta si los datos no son válidos
        alert('Por favor, completa la descripción y un monto válido mayor a 0.');
    }
}

// Función para mostrar los gastos en la lista
function displayExpenses() {
    // Obtener el elemento de la lista
    const list = document.getElementById('expense-list');
    list.innerHTML = ''; // Limpiar la lista existente

    // Obtener y mostrar cada gasto
    const gastos = listarGastos();
    gastos.forEach(gasto => {
        const li = document.createElement('li');
        // Crear texto para etiquetas y fecha
        const tagsText = gasto.etiquetas.length > 0 ? ` (Etiquetas: ${gasto.etiquetas.join(', ')})` : '';
        const dateText = `Fecha: ${new Date(gasto.fecha).toLocaleDateString()}`;
        // Crear el HTML para el elemento de lista
        li.innerHTML = `
            <strong>${gasto.descripcion}</strong>: ${gasto.valor.toFixed(2)} €<br>
            <small>${dateText}${tagsText}</small>
            <button onclick="deleteExpense(${gasto.id})">Eliminar</button>
        `;
        list.appendChild(li);
    });
}

// Función para eliminar un gasto
function deleteExpense(id) {
    // Eliminar el gasto del sistema
    borrarGasto(id);
    // Guardar cambios y actualizar interfaz
    saveExpenses();
    displayExpenses();
    updateTotal();
}

// Función para actualizar los totales
function updateTotal() {
    // Calcular total de gastos y balance
    const total = calcularTotalGastos();
    const balance = calcularBalance();
    // Actualizar los elementos del DOM
    document.getElementById('total-amount').textContent = total.toFixed(2);
    document.getElementById('balance-amount').textContent = balance.toFixed(2);
}

// Función para actualizar el presupuesto
function updatePresupuesto() {
    // Obtener el nuevo presupuesto del input
    const presupuesto = parseFloat(document.getElementById('presupuesto').value);
    if (!isNaN(presupuesto) && presupuesto >= 0) {
        // Actualizar el presupuesto
        actualizarPresupuesto(presupuesto);
        savePresupuesto();
        updatePresupuestoDisplay();
        updateTotal();
    } else {
        // Mostrar alerta si el presupuesto no es válido
        alert('Por favor, ingresa un presupuesto válido.');
    }
}

// Función para actualizar la visualización del presupuesto
function updatePresupuestoDisplay() {
    // Mostrar el presupuesto actual
    document.getElementById('presupuesto-amount').textContent = mostrarPresupuesto().toFixed(2);
}

// Evento que se ejecuta cuando el DOM está cargado
document.addEventListener('DOMContentLoaded', () => {
    loadPresupuesto();
    loadExpenses();
});
