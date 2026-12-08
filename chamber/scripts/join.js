// Set application timestamp
const timestamp = document.querySelector(”#timestamp”);

if (timestamp) {
    timestamp.value = new Date().toISOString();
}

// Open membership dialogs
const membershipButtons = document.querySelectorAll(”[data - modal]”);

membershipButtons.forEach(button => {
    button.addEventListener(“click”, () => {
        const modalId = button.dataset.modal;
        const modal = document.getElementById(modalId);

        if (modal) {
            modal.showModal();
        }
    });

});

// Close membership dialogs
const closeButtons = document.querySelectorAll(”.close - modal”);

closeButtons.forEach(button => {
    button.addEventListener(“click”, () => {
        const dialog = button.closest(“dialog”);

        if (dialog) {
            dialog.close();
        }
    });

});