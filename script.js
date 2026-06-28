const ham = document.querySelector('#ham');
const sidebar = document.querySelector('.sidebar');
const cross = document.querySelector("#cross");
const header = document.querySelector("#header");

ham.addEventListener("click", () => {
    sidebar.classList.add("active");
    header.style.display = "none";
});

cross.addEventListener("click", () => {
    sidebar.classList.remove("active");
    header.style.display = "flex";
});