import express from "express"
const router = express.Router()
import verify from "../../../utils/verify/verify.js"

import loginController from "../login/login.controller.js"
import registerController from "../register/register.controller.js"
import { recoveryCode as forgotPassController } from "../forgotpassword/forgotPass.controller.js"
import resetPasswordController from "../resetPassword/resetPassword.controller.js"
import refreshTokenController from "../refresh/refresh.controller.js"
import authMiddleware from "../../../middlewares/auth.middleware.js"
import adminMiddleware from "../../../middlewares/admin.middleware.js"
import { authLimiter } from "../../../middlewares/rateLimit.middleware.js"
import  deleteAccountController  from "../deleteAccount/deleteAcc.controller.js"
import { companyRegister } from "../empresas/register/companyRegister.controller.js"

router.post("/login", authLimiter, loginController) // endpoint de login 
router.post("/register", 
    //authLimiter, 
    //authMiddleware, 
    //adminMiddleware, 
    verify, registerController) // endpoint de registro
router.post("/forgot-password", forgotPassController) // endpoint de forgotpassword
router.put("/reset-password", resetPasswordController.setPassword)

//registro de empresa+conta de usuário
router.post("/company-register", companyRegister)

// Não usa authMiddleware porque o access token pode já estar expirado.
router.post("/refresh", refreshTokenController.refreshAccessToken)
router.post("/logout", refreshTokenController.logout)

//delete account
router.delete("/delete-account", authMiddleware, deleteAccountController)

export default router
 
