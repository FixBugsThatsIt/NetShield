// ========================================
// NETSHIELD - DASHBOARD JAVASCRIPT
// ========================================


// ========================================
// 1. CLOCK
// ========================================

function updateClock() {

    const now = new Date();

    document.getElementById("clock").textContent =
        now.toLocaleTimeString();

}

setInterval(updateClock, 1000);

updateClock();


// ========================================
// 2. DEVICE INFORMATION
// ========================================

const devices = {

    R0: {
        name: "Router0 - Faculty",
        ip: "192.168.30.1",
        department: "Faculty",
        connected: "Faculty PC1, Faculty PC2"
    },

    R1: {
        name: "Router1 - Administration",
        ip: "192.168.10.1",
        department: "Administration",
        connected: "Admin PC1, Admin PC2"
    },

    R2: {
        name: "Router2 - Computer Lab",
        ip: "192.168.20.1",
        department: "Computer Lab",
        connected: "Lab PC1, Lab PC2"
    },

    PC1: {
        name: "Faculty PC1",
        ip: "192.168.30.2",
        department: "Faculty",
        connected: "Router0"
    },

    PC2: {
        name: "Faculty PC2",
        ip: "192.168.30.3",
        department: "Faculty",
        connected: "Router0"
    },

    PC3: {
        name: "Admin PC1",
        ip: "192.168.10.2",
        department: "Administration",
        connected: "Router1"
    },

    PC4: {
        name: "Admin PC2",
        ip: "192.168.10.3",
        department: "Administration",
        connected: "Router1"
    },

    PC5: {
        name: "Lab PC1",
        ip: "192.168.20.2",
        department: "Computer Lab",
        connected: "Router2"
    },

    PC6: {
        name: "Lab PC2",
        ip: "192.168.20.3",
        department: "Computer Lab",
        connected: "Router2"
    }

};


function showDevice(id) {

    const device = devices[id];

    document.getElementById("deviceName").textContent =
        device.name;

    document.getElementById("deviceDetails").innerHTML =

        "IP Address: " + device.ip +
        "<br>Department: " + device.department +
        "<br>Connected To: " + device.connected;

    document.getElementById("deviceModal").style.display =
        "flex";

    addLog("DEVICE", device.name + " details viewed.");

}


function closeDevice() {

    document.getElementById("deviceModal").style.display =
        "none";

}


window.onclick = function(event) {

    const modal = document.getElementById("deviceModal");

    if (event.target === modal) {
        closeDevice();
    }

};


// ========================================
// 3. NETWORK LINK STATES
// ========================================

const links = {

    "R0-R1": {
        name: "R0 ↔ R1",
        status: "ACTIVE",
        element: "link-r0-r1"
    },

    "R0-R2": {
        name: "R0 ↔ R2",
        status: "ACTIVE",
        element: "link-r0-r2"
    },

    "R1-R2": {
        name: "R1 ↔ R2",
        status: "RESTRICTED",
        element: "link-r1-r2"
    }

};


// ========================================
// 4. ACTIVITY LOGS
// ========================================

function addLog(type, message) {

    const logs = document.getElementById("activityLogs");

    const entry = document.createElement("div");

    entry.className = "log-entry";

    const time = new Date().toLocaleTimeString();

    const timeSpan = document.createElement("span");
    timeSpan.className = "log-time";
    timeSpan.textContent = "[" + time + "]";

    const messageSpan = document.createElement("span");
    messageSpan.textContent = type + " : " + message;

    entry.appendChild(timeSpan);
    entry.appendChild(messageSpan);

    logs.prepend(entry);

}


function clearLogs() {

    document.getElementById("activityLogs").innerHTML = "";

    addLog("SYSTEM", "Activity logs cleared.");

}


// ========================================
// 5. INCIDENT MANAGEMENT
// ========================================

let incidentCounter = 0;

let incidents = [];

let activeIncidents = {};


function createIncident(linkId) {

    incidentCounter++;

    const incident = {

        id: "NS-" + String(incidentCounter).padStart(4, "0"),

        link: linkId,

        time: new Date().toLocaleTimeString(),

        status: "OPEN"

    };

    incidents.push(incident);

    activeIncidents[linkId] = incident;

    addLog(
        "INCIDENT",
        incident.id + " created for " + links[linkId].name
    );

    updateIncidentTable();

    updateCounters();

}


// ========================================
// 6. UPDATE INCIDENT TABLE
// ========================================

function updateIncidentTable() {

    const table = document.getElementById("incidentTable");

    table.innerHTML = "";

    if (incidents.length === 0) {

        table.innerHTML =
            '<tr><td colspan="4">No incidents recorded.</td></tr>';

        return;

    }

    incidents.forEach(function(incident) {

        const row = document.createElement("tr");

        const values = [
            incident.id,
            links[incident.link].name,
            incident.time,
            incident.status
        ];

        values.forEach(function(value) {

            const cell = document.createElement("td");

            cell.textContent = value;

            if (value === "OPEN") {
                cell.className = "red";
            }

            if (value === "RESOLVED") {
                cell.className = "green";
            }

            row.appendChild(cell);

        });

        table.appendChild(row);

    });

}


