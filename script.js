// ==================================
// DISPLAY CURRENT TIME
// ==================================

function updateClock() {
    const clock = document.getElementById("clock");

    if (clock) {
        clock.textContent = new Date().toLocaleTimeString();
    }
}

setInterval(updateClock, 1000);
updateClock();


// ==================================
// ACTIVITY LOGS
// ==================================

function addLog(type, message, color = "green-text") {
    const logList = document.getElementById("log-list");

    if (!logList) return;

    const item = document.createElement("div");
    item.className = "log-item";

    const timeElement = document.createElement("span");
    timeElement.className = "log-time";
    timeElement.textContent = new Date().toLocaleTimeString();

    const messageElement = document.createElement("span");
    messageElement.className = color;
    messageElement.textContent = type + ": " + message;

    item.append(timeElement, messageElement);
    logList.prepend(item);
}


// ==================================
// INCIDENT MANAGEMENT
// ==================================

let incidentCounter = 0;
let activeIncident = null;
let totalIncidents = 0;
let resolvedIncidents = 0;

let failedLinks = {
    "R1-R0": false,
    "R0-R2": false,
    "R1-R2": false
};

const linkInformation = {
    "R1-R0": {
        name: "R1 ↔ R0",
        departments: "Administration & Faculty"
    },

    "R0-R2": {
        name: "R0 ↔ R2",
        departments: "Faculty & Computer Lab"
    },

    "R1-R2": {
        name: "R1 ↔ R2",
        departments: "Administration & Computer Lab"
    }
};


// ==================================
// INCIDENT COUNTERS
// ==================================

function updateIncidentCounters() {

    document.getElementById("incident-count").textContent =
        totalIncidents;

    document.getElementById("active-incidents").textContent =
        activeIncident ? 1 : 0;

    document.getElementById("resolved-incidents").textContent =
        resolvedIncidents;
}


function getCurrentTime() {
    return new Date().toLocaleTimeString();
}


// ==================================
// TOPOLOGY LINK STATUS
// ==================================

function updateTopologyLink(linkID) {

    if (linkID !== "R1-R2") return;

    const line =
        document.getElementById("topology-link-r1-r2");

    if (!line) return;

    if (failedLinks[linkID]) {

        line.style.stroke = "#ff4545";
        line.style.strokeWidth = "5";
        line.style.strokeDasharray = "10 8";

    } else {

        line.style.stroke = "";
        line.style.strokeWidth = "";
        line.style.strokeDasharray = "";

        line.classList.add("restricted-link");
    }
}


// ==================================
// CREATE INCIDENT
// ==================================

function createIncident(linkID) {

    if (activeIncident) {
        alert("An active incident already exists. Restore the link first.");
        return;
    }

    incidentCounter++;
    totalIncidents++;

    const incidentID =
        "NS-" + String(incidentCounter).padStart(4, "0");

    const time = getCurrentTime();

    const information = linkInformation[linkID];

    activeIncident = {
        id: incidentID,
        event: "Router Link Failure",
        link: information.name,
        linkID: linkID,
        time: time,
        status: "ACTIVE"
    };


    document.getElementById("incident-badge").textContent =
        "● ACTIVE INCIDENT";

    document.getElementById("incident-badge")
        .classList.add("active-incident");

    document.getElementById("no-incident")
        .classList.add("hidden");

    document.getElementById("incident-details")
        .classList.remove("hidden");


    document.getElementById("incident-id").textContent =
        incidentID;

    document.getElementById("incident-severity").textContent =
        "HIGH";

    document.getElementById("failure-type").textContent =
        "Router-to-Router Link Failure";

    document.getElementById("affected-link").textContent =
        information.name;

    document.getElementById("affected-departments").textContent =
        information.departments;

    document.getElementById("detection-time").textContent =
        time;

    document.getElementById("failure-cause").textContent =
        "Simulated link interruption";

    document.getElementById("incident-status").textContent =
        "INVESTIGATING";

    document.getElementById("incident-status").className =
        "yellow-text";


    let diagnostic = "";

    if (linkID === "R1-R2") {

        diagnostic =
            "The Administration–Computer Lab connection (10.0.23.0/30) has been marked as failed in this dashboard demonstration. R1 and R2 can potentially communicate through R0 if the remaining links and routing are operational.";

    } else if (linkID === "R0-R2") {

        diagnostic =
            "The Faculty–Computer Lab connection has been marked as failed. Communication may use the R0–R1–R2 path if forwarding is permitted.";

    } else {

        diagnostic =
            "The Administration–Faculty connection has been marked as failed. Communication may use the R1–R2–R0 path only if R1–R2 forwarding is permitted.";
    }

    document.getElementById("diagnostic-message").textContent =
        diagnostic;

    document.getElementById("resolution-message")
        .classList.add("hidden");


    addIncidentHistory(
        incidentID,
        "Link Failure",
        information.name,
        time,
        "ACTIVE"
    );

    updateIncidentCounters();

    addLog(
        "INCIDENT",
        incidentID + " created. " +
        information.name + " link failure simulated.",
        "yellow-text"
    );
}


