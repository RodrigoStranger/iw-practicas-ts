var _a;
function invertir(numero) {
    var resultado = 0;
    while (numero !== 0) {
        var digito = numero % 10;
        resultado = resultado * 10 + digito;
        numero = Math.floor(numero / 10);
    }
    return resultado;
}
(_a = document.getElementById('invertirBtn')) === null || _a === void 0 ? void 0 : _a.addEventListener('click', function () {
    var input = document.getElementById('numeroInput');
    var resultado = document.getElementById('resultado');
    var valor = parseInt(input.value, 10);
    if (isNaN(valor)) {
        resultado.textContent = 'Por favor ingresa un número válido.';
    }
    else {
        resultado.textContent = "Invertido: ".concat(invertir(valor));
    }
});
