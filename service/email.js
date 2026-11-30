
const crypto = require("crypto");
const transporter = require("../config/email");


async function enviarCodigo(emailCliente) {
    try {
        const codigo = crypto.randomInt(100000, 1000000).toString();

        const info = await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: emailCliente,
            subject: "Código de confirmação",
            text: `O teu código de confirmação é: ${codigo}`
        });

        console.log("Email enviado com sucesso!");
        console.log("Message ID:", info.messageId);

        return codigo;

    } catch (error) {
        console.error("Erro original do Nodemailer:", error);
        throw new Error("Erro ao enviar o código de verificação");
    }
}

module.exports = { enviarCodigo };


async function verificarCodigo(codigoEnviado, codigoRecebido) {
    return String(codigoEnviado) === String(codigoRecebido);
}

module.exports = {
    enviarCodigo,
    verificarCodigo
};
