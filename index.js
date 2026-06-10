/*
1- npm init 
2- npm i express
3- Extenção "RapidAPI Client"
4-
*/


const express = require("express")
const app = express()
const port = 3000
app.get("/ola", (req, res)=>{
    res.json({resposta: "Olá Mundo!"})
})
app.get("/perfil", (req, reso)=>{
    reso.json({resposta: "Nome: Gustavo, Idade: 15, Cidade: Ponta Grossa"})
})
app.listen(port, ()=>{
    console.log("API executando na porta " + port)
})