// ==================================
// INCIDENT HISTORY
// ==================================

function addIncidentHistory(id, event, link, time, status) {

    const history =
        document.getElementById("incident-history");

    const emptyRow =
        document.getElementById("empty-history");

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
        <td><span class="${statusClass}">${status}</span></td>
    `;

    history.prepend(row);
}


function updateHistoryStatus(id) {

    const row =
        document.getElementById("history-" + id);

    if (!row) return;

    row.querySelector("td:last-child").innerHTML =
        '<span class="allowed">RESOLVED</span>';
}


// ==================================
// FAILURE SIMULATION
// ==================================

function simulateFailure() {

    if (activeIncident) {
        alert("An incident is already active. Restore the link first.");
        return;
    }

    const choice = prompt(
        "SELECT ROUTER LINK TO TEST:\n\n" +
        "1 - R1 ↔ R0 (Administration - Faculty)\n" +
        "2 - R0 ↔ R2 (Faculty - Computer Lab)\n" +
        "3 - R1 ↔ R2 (Administration - Computer Lab)\n\n" +
        "Enter 1, 2 or 3:"
    );

    if (choice === null) return;

    const selectedLinks = {
        "1": "R1-R0",
        "2": "R0-R2",
        "3": "R1-R2"
    };

    const selectedLink = selectedLinks[choice.trim()];

    if (!selectedLink) {
        alert("Invalid selection. Please enter 1, 2 or 3.");
        return;
    }

    failedLinks[selectedLink] = true;

    updateTopologyLink(selectedLink);

    const information = linkInformation[selectedLink];

    const status =
        document.getElementById("recovery-status");

    status.textContent =
        "● " + information.name + " LINK FAILED";

    status.className = "red-text";

    createIncident(selectedLink);

    updatePerformanceMonitoring();
}


// ==================================
// RESTORE LINK
// ==================================

function restoreLink() {

    if (!activeIncident) {
        alert("There is no active incident to resolve.");
        return;
    }

    const resolvedID = activeIncident.id;
    const linkID = activeIncident.linkID;

    const information = linkInformation[linkID];

    failedLinks[linkID] = false;

    updateTopologyLink(linkID);

    const status =
        document.getElementById("recovery-status");

    status.textContent =
        "● " + information.name + " LINK RESTORED";

    status.className = "green-text";


    document.getElementById("incident-status").textContent =
        "RESOLVED";

    document.getElementById("incident-status").className =
        "green-text";


    const badge =
        document.getElementById("incident-badge");

    badge.textContent = "● INCIDENT RESOLVED";

    badge.classList.remove("active-incident");


    document.getElementById("diagnostic-message").textContent =
        information.name +
        " has been marked as restored in the dashboard demonstration. " +
        "In Packet Tracer, restore the corresponding router interface separately using no shutdown.";


    document.getElementById("resolution-message")
        .classList.remove("hidden");


    updateHistoryStatus(resolvedID);

    resolvedIncidents++;

    activeIncident = null;

    updateIncidentCounters();


    addLog(
        "RECOVERY",
        resolvedID + " resolved. " +
        information.name + " link restored.",
        "green-text"
    );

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

const navLinks =
    document.querySelectorAll(".nav-link");

navLinks.forEach(link => {

    link.addEventListener("click", function () {

        navLinks.forEach(item =>
            item.classList.remove("active")
        );

        this.classList.add("active");

    });

});


// ==================================
// INTERACTIVE DEVICE INFORMATION
// ==================================

const deviceModal =
    document.getElementById("deviceModal");

const deviceTitle =
    document.getElementById("deviceTitle");

const deviceDetails =
    document.getElementById("deviceDetails");

const closeModal =
    document.getElementById("closeModal");


// ==================================
// ROUTER DETAILS
// ==================================

const routerData = {

    R0: {
        name: "Faculty Router",
        ip: "192.168.30.1",
        department: "Faculty",
        neighbors: "R1 and R2",
        protocol: "OSPF",
        network: "192.168.30.0/24"
    },

    R1: {
        name: "Administration Router",
        ip: "192.168.10.1",
        department: "Administration",
        neighbors: "R0 and R2",
        protocol: "OSPF",
        network: "192.168.10.0/24"
    },

    R2: {
        name: "Computer Lab Router",
        ip: "192.168.20.1",
        department: "Computer Lab",
        neighbors: "R0 and R1",
        protocol: "OSPF",
        network: "192.168.20.0/24"
    }

};


// ==================================
// OPEN DEVICE POPUP
// ==================================

function openDevicePopup(title, details) {

    if (!deviceModal) return;

    deviceTitle.textContent = title;

    deviceDetails.innerHTML = details;

    deviceModal.style.display = "flex";
}


// ==================================
// ROUTER CLICK EVENT
// ==================================

document.querySelectorAll(".packet-router").forEach(router => {

    router.addEventListener("click", function () {

        const routerID =
            this.querySelector(".router-icon").textContent.trim();

        const data = routerData[routerID];

        if (!data) return;

        openDevicePopup(data.name, `

            <p><strong>Router ID:</strong> ${routerID}</p>

            <p><strong>Department:</strong> ${data.department}</p>

            <p><strong>Gateway IP:</strong> ${data.ip}</p>

            <p><strong>Network:</strong> ${data.network}</p>

            <p><strong>Routing Protocol:</strong> ${data.protocol}</p>

            <p><strong>OSPF Neighbors:</strong> ${data.neighbors}</p>

            <p class="green-text">
                ● Represented in network simulation
            </p>

        `);

    });

});


// ==================================
// PC CLICK EVENT
// ==================================

document.querySelectorAll(".pc-node").forEach(pc => {

    pc.addEventListener("click", function () {

        const name =
            this.querySelector("h4").textContent.trim();

        const ip =
            this.querySelector("p").textContent.trim();

        let department;
        let gateway;
        let network;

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

            <p class="green-text">
                ● Represented as online in demo
            </p>

        `);

    });

});


