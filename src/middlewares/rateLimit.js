// Anti spam
import rateLimit from "express-rate-limit";

export const contactLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 20,
    message: 'Son muchos intentos, volve despues'
});