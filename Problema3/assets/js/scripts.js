const valor1 = document.querySelector('#valor1');
const valor2 = document.querySelector('#valor2');
const valor3 = document.querySelector('#valor3');
const boton = document.querySelector('#btn');
const resultado = document.querySelector('#resultado');


boton.addEventListener('click', () => {
    if (valor1.value === '9' && valor2.value === '1' && valor3.value === '1') {
        resultado.innerHTML = `Password <strong>1</strong> correcto`;
        resultado.style.color = "green";
    } else if(valor1.value === '7' && valor2.value === '1' && valor3.value === '4'){
        resultado.innerHTML = `Password <strong>2</strong> correcto`;
        resultado.style.color = "green";
    } else {
        resultado.innerHTML = `<strong>Password incorrecto</strong>`;
        resultado.style.color = "red";
    }
});
