//Toda vez que instalamos  uma dependência temos que importá-la
const express = require("express");
const cors = require("cors");

//Criando a instância (dar nome a uma função) da aplicação express;
const app = express();

//Definindo a porta da aplicação que irá executar
const port = 5001;

app.listen(port,()=>{
    console.log(`Servidor rodando na porta ${port}`)
})