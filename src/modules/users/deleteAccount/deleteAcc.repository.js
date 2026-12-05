import pool from "../../../config/db/db.js"

async function findById(id) {
    const [result] = await pool.query("SELECT * FROM clientes WHERE id = ?", [id])

    return result[0]
}

async function deleteAccount(id) {
    const [result] = await pool.query("DELETE FROM clientes WHERE id = ?", [id])

    return result.affectedRows
}

export default {findById, deleteAccount}