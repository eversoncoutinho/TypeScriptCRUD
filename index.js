const express = require('express')

const server = express();

server.use(express.json());

const cursos = ["teste", "icansicn", "ooiioio"]

//GET
server.get('/test/:index', (req, res)=>{
    const{index}= req.parms;
    return res.json(cursos[index])
})

//retorna todos os valores
server.get('/test', (req, res)=>{
   
    return res.json(cursos)
})


//criar novo valor

//atualizar valor

//remover valor

server.listen(3000)