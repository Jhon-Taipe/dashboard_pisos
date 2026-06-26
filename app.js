// Default dataset from the user's image
const defaultData =  [
        {
            "id": 1,
            "piso": "1°",
            "ap": 0,
            "oficinas": "CAS, Vive continental, Éxito Estudiantil, Asesor front, Asesor CIE y Seguridad",
            "estado": "critico",
            "avance": 100
        },
        {
            "id": 2,
            "piso": "Mezzanine",
            "ap": 2,
            "oficinas": "Hub de Información, Coordinación de sede, Infraestructura de Obras, Psicologia, Gerencia y Topico",
            "estado": "critico",
            "avance": 100
        },
        {
            "id": 3,
            "piso": "2°",
            "ap": 2,
            "oficinas": "2 aula de Teoria (A201 - A202)",
            "estado": "bajo",
            "avance": 100
        },
        {
            "id": 4,
            "piso": "3°",
            "ap": 2,
            "oficinas": "Laboratorio de computo (Punto de red)",
            "estado": "moderado",
            "avance": 0
        },
        {
            "id": 5,
            "piso": "4°",
            "ap": 2,
            "oficinas": "2 aula de Teoria (A401 - A402)",
            "estado": "bajo",
            "avance": 0
        },
        {
            "id": 6,
            "piso": "5°",
            "ap": 1,
            "oficinas": "Laboratorio Multiproposito",
            "estado": "bajo",
            "avance": 0
        },
        {
            "id": 7,
            "piso": "6°",
            "ap": 3,
            "oficinas": "Laboratorio de computo (WIFI)",
            "estado": "moderado",
            "avance": 0
        },
        {
            "id": 8,
            "piso": "7°",
            "ap": 2,
            "oficinas": "Camara Gessel",
            "estado": "bajo",
            "avance": 0
        },
        {
            "id": 9,
            "piso": "8°",
            "ap": 2,
            "oficinas": "Sala Docentes, Academicos, Cafetin",
            "estado": "critico",
            "avance": 40
        }
];

// Default Actions Dataset matching floors
const defaultActions = [
        {
            "id": 1,
            "piso": "1°",
            "riesgo": "critico",
            "incidencia": "Navegacion Lenta y Perdida de conexión",
            "accion": "Compra e instalación de 3 AP\nReubicación de 1 AP\nActualizón de firmware de las AP",
            "estado": "en_ejecucion",
            "fecha": "2026-07-10"
        },
        {
            "id": 2,
            "piso": "Mezzanine",
            "riesgo": "critico",
            "incidencia": "Navegacion Lenta y Perdida de conexión",
            "accion": "Modificar la potencia de las antenas de los pisos superiores",
            "estado": "en_ejecucion",
            "fecha": "2026-07-01"
        },
        {
            "id": 3,
            "piso": "8°",
            "riesgo": "critico",
            "incidencia": "Navegacion Lenta y Perdida de conexión",
            "accion": "Reubicación de AP ubicado en sala docentes al área Academica",
            "estado": "en_ejecucion",
            "fecha": "2026-07-10"
        },
        {
            "id": 8,
            "piso": "3°",
            "riesgo": "moderado",
            "incidencia": "Navegación lente dentro del Aula Virtual",
            "accion": "Se esta revisando el caso con Infraestructura de TI",
            "estado": "en_ejecucion"
        },
        {
            "id": 9,
            "piso": "6°",
            "riesgo": "moderado",
            "incidencia": "Perdida de conexión en las laptops",
            "accion": "Se realizó la instalación de un 2do AP en el aula",
            "estado": "completado"
        }
];

const defaultOtherActions = [
    {
        id: 1,
        accion: "Actualización del firewall"
    },
    {
        id: 2,
        accion: "Adquisición de AP"
    }
];

// App State
let floorsData = [];
let actionsData = [];
let otherActionsData = [];
let chartAPInstance = null;
let chartProgressInstance = null;

