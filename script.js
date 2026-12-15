// ==================================
// DISPLAY CURRENT TIME
// ==================================

function updateClock() {

    const now = new Date();

    document.getElementById("clock").textContent =
        now.toLocaleTimeString();

}

setInterval(updateClock, 1000);
updateClock();


// ==================================
// ACTIVITY LOGS
// ==================================

function addLog(type, message, color) {

    const logList = document.getElementById("log-list");

    const item = document.createElement("div");

    item.className = "log-item";

    const time = new Date().toLocaleTimeString();

    const timeElement = document.createElement("span");

    timeElement.className = "log-time";
    timeElement.textContent = time;

    const messageElement = document.createElement("span");

    messageElement.className = color;
    messageElement.textContent = type + ": " + message;

    item.appendChild(timeElement);
    item.appendChild(messageElement);

    logList.prepend(item);

}


// ==================================
// INCIDENT MANAGEMENT
// ==================================

let incidentCounter = 0;

let activeIncident = null;

let totalIncidents = 0;
let resolvedIncidents = 0;


// UPDATE INCIDENT COUNTERS

function updateIncidentCounters() {

    document.getElementById("incident-count").textContent =
        totalIncidents;

    document.getElementById("active-incidents").textContent =
        activeIncident ? 1 : 0;

    document.getElementById("resolved-incidents").textContent =
        resolvedIncidents;

}


// FORMAT TIME

function getCurrentTime() {

    return new Date().toLocaleTimeString();

}


// CREATE INCIDENT

function createIncident() {

    if (activeIncident) {

        alert("An active incident already exists. Restore the link first.");

        return;

    }

    incidentCounter++;
    totalIncidents++;

    const incidentID =
        "NS-" + String(incidentCounter).padStart(4, "0");

    const time = getCurrentTime();

    activeIncident = {

        id: incidentID,
        event: "Router Link Failure",
        link: "R1 ↔ R0",
        time: time,
        status: "ACTIVE"

    };


    // UPDATE INCIDENT BADGE

    const badge = document.getElementById("incident-badge");

    badge.textContent = "● ACTIVE INCIDENT";

    badge.classList.add("active-incident");


    // SHOW INCIDENT DETAILS

    document.getElementById("no-incident")
        .classList.add("hidden");

    document.getElementById("incident-details")
        .classList.remove("hidden");


    // INCIDENT INFORMATION

    document.getElementById("incident-id").textContent =
        incidentID;

    document.getElementById("incident-severity").textContent =
        "HIGH";

    document.getElementById("failure-type").textContent =
        "Router-to-Router Link Failure";

    document.getElementById("affected-link").textContent =
        "R1 ↔ R0";

    document.getElementById("affected-departments").textContent =
        "Administration & Faculty";

    document.getElementById("detection-time").textContent =
        time;

    document.getElementById("failure-cause").textContent =
        "Simulated link interruption";

    document.getElementById("incident-status").textContent =
        "INVESTIGATING";

    document.getElementById("incident-status").className =
        "yellow-text";


    // DIAGNOSTIC ANALYSIS

    document.getElementById("diagnostic-message").textContent =

        "The direct connection between Administration Router R1 and Faculty Router R0 has been marked unavailable in this dashboard demonstration. The alternate connection through Router R2 remains available. OSPF can recalculate the route and maintain communication using the alternate path.";


    // HIDE RESOLUTION MESSAGE

    document.getElementById("resolution-message")
        .classList.add("hidden");


    // INCIDENT HISTORY

    addIncidentHistory(
        incidentID,
        "Link Failure",
        "R1 ↔ R0",
        time,
        "ACTIVE"
    );


    // UPDATE COUNTERS

    updateIncidentCounters();


    // ACTIVITY LOG

    addLog(
        "INCIDENT",
        incidentID + " created. Administration-Faculty link failure simulated.",
        "yellow-text"
    );

}


// ==================================
// INCIDENT HISTORY
// ==================================

function addIncidentHistory(id, event, link, time, status) {

    const history = document.getElementById("incident-history");

    const emptyRow = document.getElementById("empty-history");

    if (emptyRow) {
        emptyRow.remove();
    }

    const row = document.createElement("tr");

    row.id = "history-" + id;

    const statusClass =
        status === "ACTIVE" ? "blocked" : "allowed";

    row.innerHTML = `
        <td>${id}</td>
        <td>${event}</td>
        <td>${link}</td>
        <td>${time}</td>
        <td>
            <span class="${statusClass}">${status}</span>
        </td>
    `;

    history.prepend(row);

}


// UPDATE HISTORY STATUS

