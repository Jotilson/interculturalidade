const express = require("express");
const router = express.Router();
const controlerEmail = require("../controller/controlerEmail");
const middleware = require("../middleware/email")

router.get("/profile/validarEmail",middleware.enviarCodigo,controlerEmail.enviarCodigo);
router.get("/profile/validarCodigo",middleware.verificarCodigo,controlerEmail.verificarCodigo);

module.exports = router;