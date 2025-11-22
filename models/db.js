const mongoose = require("mongoose")


mongoose.connect("mongodb://localhost:27017/estacionamento",{
})


const db = mongoose.connection
db.on("error",console.error.bind(console,"erro  de conexão com MongoDb"))

db.once("open", ()=>  console.log("conexão estabelecida com sucesso"))


module.exports = db