import rateLimit from "express-rate-limit";
import "dotenv/config"
import { normalize } from "path";

const trustedIps = (process.env.RATE_LIMIT_WHITELIST || '')
    .split(',')
    .map(ip => ip.trim())
    .filter(Boolean);
// console.log(trustedIps)

export const generalLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, //rateLimit de 15 minutos
    limit: 100,
    skip: (req) => {
        const clientIp = normalize(req.ip)

        return (
            trustedIps.includes(clientIp) ||
            req.user?.role === "admin"
        )
    },
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: "Limite de requisições excedido. Tente novamente mais tarde"
})

export const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, //ratelimite de 15 mintutos
    limit: 5,
    skip: (req) => {
        const clientIp = normalize(req.ip)

        return trustedIps.includes(clientIp) || req.user?.role === "admin"
    },
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: "Limite de requisições excedido. Tente novamente mais tarde"
})