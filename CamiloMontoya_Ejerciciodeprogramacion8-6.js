let numeros_para_introducir = parseInt(prompt("Cantidad de números a intruducir?: "));
let numeros = [];
let min = undefined;

for (let i = 0; i < numeros_para_introducir; ) {
    let numero = parseInt(prompt("Ingrese un entero no negativo: "));

    if (isNaN(numero) || numero < 0) {
        alert("Numero invalido.");
        continue;
    }

    numeros[i] = numero;
    i++;
}

min = numeros[0];

for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] < min) {
        min = numeros[i];
    }
}

alert("El entero menor es: " + min);
