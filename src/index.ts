const form = document.querySelector("#survey") as HTMLFormElement;
const text = document.querySelector("#answer-block") as HTMLDivElement;

enum Color {
    red = 'red',
    green ='green',
    blue = 'blue'
}

form.addEventListener('submit', (event) => {
    event.preventDefault();
    const nameInput = document.querySelector("#get-name") as HTMLInputElement;
    const ageInput = document.querySelector("#get-age") as HTMLInputElement;
    const hobbyInput = document.querySelector("#get-hobby") as HTMLInputElement;
    const experienceInput = document.querySelector("#get-experience") as HTMLInputElement;
    const bgColor = document.querySelector("#choose") as HTMLSelectElement;

    const nameUser: string = String(nameInput.value);
    const ageUser: number = Number(ageInput.value);
    const hobbyUser: string = String(hobbyInput.value);
    const experienceUser: number = Number(experienceInput.value);

    function sendMessage (nameUser: string, ageUser: number, hobbyUser: string, experienceUser: number): string {
        let messageExperience : string;
        if(experienceUser > 5){
            messageExperience = `Вау, ти справжній експерт у ${hobbyUser}.`;
        }
        else if(1 < experienceUser && experienceUser <= 5){
            messageExperience = `Чудово, ти вже маєш досвід у ${hobbyUser}.`;
        }
        else{
            messageExperience = `Все попереду! Починати нове хобі - це цікаво.`;
        }
        const messageSend: string = `Привіт, ${nameUser}! Тобі ${ageUser} роки. Твоє хобі - ${hobbyUser}. ${messageExperience}`;
        console.log(messageSend);
        text.innerText = messageSend;
        return messageSend;
    }
    sendMessage(nameUser,ageUser,hobbyUser,experienceUser);
    const selectedColor = bgColor.value as keyof typeof Color;
    document.body.style.backgroundColor = Color[selectedColor];
});