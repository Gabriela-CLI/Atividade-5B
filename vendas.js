let total = 0, quant = 0
let vendas, media

vendas = Number(prompt("Digite o valor da venda ou use 0 para encerrar"))
while (vendas != 0) {
    total = total + vendas
    quant = quant + 1
    vendas = Number(prompt("Digite o valor da venda ou use 0 para encerrar"))
}
media = total / quant

alert("Total vendido em R$" + total + "\nQuantidade de vendas:" + quant + "\nMédia de valor vendido em R$" + media)