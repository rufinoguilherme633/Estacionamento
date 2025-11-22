const express = require("express")

const bodyParser = require("body-parser")

const cors = require("cors")


const app = express()

const port = 8081;
const ProprieatioControler = require("./controllers/Proprietario")



app.use(bodyParser.urlencoded({extended:true}))

app.use(bodyParser.json())

app.use(cors())

app.use("/proprietarios", ProprieatioControler)


app.use((error,req,res,next)=>{
    console.log(error)
    res.statut(500).send("algo deu errado")
})



app.listen(port,()=>{
    console.log("servidor rodando na porta "+ port)
})