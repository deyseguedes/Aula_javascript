const PI = 3.14 //const não pode ser reatribuída, redeclarada ou seja, é uma variável imutável.
console.log(PI)



let contador = 0 //let pode ser reatribuída, mas não redeclarada no mesmo escopo.
contador = 1
console.log(contador)



//var idade = 20 //var pode ser reatribuída e redeclarada.
//var idade = 21
//console.log(idade)  


{
    let nome = 'João'
    console.log(nome) //A variável nome só pode ser acessada dentro desse bloco.
}

// A VARIAVEL VAR TEM ESCOPO DE FUNÇÃO, OU SEJA, SE FOR DECLARADA DENTRO DE UMA FUNÇÃO, NÃO PODERÁ SER ACESSADA FORA DELA. 
// JÁ O LET E CONST TEM ESCOPO DE BLOCO, 
// OU SEJA, SÓ PODEM SER ACESSADAS DENTRO DO BLOCO ONDE FORAM DECLARADAS.
//CONSOLE.LOG SERVE PARA MOSTRAR ALGO NO CONSOLE DO NAVEGADOR.

//OPERADORES EM JAVASCRIPT

let soma = 5 + 3 //adição
let subtracao = 5 - 3 //subtração
let multiplicacao = 5 * 3 //multiplicação
let divisao = 5 / 3 //divisão
let modulo = 5 % 3 //resto da divisão
console.log(soma)
console.log(subtracao)
console.log(multiplicacao)
console.log(divisao)
console.log(modulo)

//OPERADORES DE COMPARAÇÃO

let maiorQue = 5 > 3 //maior que
let menorQue = 5 < 3 //menor que
let maiorOuIgual = 5 >= 3 //maior ou igual a
let menorOuIgual = 5 <= 3 //menor ou igual a
let igualA = 5 == 5 //igual a
let diferenteDe = 5 != 3 //diferente de
console.log(maiorQue)
console.log(menorQue)
console.log(maiorOuIgual)   
console.log(menorOuIgual)
console.log(igualA)
console.log(diferenteDe)
//OPERADORES LÓGICOS

let e = true && false //AND
let ou = true || false //OR
let nao = !true //NOT
console.log(e)
console.log(ou)
console.log(nao)
//OPERADORES DE ATRIBUIÇÃO
let a = 5 //atribuição
a += 3 //adição e atribuição
a -= 3 //subtração e atribuição
a *= 3 //multiplicação e atribuição
a /= 3 //divisão e atribuição
a %= 3 //módulo e atribuição
console.log(a)
//OPERADORES DE STRING
let saudacao = 'Olá, ' + 'mundo!' //concatenação
console.log(saudacao)

//IF...ELSE

let idade = 18;

if (idade >= 18) {
  console.log("Pode dirigir e votar.");
} else if (idade >= 16) {
  console.log("Pode votar, mas não dirigir.");
} else {
  console.log("Não pode dirigir nem votar.");
}

//OPERADOR TERNÁRIO
let status = (idade >= 18) ? "Adulto" : "Menor de idade"; //Se a condição for verdadeira, atribui "Adulto", senão "Menor de idade".
// ESSA ? SIGNIFICA "SE" E O : SIGNIFICA "SENÃO"

console.log(status);

//SWITCH...CASE
let diaSemana = 3; 
let nomeDia;

switch (diaSemana) {
  case 1:
    nomeDia = "Domingo";
    break; 
  case 2:
    nomeDia = "Segunda";
    break;
  case 3:
    nomeDia = "Terça";
    break;
  default:
    nomeDia = "Dia inválido";
}

console.log(nomeDia);


