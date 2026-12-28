import { MESSAGES } from "../../../../messages/messages.js"
import { findByEmail, createUser, createCompany, companyUser, companyExists, phoneExists } from "./companyRegister.repository.js"
import bcrypt from "bcrypt"
import pool from "../../../../config/db/db.js"

async function registerCompanyAndUser({
    name,
    email,
    password,
    company: {
        name: companyName,
        description,
        phone,
        address
    }
}) {
    
    console.log("Acessando service...");
    

    const connection = await pool.getConnection()

    console.log("Criando connection com o pool");
    

    try {
        console.log("- Entrando no trycatch")

        await connection.beginTransaction()

        console.log("- Verificando se já existe algum cadastro...")
        const findUser = await findByEmail(email, connection)
        if(findUser) {
            throw new Error(MESSAGES.MAIL_ALREADY_EXISTS)
        }
        //hash da senha 
        let saltRounds = 10
        let hashedPass = await bcrypt.hash(password, saltRounds)
        
        //criação do usuário
        const userId = await createUser(name, email, hashedPass, connection)

        console.log("- Inserindo usuário no banco de dados...")

        //criação da Empresa
        const checkCompany = await companyExists(companyName, connection)
        if(checkCompany) {
            throw new Error(MESSAGES.COMPANY_ALREADY_EXISTS)
        }

        console.log("- Verificando existencia da empresa...");
        
        const checkPhone = await phoneExists(phone, connection)
        if(checkPhone) {
            throw new Error(MESSAGES.PHONE_ALREADY_EXISTS)
        }
        const companyId = await createCompany(companyName, description, phone, address, connection)
        

        console.log("- Criando empresa")

        await companyUser(userId, companyId, companyName, connection)
        console.log("- Conectando usuário com a empresa...")

        await connection.commit()

        return {
            userId,
            companyId
        }
        
    } catch (error) {
        console.log("- Entrou no Catch")
        await connection.rollback()
        throw error

    } finally {

        connection.release()

    }

}

export { registerCompanyAndUser }