function updateHistoryStatus(id) {

    const row = document.getElementById("history-" + id);

    if (!row) return;

    const statusCell = row.querySelector("td:last-child");

    statusCell.innerHTML =
        '<span class="allowed">RESOLVED</span>';

}


// ==================================
// SIMULATE LINK FAILURE
// ==================================

function simulateFailure() {

    const status = document.getElementById("recovery-status");

    if (activeIncident) {

        alert("A failure incident is already active. Restore the link before creating another incident.");

        return;

    }

    status.textContent =
        "● PRIMARY LINK FAILED | ALTERNATE PATH AVAILABLE";

    status.className = "yellow-text";

    createIncident();

    // UPDATE PERFORMANCE DASHBOARD

    updatePerformanceMonitoring();

}


// ==================================
// RESTORE LINK
// ==================================

function restoreLink() {

    const status = document.getElementById("recovery-status");

    if (!activeIncident) {

        alert("There is no active incident to resolve.");

        return;

    }

    const resolvedID = activeIncident.id;

    status.textContent =
        "● PRIMARY LINK: RESTORED";

    status.className = "green-text";


    // UPDATE INCIDENT STATUS

    document.getElementById("incident-status").textContent =
        "RESOLVED";

    document.getElementById("incident-status").className =
        "green-text";


    // UPDATE INCIDENT BADGE

    const badge = document.getElementById("incident-badge");

    badge.textContent = "● INCIDENT RESOLVED";

    badge.classList.remove("active-incident");


    // UPDATE DIAGNOSTIC MESSAGE

    document.getElementById("diagnostic-message").textContent =

        "The Administration-Faculty link has been marked as restored in the dashboard demonstration. In the actual Packet Tracer setup, the router interface was restored using the no shutdown command.";


    // SHOW RESOLUTION MESSAGE

    document.getElementById("resolution-message")
        .classList.remove("hidden");


    // UPDATE HISTORY

    updateHistoryStatus(resolvedID);


    // UPDATE COUNTERS

    resolvedIncidents++;

    activeIncident = null;

    updateIncidentCounters();


    // ACTIVITY LOG

    addLog(
        "RECOVERY",
        resolvedID + " resolved. Primary link marked as restored.",
        "green-text"
    );


    // UPDATE PERFORMANCE DASHBOARD

    updatePerformanceMonitoring();

}


// ==================================
// CLEAR ACTIVITY LOGS
// ==================================

function clearLogs() {

    document.getElementById("log-list").innerHTML = "";

    addLog(
        "SYSTEM",
        "Activity logs cleared.",
        "green-text"
    );

}


// ==================================
// NAVIGATION HIGHLIGHT
// ==================================

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {

    link.addEventListener("click", function () {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});


// ==================================
// INTERACTIVE DEVICE INFORMATION
// ==================================

// POPUP ELEMENTS

const deviceModal = document.getElementById("deviceModal");

const deviceTitle = document.getElementById("deviceTitle");

const deviceDetails = document.getElementById("deviceDetails");

const closeModal = document.getElementById("closeModal");


// ROUTER INFORMATION

const routerData = {

    "R0": {
        name: "Faculty Router",
        ip: "192.168.30.1",
        department: "Faculty",
        neighbors: "R1 and R2",
        protocol: "OSPF",
        network: "192.168.30.0/24"
    },

    "R1": {
        name: "Administration Router",
        ip: "192.168.10.1",
        department: "Administration",
        neighbors: "R0 and R2",
        protocol: "OSPF",
        network: "192.168.10.0/24"
    },

    "R2": {
        name: "Computer Lab Router",
        ip: "192.168.20.1",
        department: "Computer Lab",
        neighbors: "R0 and R1",
        protocol: "OSPF",
        network: "192.168.20.0/24"
    }

};


// OPEN DEVICE POPUP

function openDevicePopup(title, details) {

    deviceTitle.textContent = title;

    deviceDetails.innerHTML = details;

    deviceModal.style.display = "flex";

}


// CLICK ROUTERS

document.querySelectorAll(".packet-router").forEach(router => {

    router.addEventListener("click", function () {

        const routerID = this.querySelector(".router-icon")
            .textContent.trim();

        const data = routerData[routerID];

        if (!data) return;

        openDevicePopup(data.name, `

            <p><strong>Router ID:</strong> ${routerID}</p>

            <p><strong>Department:</strong> ${data.department}</p>

            <p><strong>Gateway IP:</strong> ${data.ip}</p>

            <p><strong>Network:</strong> ${data.network}</p>

            <p><strong>Routing Protocol:</strong> ${data.protocol}</p>

            <p><strong>OSPF Neighbors:</strong> ${data.neighbors}</p>

            <p class="green-text">● Configured in simulation</p>

        `);

    });

});


// CLICK PCS

document.querySelectorAll(".pc-node").forEach(pc => {

    pc.addEventListener("click", function () {

        const name = this.querySelector("h4").textContent.trim();

        const ip = this.querySelector("p").textContent.trim();

        let department = "";
        let gateway = "";
        let network = "";

        if (name.includes("Faculty")) {

            department = "Faculty";
            gateway = "192.168.30.1";
            network = "192.168.30.0/24";

        } else if (name.includes("ADMIN")) {

            department = "Administration";
            gateway = "192.168.10.1";
            network = "192.168.10.0/24";

        } else {

            department = "Computer Lab";
            gateway = "192.168.20.1";
            network = "192.168.20.0/24";

        }

        openDevicePopup(name, `

            <p><strong>Device Type:</strong> End User PC</p>

            <p><strong>Department:</strong> ${department}</p>

            <p><strong>IP Address:</strong> ${ip}</p>

            <p><strong>Default Gateway:</strong> ${gateway}</p>

            <p><strong>Network:</strong> ${network}</p>

            <p><strong>Connection:</strong> Department LAN</p>

            <p class="green-text">● Represented as online in demo</p>

        `);

    });

});


// CLOSE POPUP USING X BUTTON

closeModal.addEventListener("click", function () {

    deviceModal.style.display = "none";

});


// CLOSE POPUP BY CLICKING OUTSIDE

deviceModal.addEventListener("click", function (event) {

    if (event.target === deviceModal) {

        deviceModal.style.display = "none";

    }

});


// CLOSE POPUP USING ESCAPE KEY

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        deviceModal.style.display = "none";

    }

});


