// ==========================================
// NETSHIELD NETWORK MONITORING SYSTEM
// ==========================================


// ==========================================
// DISPLAY CURRENT TIME
// ==========================================

function updateClock() {

    const now = new Date();

    document.getElementById("clock").textContent =
        now.toLocaleTimeString();

}

setInterval(updateClock, 1000);
updateClock();


// ==========================================
// ACTIVITY LOGS
// ==========================================

function addLog(type, message, color = "green-text") {

    const logList = document.getElementById("log-list");

    const log = document.createElement("div");

    log.className = "log-item";

    const time = new Date().toLocaleTimeString();

    const timeElement = document.createElement("span");
    timeElement.className = "log-time";
    timeElement.textContent = time;

    const messageElement = document.createElement("span");
    messageElement.className = color;
    messageElement.textContent = type + ": " + message;

    log.appendChild(timeElement);
    log.appendChild(messageElement);

    logList.prepend(log);

}


// ==========================================
// INCIDENT MANAGEMENT VARIABLES
// ==========================================

let incidentCounter = 0;

let activeIncident = null;

let totalIncidents = 0;

let resolvedIncidents = 0;

let incidentRecords = [];

let failedLinks = {

    "R1-R0": false,
    "R0-R2": false,
    "R1-R2": false

};


// ==========================================
// LINK INFORMATION
// ==========================================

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


// ==========================================
// INCIDENT COUNTERS
// ==========================================

function updateIncidentCounters() {

    document.getElementById("incident-count").textContent =
        totalIncidents;

    document.getElementById("active-incidents").textContent =
        activeIncident ? 1 : 0;

    document.getElementById("resolved-incidents").textContent =
        resolvedIncidents;

}


// ==========================================
// CURRENT TIME
// ==========================================

function getCurrentTime() {

    return new Date().toLocaleString();

}


// ==========================================
// UPDATE TOPOLOGY LINK
// ==========================================

function updateTopologyLink(linkID) {

    if (linkID !== "R1-R2") {
        return;
    }

    const link = document.getElementById(
        "topology-link-r1-r2"
    );

    if (!link) return;

    if (failedLinks[linkID]) {

        link.style.stroke = "#fb7185";
        link.style.strokeDasharray = "10 8";
        link.style.strokeWidth = "5";

    } else {

        link.style.stroke = "#fb7185";
        link.style.strokeDasharray = "10 8";
        link.style.strokeWidth = "4";

    }

}


// ==========================================
// CREATE INCIDENT
// ==========================================

function createIncident(linkID) {

    if (activeIncident) {
        return;
    }

    incidentCounter++;

    totalIncidents++;

    const info = linkInformation[linkID];

    const incidentID =
        "NS-" + String(incidentCounter).padStart(4, "0");

    const detectionTime = getCurrentTime();

    activeIncident = {

        id: incidentID,
        link: linkID,
        linkName: info.name,
        departments: info.departments,
        detectionTime: detectionTime,
        status: "ACTIVE"

    };

    incidentRecords.push({

        id: incidentID,
        event: "Link Failure Detected",
        link: info.name,
        time: detectionTime,
        status: "ACTIVE",
        resolutionTime: ""

    });

    document.getElementById("no-incident")
        .classList.add("hidden");

    document.getElementById("incident-details")
        .classList.remove("hidden");

    document.getElementById("incident-badge")
        .textContent = "ACTIVE INCIDENT";

    document.getElementById("incident-badge")
        .classList.add("active-incident");

    document.getElementById("incident-id")
        .textContent = incidentID;

    document.getElementById("incident-severity")
        .textContent = "HIGH";

    document.getElementById("failure-type")
        .textContent = "Router Link Failure";

    document.getElementById("affected-link")
        .textContent = info.name;

    document.getElementById("affected-departments")
        .textContent = info.departments;

    document.getElementById("detection-time")
        .textContent = detectionTime;

    document.getElementById("failure-cause")
        .textContent = "Inter-router connection unavailable";

    document.getElementById("incident-status")
        .textContent = "INVESTIGATING";

    document.getElementById("diagnostic-message")
        .textContent =
        "The dashboard has detected a simulated link failure on " +
        info.name +
        ". Network connectivity between the affected departments may be disrupted.";

    document.getElementById("resolution-message")
        .classList.add("hidden");

    addIncidentHistory(
        incidentID,
        "Link Failure Detected",
        info.name,
        detectionTime,
        "ACTIVE"
    );

    updateIncidentCounters();

    addLog(
        "INCIDENT",
        incidentID + " detected on " + info.name,
        "red-text"
    );

}


