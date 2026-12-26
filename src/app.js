import "dotenv/config"
import express from "express"
import cors from "cors"
import { apiResponse } from "./utils/response/apiRes.js"
import { authLimiter, generalLimiter } from "./middlewares/rateLimit.middleware.js"

const app = express()

//rate limit global
// app.use(generalLimiter)

//arquivos estáticos
app.use(express.static("public"))

//configurações
app.use(cors({
    origin: process.env.CORS_ROUTE
}))

app.use(express.json())

app.use((req, res, next) => {
    if (req.app.locals.systemAvailable === false) {
        return res.status(503).json(apiResponse(
            false,
            "Servidor está offline"
        ))
    }  

    next()
})

//Rota HOME TEMPORARIA
app.get("/", (req, res) => {
    res.status(200).json(apiResponse(
        true,
        "Servidor online"
    ))
})

// Rotas de autenticação
import authRoutes from "./modules/Auth/routes/auth.routes.js"
app.use("/auth", authRoutes)

//Rotas de agendamentos/agenda
import agendaRoutes from "./modules/agendamentos/agenda.routes.js"
app.use("/agendamento", agendaRoutes)


import notFound from "./middlewares/notFound.middleware.js"
app.use(notFound)

export default app
