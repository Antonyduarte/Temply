import pool from "../../../../config/db/db.js"

async function findByEmail(email, connection) {
    const [rows] = await connection.query("SELECT * FROM users WHERE email = ?", [email]);
    return rows[0]
}
    // 1. Validar dados
    // 2. Verificar se o email do proprietário já existe
    // 3. Criar usuário
    // 4. Criar empresa
    // 5. Criar vínculo em company_users com role OWNER
    // 6. Criar assinatura PENDING, se aplicável

async function createUser(name, email, password, connection) {
    
    const [result] = await connection.query("INSERT INTO users (name, email, password) VALUES (?, ?, ?)", [name, email, password])
    
    return result.insertId
}

async function createCompany(companyName, description, phone, address, connection) {
    
    const [result] = await connection.query("INSERT INTO companies (name, description, phone, address) VALUES (?, ?, ?, ?)", [companyName, description, phone, address])
    
    return result.insertId

}

async function companyUser(user_id, company_id, company_name, connection) {
    
    const [result] = await connection.query("INSERT INTO company_users (user_id, company_id, company_name, role) VALUES (?, ?, ?, ?)", [user_id, company_id, company_name , "OWNER"] )

    return result

}

async function companyExists(companyName, connection) {
    const [rows] = await connection.query("SELECT * FROM companies WHERE name = ?", [companyName])

    return rows[0]
}

async function phoneExists(phone, connection) {
    const [rows] = await connection.query("SELECT * FROM companies WHERE phone = ?", [phone])

    return rows[0]
}

export { findByEmail, createUser, createCompany, companyUser, companyExists, phoneExists }