// ==========================================
// INCIDENT HISTORY
// ==========================================

function addIncidentHistory(id, event, link, time, status) {

    const history = document.getElementById("incident-history");

    const emptyRow = document.getElementById("empty-history");

    if (emptyRow) {
        emptyRow.remove();
    }

    const row = document.createElement("tr");

    const values = [id, event, link, time, status];

    values.forEach(function(value, index) {

        const cell = document.createElement("td");

        cell.textContent = value;

        if (index === 4) {

            cell.className =
                status === "ACTIVE"
                    ? "red-text"
                    : "green-text";

        }

        row.appendChild(cell);

    });

    history.appendChild(row);

}


// ==========================================
// UPDATE HISTORY STATUS
// ==========================================

function updateHistoryStatus(id) {

    const record = incidentRecords.find(
        incident => incident.id === id
    );

    if (!record) return;

    record.status = "RESOLVED";

    record.resolutionTime = getCurrentTime();

    const history = document.getElementById("incident-history");

    const rows = history.querySelectorAll("tr");

    rows.forEach(function(row) {

        if (row.cells.length > 0 &&
            row.cells[0].textContent === id) {

            row.cells[4].textContent = "RESOLVED";

            row.cells[4].className = "green-text";

        }

    });

}


// ==========================================
// SIMULATE NETWORK FAILURE
// ==========================================

function simulateFailure() {

    if (activeIncident) {

        alert(
            "An incident is already active. Restore the current link first."
        );

        return;

    }

    const choice = prompt(

        "Select a router link to fail:\n\n" +
        "1. R1 ↔ R0 (Administration - Faculty)\n" +
        "2. R0 ↔ R2 (Faculty - Computer Lab)\n" +
        "3. R1 ↔ R2 (Administration - Computer Lab)"

    );

    const linkOptions = {

        "1": "R1-R0",
        "2": "R0-R2",
        "3": "R1-R2"

    };

    const linkID = linkOptions[choice];

    if (!linkID) {

        alert("Invalid selection.");

        return;

    }

    failedLinks[linkID] = true;

    updateTopologyLink(linkID);

    document.getElementById("recovery-status").textContent =
        "● LINK FAILURE DETECTED: " +
        linkInformation[linkID].name;

    document.getElementById("recovery-status").className =
        "red-text";

    createIncident(linkID);

    updatePerformanceMonitoring();

}


// ==========================================
// RESTORE NETWORK LINK
// ==========================================

function restoreLink() {

    if (!activeIncident) {

        alert("No active incident to restore.");

        return;

    }

    const linkID = activeIncident.link;

    const incidentID = activeIncident.id;

    failedLinks[linkID] = false;

    updateTopologyLink(linkID);

    document.getElementById("recovery-status").textContent =
        "● PRIMARY LINK RESTORED";

    document.getElementById("recovery-status").className =
        "green-text";

    document.getElementById("incident-status").textContent =
        "RESOLVED";

    document.getElementById("incident-status").className =
        "green-text";

    document.getElementById("incident-badge").textContent =
        "INCIDENT RESOLVED";

    document.getElementById("incident-badge")
        .classList.remove("active-incident");

    document.getElementById("resolution-message")
        .classList.remove("hidden");

    document.getElementById("resolution-message").textContent =
        "The simulated link has been restored successfully. " +
        "The incident has been marked as resolved.";

    updateHistoryStatus(incidentID);

    resolvedIncidents++;

    activeIncident = null;

    updateIncidentCounters();

    addLog(
        "RECOVERY",
        incidentID + " resolved. Link " +
        linkInformation[linkID].name + " restored.",
        "green-text"
    );

    updatePerformanceMonitoring();

}


