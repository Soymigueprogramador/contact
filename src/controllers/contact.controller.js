import { contactSchema } from '../utils/validate.js';
import { sendEmail } from '../services/email.service.js';

export const handleContact = async (req, res) => {
  try {
    const parsed = contactSchema.parse(req.body);

    await sendEmail(parsed);

    return res.status(200).json({
      message: "Mensaje enviado correctamente",
    });

  } catch (error) {
    if (error.name === "ZodError") {
      return res.status(400).json({
        error: "Datos inválidos",
        details: error.errors,
      });
    }

    return res.status(500).json({
      error: "Error interno del servidor",
    });
  }
};