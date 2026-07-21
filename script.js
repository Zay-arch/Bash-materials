/* ==========================================
   Warehouse Materials
   script.js
========================================== */

const modal = document.getElementById("imageModal");
const popupImage = document.getElementById("popupImage");
const closeButton = document.querySelector(".close");

let autoCloseTimer = null;

/* -----------------------------
   Open Image
------------------------------ */

document.querySelectorAll(".photo-btn").forEach(button => {

    button.addEventListener("click", function () {

        const imageURL = this.dataset.photo;

        popupImage.src = imageURL;

        modal.style.display = "flex";

        clearTimeout(autoCloseTimer);

        autoCloseTimer = setTimeout(() => {

            closeModal();

        }, 3000);

    });

});

/* -----------------------------
   Close Modal
------------------------------ */

function closeModal() {

    modal.style.display = "none";

    popupImage.src = "";

    clearTimeout(autoCloseTimer);

}

/* Close Button */

closeButton.addEventListener("click", closeModal);

/* Click Image */

popupImage.addEventListener("click", closeModal);

/* Click Background */

modal.addEventListener("click", function (e) {

    if (e.target === modal) {

        closeModal();

    }

});

/* ESC Key */

document.addEventListener("keydown", function (e) {

    if (e.key === "Escape") {

        closeModal();

    }

});


/* =====================================
   SEARCH
===================================== */

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keyup", function () {

    const keyword = this.value.toLowerCase();

    const rows = document.querySelectorAll("#materialTable tbody tr");

    rows.forEach(row => {

        const text = row.innerText.toLowerCase();

        if (text.indexOf(keyword) > -1) {

            row.style.display = "";

        }

        else {

            row.style.display = "none";

        }

    });

});


/* =====================================
   SORT TABLE
===================================== */

const headers = document.querySelectorAll("#materialTable th");

headers.forEach((header, index) => {

    if(index == headers.length-1) return;

    header.style.cursor = "pointer";

    header.addEventListener("click", () => {

        sortTable(index);

    });

});


function sortTable(columnIndex) {

    const table = document.getElementById("materialTable");

    const tbody = table.tBodies[0];

    const rows = Array.from(tbody.rows);

    const ascending = table.getAttribute("data-sort") !== "asc";

    rows.sort((a,b)=>{

        let x = a.cells[columnIndex].innerText.trim();

        let y = b.cells[columnIndex].innerText.trim();

        let nx = parseFloat(x);

        let ny = parseFloat(y);

        if(!isNaN(nx) && !isNaN(ny)){

            return ascending ? nx-ny : ny-nx;

        }

        return ascending
            ? x.localeCompare(y)
            : y.localeCompare(x);

    });

    rows.forEach(r=>tbody.appendChild(r));

    table.setAttribute("data-sort", ascending ? "asc":"desc");

}


/* =====================================
   ROW HOVER EFFECT
===================================== */

const rows = document.querySelectorAll("#materialTable tbody tr");

rows.forEach(row=>{

    row.addEventListener("mouseenter",()=>{

        row.style.transition=".25s";

    });

});


/* =====================================
   IMAGE PRELOAD
===================================== */

document.querySelectorAll(".photo-btn").forEach(btn=>{

    const img = new Image();

    img.src = btn.dataset.photo;

});


/* =====================================
   MOBILE DOUBLE TAP PREVENTION
===================================== */

let lastTap = 0;

document.addEventListener("touchend", function(event){

    const currentTime = new Date().getTime();

    const tapLength = currentTime - lastTap;

    if(tapLength < 300 && tapLength > 0){

        event.preventDefault();

    }

    lastTap = currentTime;

});


/* =====================================
   PAGE READY
===================================== */

window.addEventListener("load",()=>{

    console.log("Warehouse Material System Loaded Successfully.");

});