// ==========================================
// CLEAR ACTIVITY LOGS
// ==========================================

function clearLogs() {

    document.getElementById("log-list").innerHTML = "";

    addLog(
        "SYSTEM",
        "Activity logs cleared.",
        "yellow-text"
    );

}


// ==========================================
// NAVIGATION ACTIVE LINK
// ==========================================

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.forEach(function(item) {

            item.classList.remove("active");

        });

        this.classList.add("active");

    });

});


// ==========================================
// DEVICE INFORMATION
// ==========================================

const routerData = {

    R0: {

        name: "Faculty Router",

        gateway: "192.168.30.1",

        network: "192.168.30.0/24",

        protocol: "OSPF",

        area: "Area 0",

        neighbors: "R1 and R2",

        interfaces: [

            {
                name: "GigabitEthernet 0/0",
                ip: "10.0.12.1/30",
                connection: "R1 - Administration Router"
            },

            {
                name: "GigabitEthernet 0/1",
                ip: "10.0.13.1/30",
                connection: "R2 - Lab Router"
            },

            {
                name: "GigabitEthernet 0/2",
                ip: "192.168.30.1/24",
                connection: "Faculty LAN"
            }

        ]

    },

    R1: {

        name: "Administration Router",

        gateway: "192.168.10.1",

        network: "192.168.10.0/24",

        protocol: "OSPF",

        area: "Area 0",

        neighbors: "R0 and R2",

        interfaces: [

            {
                name: "GigabitEthernet 0/0",
                ip: "10.0.12.2/30",
                connection: "R0 - Faculty Router"
            },

            {
                name: "GigabitEthernet 0/1",
                ip: "10.0.23.1/30",
                connection: "R2 - Lab Router"
            },

            {
                name: "GigabitEthernet 0/2",
                ip: "192.168.10.1/24",
                connection: "Administration LAN"
            }

        ]

    },

    R2: {

        name: "Computer Lab Router",

        gateway: "192.168.20.1",

        network: "192.168.20.0/24",

        protocol: "OSPF",

        area: "Area 0",

        neighbors: "R0 and R1",

        interfaces: [

            {
                name: "GigabitEthernet 0/0",
                ip: "10.0.13.2/30",
                connection: "R0 - Faculty Router"
            },

            {
                name: "GigabitEthernet 0/1",
                ip: "10.0.23.2/30",
                connection: "R1 - Administration Router"
            },

            {
                name: "GigabitEthernet 0/2",
                ip: "192.168.20.1/24",
                connection: "Computer Lab LAN"
            }

        ]

    }

};


// ==========================================
// DEVICE POPUP
// ==========================================

const deviceModal = document.getElementById("deviceModal");

const deviceTitle = document.getElementById("deviceTitle");

const deviceDetails = document.getElementById("deviceDetails");

const closeModal = document.getElementById("closeModal");


// ==========================================
// OPEN DEVICE POPUP
// ==========================================

function openDevicePopup(title, details) {

    deviceTitle.textContent = title;

    deviceDetails.innerHTML = details;

    deviceModal.style.display = "flex";

}


// ==========================================
// ROUTER CLICK DETAILS
// ==========================================