// DOM Elements
const tableBody = document.getElementById('table-body');

// DOM Elements for Action Plan Tab
const tabBtnDashboard = document.getElementById('tab-btn-dashboard');
const tabBtnActions = document.getElementById('tab-btn-actions');
const tabBtnOtherActions = document.getElementById('tab-btn-other-actions');
const viewOtherActions = document.getElementById('view-other-actions');
const viewDashboard = document.getElementById('view-dashboard');
const viewActions = document.getElementById('view-actions');

const actionTableBody = document.getElementById('action-table-body');
const actionSearchInput = document.getElementById('action-search-input');
const actionFilterRisk = document.getElementById('action-filter-risk');
const actionFilterStatus = document.getElementById('action-filter-status');
const btnAddAction = document.getElementById('btn-add-action');

// Modal Action Elements
const actionModal = document.getElementById('action-modal');
const actionForm = document.getElementById('action-form');
const actionModalTitle = document.getElementById('action-modal-title');
const actionModalClose = document.getElementById('action-modal-close');
const btnActionCancel = document.getElementById('btn-action-cancel');
const actionFieldId = document.getElementById('action-field-id');
const actionFieldPiso = document.getElementById('action-field-piso');
const actionFieldRiesgo = document.getElementById('action-field-riesgo');
const actionFieldIncidencia = document.getElementById('action-field-incidencia');
const actionFieldAccion = document.getElementById('action-field-accion');
const actionFieldEstado = document.getElementById('action-field-estado');
const actionNoResults = document.getElementById('action-no-results');
const searchInput = document.getElementById('search-input');
const filterStatus = document.getElementById('filter-status');
const themeToggle = document.getElementById('theme-toggle');
const btnAddFloor = document.getElementById('btn-add-floor');
const btnExport = document.getElementById('btn-export');
const btnImport = document.getElementById('btn-import');
const importFileInput = document.getElementById('import-file-input');
const btnReset = document.getElementById('btn-reset');
const noResults = document.getElementById('no-results');
const actionFieldFecha = document.getElementById('action-field-fecha');

// Modal Elements
const floorModal = document.getElementById('floor-modal');
const floorForm = document.getElementById('floor-form');
const modalTitle = document.getElementById('modal-title');
const modalClose = document.getElementById('modal-close');
const btnModalCancel = document.getElementById('btn-modal-cancel');
const fieldId = document.getElementById('field-id');
const fieldPiso = document.getElementById('field-piso');
const fieldAp = document.getElementById('field-ap');
const fieldOficinas = document.getElementById('field-oficinas');
const fieldEstado = document.getElementById('field-estado');
const fieldAvance = document.getElementById('field-avance');
const labelAvanceVal = document.getElementById('label-avance-val');

// Toast Element
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toast-message');

// ==========================================================================
// TOAST NOTIFICATIONS
// ==========================================================================
function showToast(message, duration = 3000) {
    toastMessage.textContent = message;
    toast.classList.remove('hidden');
    toast.style.opacity = '1';
    toast.style.transform = 'translateY(0)';
    
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(10px)';
        setTimeout(() => toast.classList.add('hidden'), 300);
    }, duration);
}

