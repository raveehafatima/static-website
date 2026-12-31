// Welcome button functionality

const welcomeBtn = document.getElementById("welcomeBtn");

welcomeBtn.addEventListener("click", function () {
    alert("Welcome to My Website! Thanks for visiting.");
});

// Display current year in footer
const footer = document.querySelector("footer p");

footer.innerHTML = `&copy; ${new Date().getFullYear()} My Website. All Rights Reserved.`;

console.log("Website loaded successfully!");