document.querySelectorAll(".packet-router").forEach(function(router) {

    router.addEventListener("click", function() {

        const routerID =
            this.querySelector(".router-icon").textContent.trim();

        const data = routerData[routerID];

        if (!data) return;

        let details = "";

        details += `
            <div class="device-detail-row">
                <span>Router ID</span>
                <strong>${routerID}</strong>
            </div>

            <div class="device-detail-row">
                <span>Department</span>
                <strong>${data.name}</strong>
            </div>

            <div class="device-detail-row">
                <span>LAN Gateway</span>
                <strong>${data.gateway}</strong>
            </div>

            <div class="device-detail-row">
                <span>LAN Network</span>
                <strong>${data.network}</strong>
            </div>

            <div class="device-detail-row">
                <span>Routing Protocol</span>
                <strong>${data.protocol}</strong>
            </div>

            <div class="device-detail-row">
                <span>OSPF Area</span>
                <strong>${data.area}</strong>
            </div>

            <div class="device-detail-row">
                <span>OSPF Neighbors</span>
                <strong>${data.neighbors}</strong>
            </div>

            <h3 class="device-section-title">
                Interface Information
            </h3>

            <div class="table-wrapper">
                <table class="interface-table">
                    <thead>
                        <tr>
                            <th>Interface</th>
                            <th>IP Address</th>
                        </tr>
                    </thead>
                    <tbody>
        `;

        data.interfaces.forEach(function(interfaceData) {

            details += `
                <tr>
                    <td>${interfaceData.name}</td>
                    <td>${interfaceData.ip}</td>
                </tr>
                <tr>
                    <td colspan="2">
                        Connected to: ${interfaceData.connection}
                    </td>
                </tr>
            `;

        });

        details += `
                    </tbody>
                </table>
            </div>
        `;

        openDevicePopup(
            routerID + " - " + data.name,
            details
        );

    });

});


// ==========================================
// PC CLICK DETAILS
// ==========================================

document.querySelectorAll(".pc-node").forEach(function(pc) {

    pc.addEventListener("click", function() {

        const name = this.querySelector("h4").textContent;

        const ip = this.querySelector("p").textContent;

        let department = "";

        let gateway = "";

        let network = "";

        if (ip.startsWith("192.168.30")) {

            department = "Faculty";
            gateway = "192.168.30.1";
            network = "192.168.30.0/24";

        }

        else if (ip.startsWith("192.168.10")) {

            department = "Administration";
            gateway = "192.168.10.1";
            network = "192.168.10.0/24";

        }

        else {

            department = "Computer Lab";
            gateway = "192.168.20.1";
            network = "192.168.20.0/24";

        }

        const details = `

            <div class="device-detail-row">
                <span>Device Name</span>
                <strong>${name}</strong>
            </div>

            <div class="device-detail-row">
                <span>Department</span>
                <strong>${department}</strong>
            </div>

            <div class="device-detail-row">
                <span>IP Address</span>
                <strong>${ip}</strong>
            </div>

            <div class="device-detail-row">
                <span>Default Gateway</span>
                <strong>${gateway}</strong>
            </div>

            <div class="device-detail-row">
                <span>Network</span>
                <strong>${network}</strong>
            </div>

            <div class="device-detail-row">
                <span>Connection Status</span>
                <strong class="interface-status">ONLINE</strong>
            </div>

        `;

        openDevicePopup(name + " Details", details);

    });

});


// ==========================================
// CLOSE DEVICE POPUP
// ==========================================

closeModal.onclick = function() {

    deviceModal.style.display = "none";

};

window.addEventListener("click", function(event) {

    if (event.target === deviceModal) {

        deviceModal.style.display = "none";

    }

});

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        deviceModal.style.display = "none";

    }

});


// ==========================================
// NETWORK DIAGNOSTIC ASSISTANT
// ==========================================

