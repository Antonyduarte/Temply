import rateLimit from "express-rate-limit";
import app from "../app";
import {MESSAGES} from '../messages/messages'

export const generalLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, //rateLimit de 15 minutos
    limit: 100,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: MESSAGES.RATE_LIMIT_MSG
})

export const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, //ratelimite de 15 mintutos
    limit: 5,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: MESSAGES.RATE_LIMIT_MSG
})