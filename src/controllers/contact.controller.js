import { contactSchema } from '../utils/validate.js';
import { sendEmail } from '../services/email.service.js';

export const handleContact = async (req, res) => {
    try {
        const parsed = contactSchema.parse(req.body);

        await sendEmail(parsed);

        res.status(200).json({ message: "Mensaje enviado correctamente" });
    } catch (error) {
        res.status(400).json({
            error: 'Error al enviar el mensaje',
            details: error.message,
        });
    }
};