// ==================================
// CLOSE DEVICE POPUP
// ==================================

if (closeModal) {

    closeModal.addEventListener("click", () => {
        deviceModal.style.display = "none";
    });

}

if (deviceModal) {

    deviceModal.addEventListener("click", event => {

        if (event.target === deviceModal) {
            deviceModal.style.display = "none";
        }

    });

}

document.addEventListener("keydown", event => {

    if (event.key === "Escape" && deviceModal) {
        deviceModal.style.display = "none";
    }

});


// ==================================
// NETWORK PERFORMANCE MONITORING
// ==================================

let responseHistory = [
    18, 22, 20, 25, 21, 23, 18
];


function updatePerformanceMonitoring() {

    const failedCount =
        Object.values(failedLinks).filter(Boolean).length;


    // SIMULATED RESPONSE TIME

    const responseTime = failedCount > 0

        ? Math.floor(Math.random() * 15) + 30

        : Math.floor(Math.random() * 15) + 15;


    document.getElementById("response-time").textContent =
        responseTime + " ms";


    // ROUTER HEALTH

    document.getElementById("active-routers").textContent =
        "3 / 3";

    document.getElementById("r0-health").textContent =
        "● ONLINE";

    document.getElementById("r1-health").textContent =
        "● ONLINE";

    document.getElementById("r2-health").textContent =
        "● ONLINE";


    // R0-R1 STATUS

    updateLinkStatus(
        "link-r0-r1",
        "R1-R0",
        "● ACTIVE"
    );


    // R0-R2 STATUS

    updateLinkStatus(
        "link-r0-r2",
        "R0-R2",
        "● ACTIVE"
    );


    // R1-R2 STATUS

    const r1r2 =
        document.getElementById("link-r1-r2");

    if (r1r2) {

        if (failedLinks["R1-R2"]) {

            r1r2.textContent = "● FAILED";
            r1r2.className = "red-text";

        } else {

            r1r2.textContent = "● ACL RESTRICTED";
            r1r2.className = "red-text";

        }

    }


    // AVAILABILITY - ILLUSTRATIVE

    document.getElementById("availability").textContent =

        failedCount > 0
            ? Math.round((3 - failedCount) / 3 * 100) + "%"
            : "100%";


    // UPTIME - ILLUSTRATIVE

    document.getElementById("uptime").textContent =

        failedCount > 0 ? "99.8%" : "99.9%";


    // RESPONSE HISTORY

    responseHistory.push(responseTime);

    if (responseHistory.length > 7) {
        responseHistory.shift();
    }

    updatePerformanceChart();

}


// ==================================
// UPDATE LINK STATUS
// ==================================

function updateLinkStatus(elementID, linkID, normalStatus) {

    const element =
        document.getElementById(elementID);

    if (!element) return;

    if (failedLinks[linkID]) {

        element.textContent = "● FAILED";
        element.className = "red-text";

    } else {

        element.textContent = normalStatus;
        element.className = "green-text";

    }

}


// ==================================
// PERFORMANCE GRAPH
// ==================================

function updatePerformanceChart() {

    const chart =
        document.getElementById("performance-chart");

    if (!chart) return;

    chart.innerHTML = "";

    responseHistory.forEach(value => {

        const bar = document.createElement("div");

        bar.className = "chart-bar";

        bar.style.height =
            Math.min(value * 2, 100) + "%";


        const label = document.createElement("span");

        label.textContent = value;

        bar.appendChild(label);

        chart.appendChild(bar);

    });

}


// ==================================
// INITIALIZE DASHBOARD
// ==================================

updatePerformanceMonitoring();

setInterval(updatePerformanceMonitoring, 3000);

updateIncidentCounters();

addLog(
    "SYSTEM",
    "NetShield dashboard initialized successfully.",
    "green-text"
);