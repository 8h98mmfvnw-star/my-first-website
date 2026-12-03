let count = 0;

function increaseCount() {
    count = count + 1;
    document.getElementById("count").textContent = count;
}
function changeTheme() {
    document.body.classList.toggle("dark-mode");
}
function myMessage() {
    alert("Добро пожаловать на мой сайт!");
}
function greetUser() {
    let name = document.getElementById("userName").value;

    alert("Привет, " + name + "!");
}