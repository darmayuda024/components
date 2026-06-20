const toggle = document.querySelector(".navbar-icon");
const navbar_details = document.querySelector(".navbar_details");

toggle.addEventListener("click", () => {
    navbar_details.classList.toggle("active");
});
