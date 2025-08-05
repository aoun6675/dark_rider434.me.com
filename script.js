
const ownerEmail = "aounasif6675@gmail.com";
const ownerPhone = "03005702588";

function login() {
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;

    localStorage.setItem("email", email);
    localStorage.setItem("phone", phone);

    checkUser();
}

function logout() {
    localStorage.removeItem("email");
    localStorage.removeItem("phone");
    location.reload();
}

function checkUser() {
    const email = localStorage.getItem("email");
    const phone = localStorage.getItem("phone");

    if (email === ownerEmail && phone === ownerPhone) {
        document.getElementById("owner-panel").classList.remove("hidden");
        document.getElementById("user-panel").classList.add("hidden");
    } else if (email && phone) {
        document.getElementById("owner-panel").classList.add("hidden");
        document.getElementById("user-panel").classList.remove("hidden");
    }
}

function addPremium() {
    const serverIP = document.getElementById("server-ip").value;
    const discordLink = document.getElementById("discord-link").value;

    if (serverIP && discordLink) {
        alert("Premium Added!\nServer IP: " + serverIP);
        document.getElementById("discord-anchor").href = discordLink;
    } else {
        alert("Please enter both Server IP and Discord Link.");
    }
}

function buyPremium() {
    alert("Payment method: JazzCash / EasyPaisa only.\nContact admin to complete the payment.");
}

window.onload = checkUser;
