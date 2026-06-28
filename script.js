let main = document.querySelector(".home");
let curriculum = document.querySelector(".about");
let contact = document.querySelector(".contact");

main.addEventListener("click" , () =>{ 
    document.querySelector(".main-page").scrollIntoView({
        behavior : "smooth"
    })
});

curriculum.addEventListener("click" , () =>{ 
    document.querySelector(".curriculum").scrollIntoView({
        behavior : "smooth"
    })
});

contact.addEventListener("click" , () =>{ 
    document.querySelector(".contact-board").scrollIntoView({
        behavior : "smooth"
    })
});


const themeBtn = document.getElementById("theme-btn");

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeBtn.textContent = "☀️ Light Mode";
} else {
    themeBtn.textContent = "🌙 Dark Mode";
}

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeBtn.textContent = "☀️ Light Mode";
        localStorage.setItem("theme", "dark");
    } else {
        themeBtn.textContent = "🌙 Dark Mode";
        localStorage.setItem("theme", "light");
    }
});

console.log("all thing is right");