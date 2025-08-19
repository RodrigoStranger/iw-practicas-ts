function invertirNum(numero: number): number {
  let resultado: number = 0;
  while (numero !== 0) {
    let digito: number = numero % 10;
    resultado = resultado * 10 + digito;
    numero = Math.floor(numero / 10);
  }
  return resultado;
}

document.getElementById('invertirBtn')?.addEventListener('click', () => {
  const input = document.getElementById('numeroInput') as HTMLInputElement;
  const resultado = document.getElementById('resultado');
  const valor = parseInt(input.value, 10);
  if (isNaN(valor)) {
    resultado!.textContent = 'Por favor ingresa un número válido.';
  } else {
    resultado!.textContent = `Invertido: ${invertirNum(valor)}`;
  }
});