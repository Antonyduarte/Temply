import { apiResponse } from "../utils/response/apiRes.js"

function ownerMiddleware(req, res, next) {
    if (req.user?.role !== "OWNER") {
        return res.status(403).json(apiResponse(
            false,
            "Acesso permitido apenas para proprietários."
        ))
    }

    next()
}

export default ownerMiddleware
