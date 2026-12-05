import deleteRepo from "./deleteAcc.repository.js"
import { MESSAGES } from "../../../messages/messages.js"
import bcrypt from "bcrypt"

async function deleteAccountService(id, password) {
    try {
        const user = await deleteRepo.findById(id)
        if (!user) {
            throw Error(MESSAGES.USER_NOT_FOUND)
        }

        const passVerify = await bcrypt.compare(password, user.password)

        if (!passVerify) {
            throw Error(MESSAGES.DELETE_INVALID_PASS)
        }

        await deleteRepo.deleteAccount(id)
        
    } catch(error) {

        throw Error("Erro na requisição. " + error.message, {cause: error})

    }

}

export default deleteAccountService