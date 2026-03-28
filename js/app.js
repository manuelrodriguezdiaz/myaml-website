// === DOM ELEMENTS ===
const alertsBody = document.getElementById("alertsBody");
const detailPanel = document.getElementById("detailPanel");
const alertsPage = document.getElementById("alerts-page");
const alertDetailPage = document.getElementById("alert-detail-page");
const scorecardBody = document.getElementById("scorecardBody");
const headerTitle = document.querySelector(".header-title");

let selectedAlertIndex = null;

// === SCORE HELPERS ===
function getScoreClass(score) {
    if (score >= 700) return "high";
    if (score >= 500) return "medium-high";
    if (score >= 400) return "medium";
    return "low";
}

// === RENDER ALERTS TABLE ===
function renderAlertsTable() {
    alertsBody.innerHTML = "";
    alertsData.forEach((alert, index) => {
        const tr = document.createElement("tr");
        const scoreClass = getScoreClass(alert.score);

        tr.innerHTML = `
            <td>
                <span class="score-badge">
                    <span class="score-dot ${scoreClass}"></span>
                    ${alert.score}
                </span>
            </td>
            <td>${alert.priorityScore}</td>
            <td><span class="alert-link" data-index="${index}">${alert.name}</span></td>
            <td>${alert.entityId}</td>
            <td>${alert.entityType}</td>
            <td>${alert.alertId}</td>
            <td>${alert.queueId}</td>
            <td>${alert.assignmentUser}</td>
            <td>${alert.statusDatetime}</td>
        `;

        tr.addEventListener("click", () => selectAlert(index, tr));
        alertsBody.appendChild(tr);
    });

    // Auto-select first row
    if (alertsData.length > 0) {
        const firstRow = alertsBody.querySelector("tr");
        selectAlert(0, firstRow);
    }
}

// === SELECT ALERT ROW ===
function selectAlert(index, rowElement) {
    // Remove previous selection
    const prevSelected = alertsBody.querySelector("tr.selected");
    if (prevSelected) prevSelected.classList.remove("selected");

    // Select new row
    rowElement.classList.add("selected");
    selectedAlertIndex = index;

    // Show detail panel
    showDetailPanel(alertsData[index]);
}

// === SHOW DETAIL PANEL ===
function showDetailPanel(alert) {
    detailPanel.classList.add("visible");

    document.getElementById("dp-alert-id").textContent = alert.alertId;
    document.getElementById("dp-score").textContent = alert.score;
    document.getElementById("dp-queue").textContent = alert.queue;
    document.getElementById("dp-entity-name").textContent = alert.name;
    document.getElementById("dp-entity-id").textContent = alert.entityId;
    document.getElementById("dp-entity-type").textContent = alert.entityTypeCode;
    document.getElementById("dp-status").textContent = "Active";
    document.getElementById("dp-updated-date").textContent = alert.updatedDate;
    document.getElementById("dp-updated-by").textContent = alert.updatedBy;

    // Scorecard mini
    document.getElementById("dp-scorecard-date").innerHTML = `<option>${alert.scorecardDate}</option>`;
    document.getElementById("dp-scorecard-total").textContent = alert.score;
    document.getElementById("dp-scorecard-name").textContent = alert.name;

    const scenariosBody = document.getElementById("dp-scorecard-scenarios");
    scenariosBody.innerHTML = "";
    alert.scenarios.forEach((s) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${s.name} <span class="scenario-info-icon" title="${s.info || ''}">i</span></td>
            <td class="score-col">${s.score}</td>
        `;
        scenariosBody.appendChild(tr);
    });
}

// === NAVIGATE TO ALERT DETAIL PAGE ===
function openAlertDetail(alertData) {
    alertsPage.classList.remove("active");
    alertDetailPage.classList.add("active");
    headerTitle.innerHTML = 'SAS<sup>&reg;</sup> Visual Investigator - Investigate and Search Data - Alert';

    // Update nav
    document.querySelectorAll(".main-nav .nav-item").forEach((n) => {
        n.classList.remove("active");
    });

    // Update banner
    document.getElementById("bannerEntityName").textContent = alertData ? alertData.name : scorecardDetailData.entityName;

    // Render scorecard
    renderScorecardDetail(alertData);
}

// === RENDER SCORECARD DETAIL ===
function renderScorecardDetail(alertData) {
    const data = alertData ? {
        entityName: alertData.name,
        date: alertData.scorecardDate,
        totalScore: alertData.score,
        scenarios: alertData.scenarios.map(s => ({
            name: s.name,
            value: "",
            score: s.score,
            info: s.info,
            hasHighlight: false
        }))
    } : scorecardDetailData;

    document.getElementById("scorecardEntityName").textContent = data.entityName;
    document.getElementById("scorecardDate").innerHTML = `<option>${data.date}</option>`;
    document.getElementById("totalScore").textContent = data.totalScore;

    scorecardBody.innerHTML = "";
    data.scenarios.forEach((s) => {
        const tr = document.createElement("tr");
        const infoHtml = s.info
            ? `<span class="info-icon has-tooltip">i<span class="scorecard-tooltip">${s.info}</span></span>`
            : `<span class="info-icon">i</span>`;

        tr.innerHTML = `
            <td class="scenario-cell">${s.name} ${infoHtml}</td>
            <td>${s.value || ""}</td>
            <td class="score-cell">${s.score}</td>
        `;
        scorecardBody.appendChild(tr);
    });
}

// === NAVIGATE BACK TO ALERTS LIST ===
function backToAlerts() {
    alertDetailPage.classList.remove("active");
    alertsPage.classList.add("active");
    headerTitle.innerHTML = 'SAS<sup>&reg;</sup> Visual Investigator - Investigate and Search Data - Alerts';

    // Restore nav
    document.querySelectorAll(".main-nav .nav-item").forEach((n) => {
        n.classList.remove("active");
        if (n.dataset.page === "alerts") n.classList.add("active");
    });
}

// === EVENT LISTENERS ===

// Click on alert name link to open detail view
document.addEventListener("click", (e) => {
    if (e.target.classList.contains("alert-link")) {
        e.stopPropagation();
        const index = parseInt(e.target.dataset.index);
        openAlertDetail(alertsData[index]);
    }
});

// Entity banner close -> back to alerts
document.querySelector(".entity-banner-close").addEventListener("click", backToAlerts);

// Nav items
document.querySelectorAll(".main-nav .nav-item").forEach((navItem) => {
    navItem.addEventListener("click", (e) => {
        e.preventDefault();
        const page = navItem.dataset.page;
        if (page === "alerts") {
            backToAlerts();
        }
    });
});

// Detail tabs
document.querySelectorAll(".detail-tab").forEach((tab) => {
    tab.addEventListener("click", (e) => {
        e.preventDefault();
        document.querySelectorAll(".detail-tab").forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
    });
});

// Open CDD Scorecard for GREGORY A ABELL when clicking the Scorecard tab
document.querySelectorAll(".detail-tab").forEach((tab) => {
    tab.addEventListener("click", (e) => {
        if (tab.dataset.tab === "scorecard") {
            renderScorecardDetail(null); // Show GREGORY A ABELL default
        }
    });
});

// === INIT ===
renderAlertsTable();

// Pre-render the scorecard detail for GREGORY A ABELL
renderScorecardDetail(null);
