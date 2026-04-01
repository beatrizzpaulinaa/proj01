let numero= Number (prompt("Digite um número:"));
// simbolo de negação
//is NaN: is not number(verifica se NÃO é um numero)
if (!isNaN(numero)) {
    if (numero >= 100 ) {
        let desconto = ValorCompra * 0.10;
        // 10% do valor
        let total = ValorCompra - desconto;

        alert ("Você ganhou um desconto de 10%!");
        alert ("Valor do desconto: R$" + desconto.toFixed(2));
        alert ("Valor total com desconto: R$" + total.toFixed(2));
    } else {
        alert("Compra abaixo de R$100. sem desconto");
        alert("Valor total: R$" + ValorCompra.toFixed(2));
    }
} else {
    alert("Você mão digitou um número válido!");
}