// ==========================================================================
// DATA PERSISTENCE & INITIALIZATION
// ==========================================================================
function initApp() {
    // Load local storage for floors
    const storedData = localStorage.getItem('floors_dashboard_data');
    if (storedData) {
        try {
            floorsData = JSON.parse(storedData);
        } catch (e) {
            floorsData = [...defaultData];
        }
    } else {
        floorsData = [...defaultData];
        saveToLocalStorage();
    }

    // Load local storage for actions
    const storedActions = localStorage.getItem('action_plan_data');
    
    

if (storedActions) {
    try {
        actionsData = JSON.parse(storedActions);

        // Si está vacío, vuelve a cargar los datos por defecto
        if (!Array.isArray(actionsData) || actionsData.length === 0) {
            actionsData = JSON.parse(JSON.stringify(defaultActions));
            saveToLocalStorage();
        }

    } catch (e) {
        actionsData = JSON.parse(JSON.stringify(defaultActions));
        saveToLocalStorage();
    }
} else {
    actionsData = JSON.parse(JSON.stringify(defaultActions));
    saveToLocalStorage();
}

const storedOtherActions = localStorage.getItem('other_actions_data');

if (storedOtherActions) {
    try {
        otherActionsData = JSON.parse(storedOtherActions);

        if (!Array.isArray(otherActionsData) || otherActionsData.length === 0) {
            otherActionsData = JSON.parse(JSON.stringify(defaultOtherActions));
            saveToLocalStorage();
        }

    } catch (e) {
        otherActionsData = JSON.parse(JSON.stringify(defaultOtherActions));
        saveToLocalStorage();
    }
} else {
    otherActionsData = JSON.parse(JSON.stringify(defaultOtherActions));
    saveToLocalStorage();
}
    // Load Theme Preference
    document.body.classList.remove('dark-theme');
    document.body.classList.add('light-theme');
    localStorage.setItem('dashboard_theme', 'light');

    // Initialize Tabs Listeners
    setupTabs();

    // Initialize Lucide Icons
    lucide.createIcons();

    // Render & Setup Charts
    updateUI();
    setupCharts();
}

function setupTabs() {
    tabBtnDashboard.addEventListener('click', () => {
        tabBtnDashboard.classList.add('active');
        tabBtnActions.classList.remove('active');
        tabBtnOtherActions.classList.remove('active');

        viewDashboard.classList.remove('hidden');
        viewActions.classList.add('hidden');
        viewOtherActions.classList.add('hidden');

        updateCharts();
        });

    tabBtnActions.addEventListener('click', () => {
        tabBtnActions.classList.add('active');
        tabBtnDashboard.classList.remove('active');
        tabBtnOtherActions.classList.remove('active');

        viewActions.classList.remove('hidden');
        viewDashboard.classList.add('hidden');
        viewOtherActions.classList.add('hidden');

        renderActionTable();
    });

    tabBtnOtherActions.addEventListener('click', () => {
        tabBtnOtherActions.classList.add('active');
        tabBtnDashboard.classList.remove('active');
        tabBtnActions.classList.remove('active');

        viewOtherActions.classList.remove('hidden');
        viewDashboard.classList.add('hidden');
        viewActions.classList.add('hidden');
    });
}

function saveToLocalStorage() {
    localStorage.setItem('floors_dashboard_data', JSON.stringify(floorsData));
    localStorage.setItem('action_plan_data', JSON.stringify(actionsData));
    localStorage.setItem(
    'other_actions_data',
    JSON.stringify(otherActionsData)
);
}

// ==========================================================================
// KPI & METRICS CALCULATIONS
// ==========================================================================
function updateKPIs() {
    const totalFloors = floorsData.length;
    const totalAPs = floorsData.reduce((acc, curr) => acc + parseInt(curr.ap || 0), 0);
    
    // Average progress
    const avgProgress = totalFloors > 0 
        ? Math.round(floorsData.reduce((acc, curr) => acc + parseFloat(curr.avance || 0), 0) / totalFloors) 
        : 0;

    // Total individual offices/rooms (split commas)
    let totalOffices = 0;
    floorsData.forEach(item => {
        if (item.oficinas) {
            const list = item.oficinas.split(',').map(s => s.trim()).filter(s => s.length > 0);
            totalOffices += list.length;
        }
    });

    // Write to DOM
    document.getElementById('kpi-total-floors').textContent = totalFloors;
    document.getElementById('kpi-total-ap').textContent = totalAPs;
    document.getElementById('kpi-avg-progress').textContent = `${avgProgress}%`;
    document.getElementById('kpi-progress-fill').style.width = `${avgProgress}%`;
    document.getElementById('kpi-total-offices').textContent = totalOffices;
}

