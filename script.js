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
// CREATE INCIDENT
// ==================================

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


    const badge = document.getElementById("incident-badge");

    badge.textContent = "● ACTIVE INCIDENT";

    badge.classList.add("active-incident");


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


    document.getElementById("diagnostic-message").textContent =
        "The direct R1-R0 connection has been marked unavailable in this dashboard demonstration. The R1-R2 traffic restriction is a separate ACL demonstration; if that restriction is enforced for the same traffic, the R1-R2 path cannot be used as an alternate route.";


    document.getElementById("resolution-message")
        .classList.add("hidden");


    addIncidentHistory(
        incidentID,
        "Link Failure",
        "R1 ↔ R0",
        time,
        "ACTIVE"
    );


    updateIncidentCounters();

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

    const row = document.getElementById("history-" + id);

    if (!row) return;

    row.querySelector("td:last-child").innerHTML =
        '<span class="allowed">RESOLVED</span>';

}


// ==================================
// FAILURE SIMULATION
// ==================================

function simulateFailure() {

    if (activeIncident) {

        alert("A failure incident is already active. Restore the link before creating another incident.");

        return;

    }

    const status =
        document.getElementById("recovery-status");

    status.textContent =
        "● R1–R0 PRIMARY LINK FAILED | ALTERNATE PATH CHECK REQUIRED";

    status.className = "yellow-text";


    createIncident();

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

    const status =
        document.getElementById("recovery-status");

    status.textContent =
        "● R1–R0 PRIMARY LINK: RESTORED";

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
        "The R1-R0 primary link has been marked as restored in the dashboard demonstration. In Packet Tracer, the interface must be restored separately using the no shutdown command.";


    document.getElementById("resolution-message")
        .classList.remove("hidden");


    updateHistoryStatus(resolvedID);


    resolvedIncidents++;

    activeIncident = null;

    updateIncidentCounters();


    addLog(
        "RECOVERY",
        resolvedID + " resolved. R1-R0 primary link marked as restored.",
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


// ROUTER DETAILS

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


// OPEN POPUP

function openDevicePopup(title, details) {

    deviceTitle.textContent = title;

    deviceDetails.innerHTML = details;

    deviceModal.style.display = "flex";

}


// ROUTER CLICK EVENT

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


// PC CLICK EVENT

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

        }

        else if (name.includes("ADMIN")) {

            department = "Administration";

            gateway = "192.168.10.1";

            network = "192.168.10.0/24";

        }

        else {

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


// CLOSE POPUP WITH X

closeModal.addEventListener("click", () => {

    deviceModal.style.display = "none";

});


// CLOSE POPUP BY CLICKING OUTSIDE

deviceModal.addEventListener("click", event => {

    if (event.target === deviceModal) {

        deviceModal.style.display = "none";

    }

});


// CLOSE POPUP WITH ESCAPE

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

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

    const failedPrimaryLink =
        activeIncident !== null;


    // SIMULATED RESPONSE TIME

    const responseTime = failedPrimaryLink

        ? Math.floor(Math.random() * 15) + 30

        : Math.floor(Math.random() * 15) + 15;


    document.getElementById("response-time").textContent =
        responseTime + " ms";


    // ROUTER STATUS

    document.getElementById("active-routers").textContent =
        "3 / 3";

    document.getElementById("r0-health").textContent =
        "● ONLINE";

    document.getElementById("r1-health").textContent =
        "● ONLINE";

    document.getElementById("r2-health").textContent =
        "● ONLINE";


    // R0 TO R1 LINK

    const primaryLink =
        document.getElementById("link-r0-r1");

    primaryLink.textContent =
        failedPrimaryLink ? "● FAILED" : "● ACTIVE";

    primaryLink.className =
        failedPrimaryLink ? "red-text" : "green-text";


    // R0 TO R2 LINK

    const r0r2 =
        document.getElementById("link-r0-r2");

    r0r2.textContent = "● ACTIVE";

    r0r2.className = "green-text";


    // R1 TO R2 - ACL RESTRICTED DEMONSTRATION

    const r1r2 =
        document.getElementById("link-r1-r2");

    r1r2.textContent = "● ACL RESTRICTED";

    r1r2.className = "red-text";


    // MAINTAIN RESTRICTED STATUS IN TOPOLOGY

    const topologyRestrictedLink =
        document.getElementById("topology-link-r1-r2");

    if (topologyRestrictedLink) {

        topologyRestrictedLink.classList.add("restricted-link");

    }


    // ILLUSTRATIVE AVAILABILITY

    document.getElementById("availability").textContent =

        failedPrimaryLink ? "67%" : "100%";


    // ILLUSTRATIVE UPTIME

    document.getElementById("uptime").textContent =

        failedPrimaryLink ? "99.8%" : "99.9%";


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