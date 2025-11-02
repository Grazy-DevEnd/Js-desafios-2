function f11() {
const primeiro = parseFloat(document.getElementById("nota1").value);
const segundo = parseFloat(document.getElementById("nota2").value);
const terceiro = parseFloat(document.getElementById("nota3").value);
const media = (primeiro + segundo + terceiro) / 3;
let msg;
if (media >= 7) msg = `Média: ${media.toFixed(2)} - Aprovado!`;
else if (media >= 5) msg = `Média: ${media.toFixed(2)} - Recuperação.`;
else msg = `Média: ${media.toFixed(2)} - Reprovado.`;
document.getElementById("resultado11").innerText = msg;
}

function f12() {
const idade = new Date().getFullYear() - parseInt(document.getElementById("anoNascimento").value);
document.getElementById("resultado12").innerText = idade >= 16 ? `Você tem ${idade} anos e pode votar.` : `Você tem ${idade} anos e não pode votar.`;
}

function f13() {
const numero = parseFloat(document.getElementById("numero13").value);
const msg = numero >= 10 && numero <= 50 ? "Está entre 10 e 50." : "Não está entre 10 e 50 ";
document.getElementById("resultado13").innerText = msg;
}

function f14() {
const numero = parseInt(document.getElementById("numero14").value);
const msg = numero % 5 === 0 ? `${numero} é múltiplo de 5.` : `${numero} não é múltiplo de 5.`;
document.getElementById("resultado14").innerText = msg;
}

function f15() {
const primeiro = parseFloat(document.getElementById("primeiro").value);
const segundo = parseFloat(document.getElementById("segundo").value);
const operacao = document.getElementById("operacao").value;
let resultado;
if (operacao === "+") resultado = primeiro + segundo;
else if (operacao === "-") resultado = primeiro - segundo;
else if (operacao === "*") resultado = primeiro * segundo;
else if (operacao === "/") resultado = primeiro / segundo;
else resultado = "Operação inválida!";
document.getElementById("resultado15").innerText = `Resultado: ${resultado}`;
}

function f16() {
const preco = parseFloat(document.getElementById("preco").value);
const precoFinal = preco - preco * 0.10;
document.getElementById("resultado16").innerText = `Preço com 10% de desconto: R$${precoFinal.toFixed(2)}`;
}

function f17() {
const numero = parseInt(document.getElementById("numero17").value);
const msg = numero % 3 === 0 && numero % 5 === 0 ? `${numero} é divisível por 3 e 5.` : `${numero} não é divisível por 3 e 5 ao mesmo tempo.`;
document.getElementById("resultado17").innerText = msg;
}

function f18() {
const idade = parseInt(document.getElementById("idade18").value);
let faixa;
if (idade <= 12) faixa = "Criança";
else if (idade <= 17) faixa = "Adolescente";
else if (idade <= 64) faixa = "Adulto";
else faixa = "Idoso";
document.getElementById("resultado18").innerText = `Faixa etária: ${faixa}`;
}

function f19() {
const primeiro1 = parseFloat(document.getElementById("primeiro1").value);
const segundo2 = parseFloat(document.getElementById("segundo2").value);
const terceiro3 = parseFloat(document.getElementById("terceiro3").value);
const maior = Math.max(primeiro1, segundo2, terceiro3);
const menor = Math.min(primeiro1, segundo2, terceiro3);
document.getElementById("resultado19").innerText = `Maior: ${maior} | Menor: ${menor}`;
}

function f20() {
const numero = parseFloat(document.getElementById("numero20").value);
const msg = numero > 0 && numero < 100 ? `${numero} é positivo e menor que 100.` : `${numero} não é positivo e menor que 100.`;
document.getElementById("resultado20").innerText = msg;
}