// ==========================================================================
// TABLE RENDERING & FILTERING
// ==========================================================================
function renderTable() {
    const query = searchInput.value.toLowerCase().trim();
    const statusVal = filterStatus.value;
    
    // Filter data
    const filtered = floorsData.filter(item => {
        const matchesQuery = item.piso.toLowerCase().includes(query) || 
                             item.oficinas.toLowerCase().includes(query);
        const matchesStatus = statusVal === 'todos' || item.estado === statusVal;
        
        return matchesQuery && matchesStatus;
    });

    // Handle Empty Search
    if (filtered.length === 0) {
        tableBody.innerHTML = '';
        noResults.classList.remove('hidden');
    } else {
        noResults.classList.add('hidden');
        
        // Build table HTML
        tableBody.innerHTML = filtered.map(item => {
            // State display badge name
            let stateLabel = 'Bajo';
            if (item.estado === 'moderado') stateLabel = 'Moderado';
            else if (item.estado === 'critico') stateLabel = 'Crítico';

            // Progress bar class by percentage
            let progressClass = 'none';
            if (item.avance === 100) progressClass = 'full';
            else if (item.avance > 0) progressClass = 'partial';

            return `
                <tr class="table-row-item" data-id="${item.id}">
                    <td class="font-semibold">${item.piso}</td>
                    <td class="text-center font-bold">${item.ap}</td>
                    <td class="office-cell">${item.oficinas}</td>
                    <td class="text-center">
                        <span class="status-badge ${item.estado}">
                            <span class="status-circle"></span>
                            ${stateLabel}
                        </span>
                    </td>
                    <td>
                        <div class="progress-container">
                            <div class="progress-track">
                                <div class="progress-bar-fill ${progressClass}" style="width: ${item.avance}%"></div>
                            </div>
                            <span class="progress-text">${item.avance}%</span>
                        </div>
                    </td>
                    <td class="text-center">
                        <div style="display: flex; gap: 0.25rem; justify-content: center;">
                            <button onclick="openEditModal(${item.id})" class="btn-action btn-edit" title="Editar Piso">
                                <i data-lucide="edit-3" style="width: 16px; height: 16px;"></i>
                            </button>
                            <button onclick="deleteFloor(${item.id})" class="btn-action btn-delete" title="Eliminar Piso">
                                <i data-lucide="trash-2" style="width: 16px; height: 16px;"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        }).join('');

        // Re-render Lucide Icons in table
        lucide.createIcons();
    }
}

function updateUI() {
    updateKPIs();
    renderTable();
    updateActionKPIs();
    renderActionTable();
    renderOtherActions();
}

// ==========================================================================
// CHARTS INTEGRATION (Chart.js)
// ==========================================================================
function getChartColors() {
    const isLight = document.body.classList.contains('light-theme');
    return {
        text: isLight ? '#4b5563' : '#9ca3af',
        grid: isLight ? 'rgba(0, 0, 0, 0.05)' : 'rgba(255, 255, 255, 0.05)',
        barBg: 'rgba(59, 130, 246, 0.7)',
        barBorder: 'rgba(59, 130, 246, 1)',
        lineBg: 'rgba(13, 148, 136, 0.2)',
        lineBorder: 'rgba(13, 148, 136, 1)'
    };
}

function setupCharts() {
    const colors = getChartColors();
    
    // Datasets sorted or matching floor list
    const labels = floorsData.map(item => item.piso);
    const apData = floorsData.map(item => item.ap);
    const progressData = floorsData.map(item => item.avance);

    // AP Bar Chart
    const ctxAP = document.getElementById('chart-ap').getContext('2d');
    chartAPInstance = new Chart(ctxAP, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Cantidad de APs',
                data: apData,
                backgroundColor: colors.barBg,
                borderColor: colors.barBorder,
                borderWidth: 1.5,
                borderRadius: 4,
                barPercentage: 0.6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                x: {
                    grid: { display: false },
                    ticks: { color: colors.text, font: { family: 'Outfit' } }
                },
                y: {
                    grid: { color: colors.grid },
                    ticks: { 
                        color: colors.text, 
                        font: { family: 'Outfit' },
                        stepSize: 1
                    },
                    min: 0
                }
            }
        }
    });

    // Progress Line Chart
    const ctxProgress = document.getElementById('chart-progress').getContext('2d');
    chartProgressInstance = new Chart(ctxProgress, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: '% de Avance',
                data: progressData,
                backgroundColor: colors.lineBg,
                borderColor: colors.lineBorder,
                borderWidth: 2.5,
                fill: true,
                tension: 0.35,
                pointBackgroundColor: colors.lineBorder,
                pointBorderWidth: 1,
                pointRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                x: {
                    grid: { display: false },
                    ticks: { color: colors.text, font: { family: 'Outfit' } }
                },
                y: {
                    grid: { color: colors.grid },
                    ticks: { 
                        color: colors.text, 
                        font: { family: 'Outfit' } ,
                        callback: function(value) { return value + '%'; }
                    },
                    min: 0,
                    max: 100
                }
            }
        }
    });
}

function updateCharts() {
    if (!chartAPInstance || !chartProgressInstance) return;

    const labels = floorsData.map(item => item.piso);
    const apData = floorsData.map(item => item.ap);
    const progressData = floorsData.map(item => item.avance);

    // Update AP Chart
    chartAPInstance.data.labels = labels;
    chartAPInstance.data.datasets[0].data = apData;
    
    // Update Progress Chart
    chartProgressInstance.data.labels = labels;
    chartProgressInstance.data.datasets[0].data = progressData;

    // Apply colors based on theme if changed
    const colors = getChartColors();
    [chartAPInstance, chartProgressInstance].forEach(chart => {
        chart.options.scales.x.ticks.color = colors.text;
        chart.options.scales.y.ticks.color = colors.text;
        chart.options.scales.y.grid.color = colors.grid;
    });

    chartAPInstance.data.datasets[0].backgroundColor = colors.barBg;
    chartAPInstance.data.datasets[0].borderColor = colors.barBorder;
    chartProgressInstance.data.datasets[0].backgroundColor = colors.lineBg;
    chartProgressInstance.data.datasets[0].borderColor = colors.lineBorder;
    chartProgressInstance.data.datasets[0].pointBackgroundColor = colors.lineBorder;

    chartAPInstance.update();
    chartProgressInstance.update();
}

// ==========================================================================
// MODAL & CRUD OPERATIONS
// ==========================================================================
function openModal(titleText, editId = null) {
    modalTitle.textContent = titleText;
    floorModal.classList.remove('hidden');

    if (editId) {
        const floor = floorsData.find(item => item.id === editId);
        if (floor) {
            fieldId.value = floor.id;
            fieldPiso.value = floor.piso;
            fieldAp.value = floor.ap;
            fieldOficinas.value = floor.oficinas;
            fieldEstado.value = floor.estado;
            fieldAvance.value = floor.avance;
            labelAvanceVal.textContent = `${floor.avance}%`;
        }
    } else {
        // Reset form for addition
        fieldId.value = '';
        floorForm.reset();
        fieldAvance.value = 0;
        labelAvanceVal.textContent = '0%';
    }
}

function closeModal() {
    floorModal.classList.add('hidden');
}

// Global hook for editing
window.openEditModal = function(id) {
    openModal("Editar Piso", id);
};

// Global hook for deleting
window.deleteFloor = function(id) {
    const floorIndex = floorsData.findIndex(item => item.id === id);
    if (floorIndex === -1) return;

    const floorName = floorsData[floorIndex].piso;
    if (confirm(`¿Estás seguro de eliminar el piso "${floorName}"?`)) {
        floorsData.splice(floorIndex, 1);
        saveToLocalStorage();
        updateUI();
        updateCharts();
        showToast(`Piso "${floorName}" eliminado correctamente.`);
    }
};

// Form submit handler
floorForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const id = fieldId.value;
    const piso = fieldPiso.value.trim();
    const ap = parseInt(fieldAp.value) || 0;
    const oficinas = fieldOficinas.value.trim();
    const estado = fieldEstado.value;
    const avance = parseInt(fieldAvance.value) || 0;

    if (id) {
        // Edit Mode
        const floor = floorsData.find(item => item.id === parseInt(id));
        if (floor) {
            floor.piso = piso;
            floor.ap = ap;
            floor.oficinas = oficinas;
            floor.estado = estado;
            floor.avance = avance;
            showToast(`Piso "${piso}" actualizado con éxito.`);
        }
    } else {
        // Add Mode
        const newId = floorsData.length > 0 ? Math.max(...floorsData.map(item => item.id)) + 1 : 1;
        floorsData.push({ id: newId, piso, ap, oficinas, estado, avance });
        showToast(`Piso "${piso}" agregado con éxito.`);
    }

    saveToLocalStorage();
    updateUI();
    updateCharts();
    closeModal();
});

// Update slider label in real time
fieldAvance.addEventListener('input', (e) => {
    labelAvanceVal.textContent = `${e.target.value}%`;
});



// ==========================================================================
// EVENT LISTENERS & HEADER ACTIONS
// ==========================================================================

// Search & Filtering listeners
searchInput.addEventListener('input', renderTable);
filterStatus.addEventListener('change', renderTable);

// Theme Toggle
themeToggle.addEventListener('click', () => {
    const isLight = document.body.classList.contains('light-theme');
    if (isLight) {
        document.body.classList.remove('light-theme');
        document.body.classList.add('dark-theme');
        localStorage.setItem('dashboard_theme', 'dark');
        showToast('Modo Oscuro activado');
    } else {
        document.body.classList.remove('dark-theme');
        document.body.classList.add('light-theme');
        localStorage.setItem('dashboard_theme', 'light');
        showToast('Modo Claro activado');
    }
    updateCharts();
});

// Action Buttons
btnAddFloor.addEventListener('click', () => openModal("Agregar Nuevo Piso"));
btnModalCancel.addEventListener('click', closeModal);
modalClose.addEventListener('click', closeModal);

// Close modal when clicking outside box
window.addEventListener('click', (e) => {
    if (e.target === floorModal) {
        closeModal();
    }
    if (e.target === actionModal) {
        closeActionModal();
    }
});

// ==========================================================================
// ACTION PLAN LOGIC & EVENT HANDLERS
// ==========================================================================

function updateActionKPIs() {
    const totalActions = actionsData.length;
    const criticoRisk = actionsData.filter(a => a.riesgo === 'critico').length;
    const moderadoRisk = actionsData.filter(a => a.riesgo === 'moderado').length;
    const completadas = actionsData.filter(a => a.estado === 'completado').length;

    document.getElementById('kpi-action-total').textContent = totalActions;
    document.getElementById('kpi-action-critico').textContent = criticoRisk;
    document.getElementById('kpi-action-moderado').textContent = moderadoRisk;
    document.getElementById('kpi-action-completadas').textContent = completadas;
}

function renderActionTable() {
    const query = actionSearchInput.value.toLowerCase().trim();
    const riskVal = actionFilterRisk.value;
    const statusVal = actionFilterStatus.value;

    const filtered = actionsData.filter(item => {
        const matchesQuery = item.piso.toLowerCase().includes(query) ||
                             item.incidencia.toLowerCase().includes(query) ||
                             item.accion.toLowerCase().includes(query);

        const matchesRisk = riskVal === 'todos' || item.riesgo === riskVal;
        const matchesStatus = statusVal === 'todos' || item.estado === statusVal;

        return matchesQuery && matchesRisk && matchesStatus;
    });

    if (filtered.length === 0) {
        actionTableBody.innerHTML = '';
        actionNoResults.classList.remove('hidden');
        return;
    }

    actionNoResults.classList.add('hidden');

    actionTableBody.innerHTML = filtered.map(item => {
        let riskLabel = 'Bajo';
        if (item.riesgo === 'critico') riskLabel = 'Crítico';
        if (item.riesgo === 'moderado') riskLabel = 'Moderado';

        let statusLabel = 'Pendiente';
        if (item.estado === 'en_ejecucion') statusLabel = 'En Ejecución';
        if (item.estado === 'completado') statusLabel = 'Completado';

        return `
            <tr class="table-row-item">
                <td class="font-semibold">${item.piso}</td>

                <td class="text-center">
                    <span class="status-badge ${item.riesgo}">
                        <span class="status-circle"></span>
                        ${riskLabel}
                    </span>
                </td>

                <td>${item.incidencia}</td>

                <td class="office-cell">${item.accion}</td>

                <td class="text-center">
                    ${item.fecha || '-'}
                </td>

                <td class="text-center">
                    <span class="status-badge ${item.estado}">
                        <span class="status-circle"></span>
                        ${statusLabel}
                    </span>
                </td>

                <td class="text-center">
                    <div style="display: flex; gap: 0.25rem; justify-content: center;">
                        <button onclick="openEditActionModal(${item.id})" class="btn-action btn-edit" title="Editar Acción">
                            <i data-lucide="edit-3" style="width: 16px; height: 16px;"></i>
                        </button>
                        <button onclick="deleteAction(${item.id})" class="btn-action btn-delete" title="Eliminar Acción">
                            <i data-lucide="trash-2" style="width: 16px; height: 16px;"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');

    lucide.createIcons();
 }


// Modal Toggle for Action Plan
function openActionModal(titleText, editId = null) {
    actionModalTitle.textContent = titleText;
    actionModal.classList.remove('hidden');

    // Populate floors select dropdown dynamically from current floorsData
    actionFieldPiso.innerHTML = floorsData.map(f => `
        <option value="${f.piso}">${f.piso} - ${f.oficinas.substring(0, 40)}...</option>
    `).join('');

    if (editId) {
        const actionItem = actionsData.find(item => item.id === editId);
        if (actionItem) {
            actionFieldId.value = actionItem.id;
            actionFieldPiso.value = actionItem.piso;
            actionFieldRiesgo.value = actionItem.riesgo;
            actionFieldIncidencia.value = actionItem.incidencia;
            actionFieldAccion.value = actionItem.accion;
            actionFieldFecha.value = actionItem.fecha || '';
            actionFieldEstado.value = actionItem.estado;
        }
    } else {
        actionFieldId.value = '';
        actionForm.reset();
    }
}

function closeActionModal() {
    actionModal.classList.add('hidden');
}

// Global hooks for Action Plan table actions
window.openEditActionModal = function(id) {
    openActionModal("Editar Acción de Mitigación", id);
};

window.deleteAction = function(id) {
    const actionIndex = actionsData.findIndex(item => item.id === id);
    if (actionIndex === -1) return;

    const floorName = actionsData[actionIndex].piso;
    if (confirm(`¿Estás seguro de eliminar esta acción de mitigación para el piso "${floorName}"?`)) {
        actionsData.splice(actionIndex, 1);
        saveToLocalStorage();
        updateUI();
        showToast("Acción de mitigación eliminada.");
    }
};

// Form submit for Actions
actionForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const id = actionFieldId.value;
    const piso = actionFieldPiso.value;
    const riesgo = actionFieldRiesgo.value;
    const incidencia = actionFieldIncidencia.value.trim();
    const accion = actionFieldAccion.value.trim();
    const fecha = actionFieldFecha.value;
    const estado = actionFieldEstado.value;

    if (id) {
        // Edit Action
        const actionItem = actionsData.find(item => item.id === parseInt(id));
        if (actionItem) {
            actionItem.piso = piso;
            actionItem.riesgo = riesgo;
            actionItem.incidencia = incidencia;
            actionItem.accion = accion;
            actionItem.fecha = fecha;
            actionItem.estado = estado;
            showToast(`Acción actualizada para el piso ${piso}.`);
        }
    } else {
        // Create Action
        const newId = actionsData.length > 0 ? Math.max(...actionsData.map(item => item.id)) + 1 : 1;
        actionsData.push({ id: newId, piso, riesgo, incidencia, accion, fecha, estado });
        showToast(`Nueva acción agregada al piso ${piso}.`);
    }

    saveToLocalStorage();
    updateUI();
    closeActionModal();
});

// Action Toolbar events
actionSearchInput.addEventListener('input', renderActionTable);
actionFilterRisk.addEventListener('change', renderActionTable);
actionFilterStatus.addEventListener('change', renderActionTable);
btnAddAction.addEventListener('click', () => openActionModal("Nueva Acción de Mitigación"));
btnActionCancel.addEventListener('click', closeActionModal);
actionModalClose.addEventListener('click', closeActionModal);


// ==========================================================================
// UNIFIED CONTROL BUTTONS (EXPORT & RESET FOR BOTH DATASETS)
// ==========================================================================

// Reset datasets
btnReset.addEventListener('click', () => {
    if (confirm('¿Deseas restablecer los datos al estado original? Esto borrará tus cambios locales de pisos y plan de acción.')) {
        floorsData = JSON.parse(JSON.stringify(defaultData)); 
        actionsData = JSON.parse(JSON.stringify(defaultActions));
        saveToLocalStorage();
        updateUI();
        updateCharts();
        showToast('Todos los datos han sido restablecidos.');
    }
});

// Export combined JSON Data
btnExport.addEventListener('click', () => {
    const combinedData = {
        floors: floorsData,
        actions: actionsData
    };
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(combinedData, null, 4));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    
    // Format timestamp
    const date = new Date();
    const dateString = date.toISOString().slice(0,10);
    downloadAnchor.setAttribute("download", `dashboard_mitigacion_conectividad_${dateString}.json`);
    
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast('Datos combinados exportados en formato JSON.');
});

