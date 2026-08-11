function calculate() {
    let num = Number(document.getElementById("input").value);
    let ansElement = document.getElementById("ans");
   
    ansElement.innerHTML = "";

    for (let i = 1 ; i <= 10; i++) {
        ansElement.innerHTML += `${num} &times ${i} = ${num * i}<br>`;
    }
}