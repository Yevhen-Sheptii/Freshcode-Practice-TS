"use strict";
const form = document.querySelector("#survey");
const text = document.querySelector("#answer-block");
var Color;
(function (Color) {
    Color["red"] = "red";
    Color["green"] = "green";
    Color["blue"] = "blue";
})(Color || (Color = {}));
form.addEventListener('submit', (event) => {
    event.preventDefault();
    const nameInput = document.querySelector("#get-name");
    const ageInput = document.querySelector("#get-age");
    const hobbyInput = document.querySelector("#get-hobby");
    const experienceInput = document.querySelector("#get-experience");
    const bgColor = document.querySelector("#choose");
    const nameUser = String(nameInput.value);
    const ageUser = Number(ageInput.value);
    const hobbyUser = String(hobbyInput.value);
    const experienceUser = Number(experienceInput.value);
    function sendMessage(nameUser, ageUser, hobbyUser, experienceUser) {
        let messageExperience;
        if (experienceUser > 5) {
            messageExperience = `Вау, ти справжній експерт у ${hobbyUser}.`;
        }
        else if (1 < experienceUser && experienceUser <= 5) {
            messageExperience = `Чудово, ти вже маєш досвід у ${hobbyUser}.`;
        }
        else {
            messageExperience = `Все попереду! Починати нове хобі - це цікаво.`;
        }
        const messageSend = `Привіт, ${nameUser}! Тобі ${ageUser} роки. Твоє хобі - ${hobbyUser}. ${messageExperience}`;
        console.log(messageSend);
        text.innerText = messageSend;
        return messageSend;
    }
    sendMessage(nameUser, ageUser, hobbyUser, experienceUser);
    const selectedColor = bgColor.value;
    document.body.style.backgroundColor = Color[selectedColor];
});