const diagnosticDatabase = {

    router: {

        title: "Router Unreachable",

        cause:
            "The router may be powered off, an interface may be down, " +
            "or the router may have an incorrect IP configuration.",

        steps: [

            "Check router power and interface status.",

            "Use show ip interface brief to inspect interfaces.",

            "Verify the router interface IP addresses.",

            "Check whether the connected link is physically active.",

            "Use ping to test router connectivity."

        ]

    },

    pc: {

        title: "PC-to-PC Communication Failure",

        cause:
            "Possible causes include an incorrect IP address, " +
            "incorrect default gateway, routing problems or ACL restrictions.",

        steps: [

            "Check the source and destination PC IP addresses.",

            "Verify subnet masks on both PCs.",

            "Verify the default gateway configuration.",

            "Use ping to test the destination PC.",

            "Check routing tables using show ip route.",

            "Inspect ACL rules for blocked traffic."

        ]

    },

    ospf: {

        title: "OSPF Neighbor Not Established",

        cause:
            "OSPF neighbors may fail to establish due to mismatched " +
            "area IDs, network configuration, timers or inactive interfaces.",

        steps: [

            "Run show ip ospf neighbor.",

            "Check interface IP addresses and subnet masks.",

            "Verify both routers use the same OSPF area.",

            "Check OSPF network statements.",

            "Verify interfaces are enabled using no shutdown.",

            "Inspect routing configuration."

        ]

    },

    acl: {

        title: "Unexpected Traffic Blocking",

        cause:
            "An access control list may be denying traffic that should " +
            "be permitted, or an ACL may be applied to the wrong interface.",

        steps: [

            "Run show access-lists.",

            "Inspect ACL permit and deny statements.",

            "Verify source and destination IP addresses.",

            "Check the interface where the ACL is applied.",

            "Use show running-config to inspect ACL configuration."

        ]

    },

    link: {

        title: "Inter-Router Link Failure",

        cause:
            "A router-to-router interface may be down, the cable may be " +
            "disconnected, or the interface configuration may be incorrect.",

        steps: [

            "Run show ip interface brief on both routers.",

            "Check whether the connected interfaces are up/up.",

            "Verify the IP addresses at both ends of the link.",

            "Check the physical connection in Packet Tracer.",

            "Use no shutdown if the interface is administratively down.",

            "Verify OSPF neighbor status after restoring the link."

        ]

    }

};


// ==========================================
// RUN NETWORK DIAGNOSIS
// ==========================================

function runNetworkDiagnosis() {

    const selectedProblem =
        document.getElementById("diagnostic-problem").value;

    const resultBox =
        document.getElementById("diagnostic-result");

    if (!selectedProblem) {

        alert("Please select a network problem first.");

        return;

    }

    const diagnosis =
        diagnosticDatabase[selectedProblem];

    document.getElementById("diagnostic-result-title")
        .textContent = diagnosis.title;

    document.getElementById("diagnostic-cause")
        .textContent = diagnosis.cause;

    const stepsList =
        document.getElementById("diagnostic-steps");

    stepsList.innerHTML = "";

    diagnosis.steps.forEach(function(step) {

        const listItem = document.createElement("li");

        listItem.textContent = step;

        stepsList.appendChild(listItem);

    });

    resultBox.classList.remove("hidden");

    addLog(
        "DIAGNOSTICS",
        "Troubleshooting guide generated for " + diagnosis.title,
        "yellow-text"
    );

}


// ==========================================
// EXPORT INCIDENT REPORT AS CSV
// ==========================================

