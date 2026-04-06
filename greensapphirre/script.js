// ===== PLAY BUTTON (your existing feature) =====
const playButton = document.querySelector('.play-now-button');

if (playButton) {
    playButton.addEventListener('click', () => {
        window.location.href = 'https://youtu.be/maHNFDyy8-Q';
    });
}


// ===== MODAL LOGIC =====
const modal = document.getElementById("enquiryModal");
const openBtn = document.getElementById("openForm");
const closeBtn = document.querySelector(".close");
const downloadBtn = document.getElementById("downloadBtn");
const formTitle = document.getElementById("formTitle");

// ENQUIRE NOW
if (openBtn) {
    openBtn.addEventListener("click", () => {
        formTitle.innerHTML = `
            <span class="green">FILL ENQUIRY FORM</span>
        `;
        modal.style.display = "flex";
    });
}

// DOWNLOAD PLANS
if (downloadBtn) {
    downloadBtn.addEventListener("click", (e) => {
        e.preventDefault();
        formTitle.innerHTML = `
            <span class="green">FILL FORM TO</span><br>
            <span class="black">DOWNLOAD PLANS</span>
        `;
        modal.style.display = "flex";
    });
}

// CLOSE BUTTON
if (closeBtn) {
    closeBtn.addEventListener("click", () => {
        modal.style.display = "none";
    });
}

// CLOSE OUTSIDE
window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});

// AUTO OPEN ON REFRESH
window.addEventListener("load", () => {
    if (modal) {
        modal.style.display = "flex";
    }
});