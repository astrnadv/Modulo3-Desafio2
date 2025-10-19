document.getElementById("verificar").addEventListener("click", function () {
    const input1 = parseInt(document.getElementById("input1").value) || 0;
    const input2 = parseInt(document.getElementById("input2").value) || 0;
    const input3 = parseInt(document.getElementById("input3").value) || 0;

    const total = input1 + input2 + input3;
    const resultado = document.getElementById("resultado");

    if (total <= 10) {
        resultado.innerHTML = `Llevas <strong> ${total} </strong>stickers.`;
        resultado.style.color = "green";
    } else {
        resultado.innerHTML = "Llevas demasiados stickers.";
        resultado.style.color = "red";
    }
});