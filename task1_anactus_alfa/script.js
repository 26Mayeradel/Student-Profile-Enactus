const profileCard = document.getElementById("profileCard");
const studentName = document.getElementById("studentName");
const message = document.querySelector(".message");
const skillsList = document.getElementById("skillsList");
const buttons = document.querySelectorAll("button");


const cardId = profileCard.getAttribute("id");


message.textContent = "Welcome to my student card!";
studentName.innerHTML = "Mayer Adel <span>(Student)</span>";
studentName.style.color = "#315b91";

profileCard.classList.add("profile-ready");

if (profileCard.classList.contains("profile-ready")) {
    message.textContent = "Your profile is ready.";
}

profileCard.classList.remove("profile-ready");


document.getElementById("themeBtn").addEventListener("click", function () {
    profileCard.classList.toggle("dark");
});


document.getElementById("changeNameBtn").addEventListener("click", function () {
    studentName.textContent = "Mayer Adel";
    message.textContent = "Name changed successfully.";
});


document.getElementById("highlightBtn").addEventListener("click", function () {
    profileCard.classList.toggle("highlight");
});


document.getElementById("addSkillBtn").addEventListener("click", function () {
    const newSkill = document.createElement("li");
    newSkill.textContent = "Problem Solving";
    skillsList.appendChild(newSkill);

    message.textContent = "Problem Solving was added.";
});

// Set the cursor for all buttons
buttons.forEach(function (button) {
    button.style.cursor = "pointer";
});


const extraSkills = ["C++", "Python", "Git"];

for (let i = 0; i < extraSkills.length; i++) {
    const skill = document.createElement("li");
    skill.textContent = extraSkills[i];
    skillsList.appendChild(skill);
}
