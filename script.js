// ==========================================
// Elements
// ==========================================

const body = document.body;
const themeBtn = document.querySelector(".theme-btn");
const themeIcon = themeBtn.querySelector("i");

const notificationBtn = document.querySelector(".notification");
const notificationBox = document.querySelector(".notification-dropdown");

const searchInput = document.querySelector(".search-box input");
const tableRows = document.querySelectorAll("tbody tr");

const menuItems = document.querySelectorAll(".sidebar li");

const statCards = document.querySelectorAll(".card-info h3");

const reportBtn = document.querySelector(".chart-header button");
const modal = document.getElementById("reportModal");
const closeModal = document.querySelector(".close-modal");
const downloadBtn = document.querySelector(".download-report");

const collectBtns = document.querySelectorAll(".collect-btn");

// ==========================================
// Theme Toggle
// ==========================================

themeBtn.addEventListener("click", toggleTheme);

function toggleTheme() {

    body.classList.toggle("dark");

    themeIcon.classList.toggle("fa-moon");
    themeIcon.classList.toggle("fa-sun");

}

// ==========================================
// Notification
// ==========================================

notificationBtn.addEventListener("click", () => {

    notificationBox.classList.toggle("show");

});

// ==========================================
// Sidebar Active
// ==========================================

menuItems.forEach(item => {

    item.addEventListener("click", () => {

        menuItems.forEach(link =>
            link.classList.remove("active")
        );

        item.classList.add("active");

    });

});

// ==========================================
// Search
// ==========================================

searchInput.addEventListener("input", function () {

    const value = this.value.toLowerCase();

    tableRows.forEach(row => {

        row.style.display =
            row.innerText.toLowerCase().includes(value)
                ? ""
                : "none";

    });

});

// ==========================================
// Live Date & Time
// ==========================================

const dashboardTitle = document.querySelector(".dashboard-title");

const liveTime = document.createElement("p");

dashboardTitle.appendChild(liveTime);

function updateTime() {

    liveTime.innerHTML =

        "<strong>Updated :</strong> " +

        new Date().toLocaleString();

}

updateTime();

setInterval(updateTime,1000);

// ==========================================
// Line Chart
// ==========================================

const lineChart = new Chart(

document.getElementById("lineChart"),

{

type:"line",

data:{

labels:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],

datasets:[{

label:"Collected Waste",

data:[120,180,150,220,260,230,290],

borderColor:"#2e7d32",

backgroundColor:"rgba(46,125,50,.15)",

fill:true,

tension:.4

}]

},

options:{

responsive:true,

plugins:{

legend:{display:true}

}

}

});

// ==========================================
// Doughnut Chart
// ==========================================

const pieChart = new Chart(

document.getElementById("pieChart"),

{

type:"doughnut",

data:{

labels:["Plastic","Organic","Paper","Glass"],

datasets:[{

data:[35,30,20,15],

backgroundColor:[

"#2e7d32",

"#fb8c00",

"#1976d2",

"#8e24aa"

],

borderWidth:0

}]

},

options:{

responsive:true,

cutout:"65%"

}

});

// ==========================================
// Statistics Update
// ==========================================

function updateStatistics() {

    const values = [
        Math.floor(Math.random() * 250) + 150,
        Math.floor(Math.random() * 50) + 20,
        Math.floor(Math.random() * 10) + 90,
        Math.floor(Math.random() * 200) + 350
    ];

    statCards.forEach((card, index) => {

        card.innerText =
            index === 2 ? values[index] + "%" :
            index === 3 ? values[index] + " kg" :
            values[index];

    });

    lineChart.data.datasets[0].data =
        values.map(() => Math.floor(Math.random() * 150) + 120);

    lineChart.update();

    pieChart.data.datasets[0].data = [

        Math.floor(Math.random() * 40) + 10,
        Math.floor(Math.random() * 40) + 10,
        Math.floor(Math.random() * 40) + 10,
        Math.floor(Math.random() * 40) + 10

    ];

    pieChart.update();

}

setInterval(updateStatistics,15000);

// ==========================================
// Report Modal
// ==========================================

reportBtn.addEventListener("click", () => {

    updateStatistics();

    document.getElementById("reportBins").innerText =
        statCards[0].innerText;

    document.getElementById("reportPickup").innerText =
        statCards[1].innerText;

    document.getElementById("reportRate").innerText =
        statCards[2].innerText;

    document.getElementById("reportRecycle").innerText =
        statCards[3].innerText;

    modal.classList.add("show");

});

closeModal.addEventListener("click", () => {

    modal.classList.remove("show");

});

window.addEventListener("click", e => {

    if(e.target === modal){

        modal.classList.remove("show");

    }

});

// ==========================================
// Download Report
// ==========================================

downloadBtn.addEventListener("click", () => {

    alert("📄 Report Downloaded Successfully!");

});

// ==========================================
// Collect Button
// ==========================================

collectBtns.forEach(btn => {

    btn.addEventListener("click", () => {

        const row = btn.closest("tr");

        row.querySelector(".status").innerText = "Collected";
        row.querySelector(".status").className = "status empty";

        row.querySelector(".last-update").innerText = "Just Now";

        btn.innerText = "Completed";
        btn.disabled = true;
        btn.style.background = "#9e9e9e";

        alert("✅ Waste Collected Successfully!");

    });

});

// ==========================================
// Keyboard Shortcut
// Ctrl + D = Dark Mode
// ==========================================

document.addEventListener("keydown", e => {

    if(e.ctrlKey && e.key.toLowerCase()==="d"){

        e.preventDefault();

        toggleTheme();

    }

});

// ==========================================
// Console Messages
// ==========================================

console.log(

"%cGreenGuard Dashboard",

"color:#2e7d32;font-size:20px;font-weight:bold"

);

console.log(

"%cHTML | CSS | JavaScript | Chart.js",

"color:#555"

);

// ==========================================
// Page Loaded
// ==========================================

window.addEventListener("load", () => {

    console.log("Dashboard Loaded Successfully.");

});