//Toda vez que instalamos  uma dependência temos que importá-la
const express = require("express");
const cors = require("cors");

//Criando a instância (dar nome a uma função) da aplicação express;
const app = express();

//Definindo a porta da aplicação que irá executar
const port = 5001;

//CONFIGURAR O EXPRESS PARA REQUISIÇÕES EM JSON
app.use(express.json());

//HABILITA O CORS PARA ACEITAR REQUISIÇÕES DA APLICAÇÃO
app.use(cors());

//TABELA DE PREÇOS (vai simular nosso BD)
const precos={
    bicicleta: 0.80,
    carro: 0.95,
    drone:1.20
}

//CRIANDO A ROTA DA APLICAÇÃO
app.post("/calcularfrete",(req,res)=>{
    //Desestruturação para extrair as variáveis da aplicação, acessar propriedades de outros lugares
    const{distancia,tipoTransporte} = req.body;

    if(distancia === undefined || tipoTransporte === undefined)//=== compara e verifica o tipo da var
    {
    return res.status(400).json({error:"Distância e transporte obrigatórios"}) //Console.log mais profissional, traz o erro do cliente (400 a 499)
    } 

    const precoPorKM = precos[tipoTransporte.toLowerCase()];
    if(precoPorKM === undefined){
        return res.status(400).json({error:"Tipo de transporte inválido"})
    }

    //Calcular o valor total do frete
    const valorTotal = distancia * precoPorKM;

    res.json({valorTotal: valorTotal.toFixed(2)}) //Fixa para 2 casas decimais
})

app.listen(port,()=>{
    console.log(`Servidor rodando na porta ${port}`)
})