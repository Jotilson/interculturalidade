const controller = require("../controller/controlerEmail")


async function enviarCodigo(req, res, next) {
   if(!req.body.email) {
      return res.status(400).json({ message: "Email é necessário." });
   } 
       // Enviar o código de confirmação para o email do cliente
       controller.enviarCodigo
          next();
}

async function verificarCodigo(req, res, next) {
   if(!req.body.codigoEmail) {
      return res.status(400).json({ message: "Código é necessário." });
   }
   if(!req.body.email) {
      return res.status(400).json({ message: "Email é necessário." });
   } 
    // Verificar o código de confirmação enviado pelo cliente
    controller.verificarCodigo
   next();
}

module.exports = { enviarCodigo, verificarCodigo };