// ========================================
// 7. INCIDENT COUNTERS
// ========================================

function updateCounters() {

    const total = incidents.length;

    const open = incidents.filter(
        incident => incident.status === "OPEN"
    ).length;

    const resolved = incidents.filter(
        incident => incident.status === "RESOLVED"
    ).length;

    document.getElementById("totalIncidents").textContent =
        total;

    document.getElementById("openIncidents").textContent =
        open;

    document.getElementById("resolvedIncidents").textContent =
        resolved;

    document.getElementById("activeIncidents").textContent =
        open;

}


// ========================================
// 8. UPDATE LINK VISUAL
// ========================================

function updateLinkVisual(linkId) {

    const link = links[linkId];

    const element = document.getElementById(link.element);

    element.classList.remove(
        "active-link",
        "failed-link",
        "restricted-link"
    );

    if (link.status === "FAILED") {

        element.classList.add("failed-link");

    }

    else if (link.status === "RESTRICTED") {

        element.classList.add("restricted-link");

    }

    else {

        element.classList.add("active-link");

    }

}


// ========================================
// 9. SELECTED LINK STATUS
// ========================================

function updateSelectedLinkStatus() {

    const selected =
        document.getElementById("linkSelector").value;

    const status = links[selected].status;

    const display =
        document.getElementById("selectedLinkStatus");

    display.textContent =
        links[selected].name + " : " + status;

    display.style.color =
        status === "FAILED" ? "#ff5368" :
        status === "RESTRICTED" ? "#ffad4d" :
        "#16d99b";

}


// ========================================
// 10. SIMULATE FAILURE
// ========================================

function simulateFailure() {

    const selected =
        document.getElementById("linkSelector").value;

    const link = links[selected];

    if (link.status === "FAILED") {

        alert("This link is already failed!");

        return;

    }

    link.status = "FAILED";

    updateLinkVisual(selected);

    createIncident(selected);

    addLog(
        "FAILURE",
        link.name + " link failure simulated."
    );

    updateSelectedLinkStatus();

    updateNetworkOverview();

    updatePerformanceMonitoring();

}


// ========================================
// 11. RESTORE LINK
// ========================================

function restoreLink() {

    const selected =
        document.getElementById("linkSelector").value;

    const link = links[selected];

    if (link.status !== "FAILED") {

        alert("This link is not currently failed!");

        return;

    }

    // R1-R2 returns to RESTRICTED.
    // Other links return to ACTIVE.

    link.status =
        selected === "R1-R2" ? "RESTRICTED" : "ACTIVE";

    updateLinkVisual(selected);

    if (activeIncidents[selected]) {

        activeIncidents[selected].status = "RESOLVED";

        delete activeIncidents[selected];

    }

    addLog(
        "RECOVERY",
        link.name + " link restored in dashboard simulation."
    );

    updateIncidentTable();

    updateCounters();

    updateSelectedLinkStatus();

    updateNetworkOverview();

    updatePerformanceMonitoring();

}


// ========================================
// 12. NETWORK OVERVIEW
// ========================================

function updateNetworkOverview() {

    let active = 0;

    Object.values(links).forEach(function(link) {

        if (link.status === "ACTIVE") {
            active++;
        }

    });

    document.getElementById("activeLinks").textContent =
        active;

}


// ========================================
// 13. PERFORMANCE MONITORING
// ========================================

function updatePerformanceMonitoring() {

    const failedCount = Object.values(links).filter(
        link => link.status === "FAILED"
    ).length;

    let response = 18 + Math.floor(Math.random() * 12);

    if (failedCount > 0) {
        response += 15 * failedCount;
    }

    let availability =
        failedCount === 0 ? 100 : 100 - failedCount * 15;

    document.getElementById("responseTime").textContent =
        response + " ms";

    document.getElementById("availability").textContent =
        availability + "%";

    document.getElementById("routerHealth").textContent =
        "3/3";

    addChartBar(response);

}


// ========================================
// 14. PERFORMANCE CHART
// ========================================

function addChartBar(value) {

    const chart = document.getElementById("responseChart");

    const bar = document.createElement("div");

    bar.className = "bar";

    bar.style.height =
        Math.min(value * 2, 100) + "%";

    bar.title = value + " ms";

    chart.appendChild(bar);

    if (chart.children.length > 12) {
        chart.removeChild(chart.firstChild);
    }

}


// ========================================
// 15. LINK SELECTION
// ========================================

document.getElementById("linkSelector")
    .addEventListener("change", function() {

        updateSelectedLinkStatus();

    });


// ========================================
// 16. INITIALIZATION
// ========================================

function initializeDashboard() {

    Object.keys(links).forEach(function(linkId) {

        updateLinkVisual(linkId);

    });

    updateNetworkOverview();

    updateCounters();

    updateIncidentTable();

    updateSelectedLinkStatus();

    addLog(
        "SYSTEM",
        "NetShield dashboard initialized successfully."
    );

    addLog(
        "OSPF",
        "OSPF monitoring demonstration initialized."
    );

    updatePerformanceMonitoring();

}


initializeDashboard();


// Refresh simulated performance values every 5 seconds.

setInterval(function() {

    updatePerformanceMonitoring();

}, 5000);