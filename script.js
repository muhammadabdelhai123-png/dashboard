const toggleBtn = document.getElementById("themeToggle");
const body = document.body;


if (localStorage.getItem("mode") === "light") {
    body.classList.add("light");
    toggleBtn.textContent = "☀️";
}


toggleBtn.onclick = () => {
    body.classList.toggle("light");

    if (body.classList.contains("light")) {
        toggleBtn.textContent = "☀️";
        localStorage.setItem("mode", "light");
    } else {
        toggleBtn.textContent = "🌙";
        localStorage.setItem("mode", "dark");
    }
};
