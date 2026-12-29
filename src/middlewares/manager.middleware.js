import { apiResponse } from "../utils/response/apiRes.js"

function managerMiddleware(req, res, next) {
    if (req.user?.role !== "MANAGER") {
        return res.status(403).json(apiResponse(
            false,
            "Acesso permitido apenas para gerência."
        ))
    }

    next()
}

export default managerMiddleware
