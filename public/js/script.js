// Smooth scroll
document.querySelectorAll("a[href^='#']").forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });
    });
});

// Mobile Menu Toggle
const toggleBtn = document.querySelector('.navbar-toggler');
if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
        document.querySelector('.navbar-collapse').classList.toggle("show");
    });
}

// Admin page notification
function toast(msg) {
    alert(msg);
}

// Delete confirmation
function confirmDelete() {
    return confirm("Are you sure you want to delete this?");
}