function exportIncidentReport() {

    if (incidentRecords.length === 0) {

        alert("No incident records available to export.");

        return;

    }

    const headers = [

        "Incident ID",
        "Event",
        "Affected Link",
        "Detection Time",
        "Status",
        "Resolution Time"

    ];

    const rows = incidentRecords.map(function(record) {

        return [

            record.id,
            record.event,
            record.link,
            record.time,
            record.status,
            record.resolutionTime || "Not Resolved"

        ];

    });

    function escapeCSV(value) {

        const text = String(value ?? "");

        return '"' + text.replace(/"/g, '""') + '"';

    }

    const csvContent = [

        headers.map(escapeCSV).join(","),

        ...rows.map(function(row) {

            return row.map(escapeCSV).join(",");

        })

    ].join("\r\n");

    const blob = new Blob(
        ["\uFEFF" + csvContent],
        {
            type: "text/csv;charset=utf-8;"
        }
    );

    const url = URL.createObjectURL(blob);

    const downloadLink = document.createElement("a");

    downloadLink.href = url;

    downloadLink.download =
        "NetShield_Incident_Report.csv";

    document.body.appendChild(downloadLink);

    downloadLink.click();

    document.body.removeChild(downloadLink);

    URL.revokeObjectURL(url);

    addLog(
        "REPORT",
        "Incident history exported as CSV.",
        "green-text"
    );

}


// ==========================================
// PERFORMANCE MONITORING
// ==========================================

let responseHistory = [

    18, 22, 20, 25, 21, 23, 18

];


// ==========================================
// UPDATE PERFORMANCE MONITORING
// ==========================================

function updatePerformanceMonitoring() {

    const failedCount = Object.values(failedLinks)
        .filter(Boolean).length;

    const responseTime = failedCount > 0
        ? Math.floor(Math.random() * 15) + 30
        : Math.floor(Math.random() * 15) + 15;

    responseHistory.push(responseTime);

    if (responseHistory.length > 7) {

        responseHistory.shift();

    }

    document.getElementById("response-time").textContent =
        responseTime + " ms";

    document.getElementById("active-routers").textContent =
        "3 / 3";

    const availability =
        ((3 - failedCount) / 3) * 100;

    document.getElementById("availability").textContent =
        availability.toFixed(1) + "%";

    document.getElementById("uptime").textContent =
        failedCount > 0 ? "99.8%" : "99.9%";

    document.getElementById("r0-health").textContent =
        "● ONLINE";

    document.getElementById("r1-health").textContent =
        "● ONLINE";

    document.getElementById("r2-health").textContent =
        "● ONLINE";

    updateLinkStatus();

    updatePerformanceChart();

}


// ==========================================
// UPDATE LINK STATUS
// ==========================================

function updateLinkStatus() {

    const linkR0R1 =
        document.getElementById("link-r0-r1");

    const linkR0R2 =
        document.getElementById("link-r0-r2");

    const linkR1R2 =
        document.getElementById("link-r1-r2");

    if (failedLinks["R1-R0"]) {

        linkR0R1.textContent = "● FAILED";
        linkR0R1.className = "red-text";

    } else {

        linkR0R1.textContent = "● ACTIVE";
        linkR0R1.className = "green-text";

    }

    if (failedLinks["R0-R2"]) {

        linkR0R2.textContent = "● FAILED";
        linkR0R2.className = "red-text";

    } else {

        linkR0R2.textContent = "● ACTIVE";
        linkR0R2.className = "green-text";

    }

    if (failedLinks["R1-R2"]) {

        linkR1R2.textContent = "● FAILED";
        linkR1R2.className = "red-text";

    } else {

        linkR1R2.textContent = "● ACL RESTRICTED";
        linkR1R2.className = "red-text";

    }

}


// ==========================================
// PERFORMANCE CHART
// ==========================================

function updatePerformanceChart() {

    const chart =
        document.getElementById("performance-chart");

    if (!chart) return;

    chart.innerHTML = "";

    responseHistory.forEach(function(value, index) {

        const bar = document.createElement("div");

        bar.className = "chart-bar";

        bar.style.height =
            Math.max(value * 4, 20) + "px";

        const label = document.createElement("span");

        label.textContent = value;

        bar.appendChild(label);

        chart.appendChild(bar);

    });

}


// ==========================================
// INITIALIZE DASHBOARD
// ==========================================

updateIncidentCounters();

updatePerformanceMonitoring();

addLog(
    "SYSTEM",
    "NetShield network monitoring dashboard initialized.",
    "green-text"
);

addLog(
    "OSPF",
    "Three-router OSPF topology monitoring initialized.",
    "green-text"
);

addLog(
    "SECURITY",
    "Extended ACL 100 monitoring enabled.",
    "yellow-text"
);


// ==========================================
// AUTOMATIC PERFORMANCE UPDATE
// ==========================================

setInterval(function() {

    updatePerformanceMonitoring();

}, 3000);