// Import combined JSON Data
btnImport.addEventListener('click', () => {
    importFileInput.click();
});

importFileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(event) {
        try {
            const imported = JSON.parse(event.target.result);
            if (imported && Array.isArray(imported.floors) && Array.isArray(imported.actions)) {
                floorsData = imported.floors;
                actionsData = imported.actions;
                saveToLocalStorage();
                updateUI();
                updateCharts();
                showToast('Datos importados y guardados con éxito.');
            } else {
                showToast('Formato de archivo inválido.');
            }
        } catch (err) {
            showToast('Error al leer el archivo JSON.');
        }
    };
    reader.readAsText(file);
    e.target.value = ''; // Reset input
});

// Initialize on load
window.addEventListener('DOMContentLoaded', initApp);

const btnAddOtherAction = document.getElementById("btn-add-other-action");

if (btnAddOtherAction) {
    btnAddOtherAction.addEventListener("click", () => {

        const accion = prompt("Ingrese la nueva acción:");

        if (!accion || accion.trim() === "") return;

        const tbody = document.getElementById("other-actions-body");

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${accion}</td>
            <td class="text-center">
                <button class="btn-icon delete-btn">🗑️</button>
            </td>
        `;

        row.querySelector(".delete-btn").addEventListener("click", () => {
            row.remove();
        });

        tbody.appendChild(row);

    });
}

function renderOtherActions() {
    const tbody = document.getElementById("other-actions-body");

    if (!tbody) return;

    tbody.innerHTML = otherActionsData.map(item => `
        <tr>
            <td class="office-cell">${item.accion}</td>
            <td class="text-center">
                <button onclick="deleteOtherAction(${item.id})" class="btn-action btn-delete">
                    🗑️
                </button>
            </td>
        </tr>
    `).join("");
}