// ==================================
// NETWORK PERFORMANCE MONITORING
// ==================================

// SIMULATED RESPONSE TIME HISTORY

let responseHistory = [18, 22, 20, 25, 21, 23, 18];


// UPDATE PERFORMANCE DASHBOARD

function updatePerformanceMonitoring() {

    const failedLink = activeIncident !== null;


    // SIMULATED RESPONSE TIME

    let responseTime;

    if (failedLink) {

        responseTime = Math.floor(Math.random() * 15) + 30;

    } else {

        responseTime = Math.floor(Math.random() * 15) + 15;

    }

    document.getElementById("response-time").textContent =
        responseTime + " ms";


    // ROUTER STATUS

    // All routers remain online because only one link fails.

    document.getElementById("active-routers").textContent =
        "3 / 3";

    document.getElementById("r0-health").textContent =
        "● ONLINE";

    document.getElementById("r1-health").textContent =
        "● ONLINE";

    document.getElementById("r2-health").textContent =
        "● ONLINE";


    // LINK AVAILABILITY

    const primaryLink = document.getElementById("link-r0-r1");

    primaryLink.textContent =
        failedLink ? "● FAILED" : "● ACTIVE";

    primaryLink.className =
        failedLink ? "red-text" : "green-text";


    document.getElementById("link-r0-r2").textContent =
        "● ACTIVE";

    document.getElementById("link-r0-r2").className =
        "green-text";


    document.getElementById("link-r1-r2").textContent =
        "● ACTIVE";

    document.getElementById("link-r1-r2").className =
        "green-text";


    // NETWORK AVAILABILITY

    // Two out of three inter-router links remain active.

    document.getElementById("availability").textContent =
        failedLink ? "67%" : "100%";


    // ILLUSTRATIVE UPTIME

    document.getElementById("uptime").textContent =
        failedLink ? "99.8%" : "99.9%";


    // UPDATE RESPONSE HISTORY

    responseHistory.push(responseTime);

    if (responseHistory.length > 7) {

        responseHistory.shift();

    }

    updatePerformanceChart();

}


// ==================================
// PERFORMANCE GRAPH
// ==================================

function updatePerformanceChart() {

    const chart =
        document.getElementById("performance-chart");

    chart.innerHTML = "";

    responseHistory.forEach(value => {

        const bar = document.createElement("div");

        bar.className = "chart-bar";

        const height = Math.min(value * 2, 100);

        bar.style.height = height + "%";

        const label = document.createElement("span");

        label.textContent = value;

        bar.appendChild(label);

        chart.appendChild(bar);

    });

}


// ==================================
// AUTOMATIC PERFORMANCE UPDATES
// ==================================

updatePerformanceMonitoring();

setInterval(updatePerformanceMonitoring, 3000);


// ==================================
// INITIALIZE INCIDENT COUNTERS
// ==================================

updateIncidentCounters();