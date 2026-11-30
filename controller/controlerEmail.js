const email = require("../service/email");


async function enviarCodigo(req, res){

    const cdConfirmcao = await email.enviarCodigo(req.body.email);
    res.status(200).json({ message: "Foi enviada uma mensagem de confirmação para o seu email."});
    process.env.CD_CONFIRMCAO = cdConfirmcao;
}

async function verificarCodigo(req, res) {

  const isCodigoValid = await email.verificarCodigo(req.body.codigoEmail, process.env.CD_CONFIRMCAO);
   if (!isCodigoValid) {
      return res.status(400).json({ message: "Código inválido." });
   }
    res.status(200).json({ message: "Código verificado com sucesso." });
}

module.exports = { enviarCodigo, verificarCodigo };