const nodemailer = require("nodemailer");

function correoListo() {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_PASS && (process.env.SMTP_USER || process.env.ADMIN_EMAIL));
}

function transporte() {
  const port = Number(process.env.SMTP_PORT || 587);
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: {
      user: process.env.SMTP_USER || process.env.ADMIN_EMAIL,
      pass: process.env.SMTP_PASS,
    },
  });
}

async function enviarCodigo(destino, codigo) {
  if (!correoListo()) {
    const error = new Error("Correo no configurado");
    error.status = 503;
    error.codigo = "correo";
    throw error;
  }
  const from = process.env.SMTP_FROM || process.env.SMTP_USER || process.env.ADMIN_EMAIL;
  await transporte().sendMail({
    from,
    to: destino,
    subject: "Código para tu contraseña de Darkline",
    text: [
      "Darkline Ink Gallery",
      "",
      "Tu código para elegir una contraseña nueva es: " + codigo,
      "",
      "Dura 15 minutos y solo sirve una vez.",
      "Si no pediste este código, ignora este mensaje.",
    ].join("\n"),
  });
}

module.exports = { correoListo, enviarCodigo };
