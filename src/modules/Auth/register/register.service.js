import * as registerRepo from "./register.respository.js"
import bcrypt from "bcrypt"
import * as responses from "../../../utils/response/apiRes.js"
import { MESSAGES } from "../../../messages/messages.js"

async function userRegister(name, email, password) {

    let emailExists = await registerRepo.findByEmail(email)
    if (emailExists) {
        throw new Error("EMAIL_ALREADY_EXISTS")
    }

    let saltRounds = 10
    const hashedPass = await bcrypt.hash(password, saltRounds)

    const user = await registerRepo.userRegister(name, email, hashedPass)

    return responses.apiResponse(true, "Conta registrada com sucesso")
}

export default userRegister
