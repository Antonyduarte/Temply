import registerService from "./register.service.js"
import * as apiRes from "../../../utils/response/apiRes.js"
import { MESSAGES } from "../../../messages/messages.js"

async function register(req, res) {
    try {
        const { name, email, password } = req.body
        // if (senha.length <= 8) {
        //     return res.status(400).json(apiRes.apiResponse(
        //         false,
        //         MESSAGES.SENHA_LENGTH
        //     ))
        // }
        //                  Verificação do tramanho da senha feita no arquivo utils/verify/verify.js

        const newUser = await registerService(name, email, password)

        return res.status(201).json(apiRes.apiResponse(true, "Conta registrada com sucesso"))
    }
    catch (error) {
 
        if (error.message === "EMAIL_ALREADY_EXISTS") {
            return res.status(400).json(apiRes.apiResponse(
                false,
                "Email já em uso"
            ))
        } else {
            return res.status(500).json(apiRes.apiResponse(
                false,
                MESSAGES.INTERNAL_ERROR_MSG
            ))
        }
    }
}

export default register
