import { MESSAGES } from "../../../../messages/messages.js"
import { apiResponse } from "../../../../utils/response/apiRes.js"
import { registerCompanyAndUser } from "./companyRegister.service.js"
import { EMAIL_REGEX, PHONE_REGEX } from "../../../../utils/regex/regex.js"

async function companyRegister(req, res) {

    try {
        const {name, 
            email, 
            password, 
            company} = req.body
        
        const {
            name: companyName,
            description,
            phone,
            address
        } = company || {}

        console.log("- Acessando body da requisição")

        if (!companyName || !description || !phone || !address) {
            return res.status(400).json(apiResponse(
                false,
                MESSAGES.EMPTY_DATA_MSG
            )) //Validação dos campos da empresa
        }

        console.log("- Validação dos dados da empresa concluídos...")

        if (!name || !email || !password) {
            return res.status(400).json(apiResponse(
                false,
                MESSAGES.EMPTY_DATA_MSG
            )) // validação dos dados do usuário
        }
        
        const MAILREGEX = EMAIL_REGEX.test(email)
        if (!MAILREGEX) {
            return res.status(400).json(apiResponse(
                false,
                MESSAGES.REGEX_MAIL
            ))
        }
        const PHONEREGEX = PHONE_REGEX.test(company.phone)
        if (!PHONEREGEX) {
            return res.status(400).json(
                apiResponse(
                    false,
                    MESSAGES.PHONE_REGEX_MESSAGE
                )
            )
        }

        console.log("- Validação dos dados do usuário concluído")
        await registerCompanyAndUser({
            name, 
            email, 
            password, 
            company
        })

        console.log("- Fazendo cadastro...\N Cadastro concluído");
        

        return res.status(200).json(apiResponse(
            true,
            MESSAGES.CREATED_ACC_MSG
        ))
        

    } catch (error) {
        console.error(error)

        return res.status(400).json(
            apiResponse(
                false,
                error.message
            )
        )
    }
}

export { companyRegister }