import deleteAccount from "./deleteAcc.service.js"
import { MESSAGES } from "../../../messages/messages.js"
import { apiResponse } from "../../../utils/response/apiRes.js"

async function deleteAccountController(req, res) {
    try {
        const { password } = req.body
        const user_id = req.user.id

        if (!password) {
            return res.status(400).json(apiResponse(
                false,
                MESSAGES.DELETE_INVALID_PASS
            ))
        }

        await deleteAccount(user_id, password)

        return res.status(200).json(apiResponse(
            true,
            MESSAGES.SUCCESS_DELETED_ACC
        ))

    } catch (error) {

        return res.status(500).json(apiResponse(
            false,
            MESSAGES.INTERNAL_SERVER_ERROR,
            error.message
        ))

    }
}

export default deleteAccountController