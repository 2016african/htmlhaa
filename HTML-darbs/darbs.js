const PI = 3.14;

const WriteBox = document.getElementById("WriteBox");
const IzvadButton = document.getElementById("IzvadButton");
const output = document.getElementById("output");



IzvadButton.addEventListener('click', ListenClick);
function ListenClick() {
    let r = WriteBox.value;
    let laukums = PI * 2 * r;

    output.innerText = "Laukums ir = " + laukums;


}

