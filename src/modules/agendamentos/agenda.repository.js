import pool from "../../config/db/db.js"
import { MESSAGES } from "../../messages/messages.js"

const connection = pool

async function agendar(userId, companyId, description, appointmentDate, appointmentTime) {
    const [result] = await connection.query(
        `INSERT INTO appointments (user_id, company_id, description, appointment_date, appointment_time)
         SELECT ?, ?, ?, ?, ?
         WHERE TIMESTAMP(?, ?) > NOW() AND ? > '09:00:00' AND ? < '18:00:00'`,
        [userId, companyId, description, appointmentDate, appointmentTime, appointmentDate, appointmentTime, appointmentTime, appointmentTime]
    )

    if (result.affectedRows === 0) {
        throw Error(MESSAGES.INVALID_DATA)
    }

    return result
}

async function horarioVerify(companyId, appointmentDate, appointmentTime, intervalMinutes, appointmentId = null, userId = null) {
    const parameters = companyId === null && appointmentId
        ? [appointmentId, userId]
        : [companyId]
    parameters.push(
        appointmentDate,
        appointmentTime,
        intervalMinutes,
        intervalMinutes,
        appointmentDate,
        appointmentTime
    )

    let query = `
        SELECT id
        FROM appointments
        WHERE company_id = ${companyId === null && appointmentId
            ? "(SELECT company_id FROM appointments WHERE id = ? AND user_id = ?)"
            : "?"}
          AND status IN ('PENDING', 'CONFIRMED')
          AND TIMESTAMP(appointment_date, appointment_time) < DATE_ADD(TIMESTAMP(?, ?), INTERVAL ? MINUTE)
          AND DATE_ADD(TIMESTAMP(appointment_date, appointment_time), INTERVAL ? MINUTE) > TIMESTAMP(?, ?)
    `

    if (appointmentId) {
        query += " AND id <> ?"
        parameters.push(appointmentId)
    }

    query += " LIMIT 1"

    const [rows] = await connection.query(query, parameters)
    return rows[0] || null
}

async function getAgenda(userId) {
    const [rows] = await connection.query(
        `SELECT id, user_id, company_id, description, appointment_date, appointment_time, status
         FROM appointments
         WHERE user_id = ?`,
        [userId]
    )

    return rows
}

async function getAllAgenda() {
    const [rows] = await connection.query(`
        SELECT
            appointments.id,
            appointments.user_id,
            appointments.company_id,
            appointments.description,
            appointments.appointment_date,
            appointments.appointment_time,
            appointments.status,
            users.name AS user_name,
            users.email AS user_email,
            companies.name AS company_name
        FROM appointments
        INNER JOIN users ON users.id = appointments.user_id
        INNER JOIN companies ON companies.id = appointments.company_id
        ORDER BY appointments.appointment_date ASC, appointments.appointment_time ASC
    `)

    return rows
}

async function deleteAgenda(id, userId) {
    const [result] = await connection.query(
        "DELETE FROM appointments WHERE id = ? AND user_id = ?",
        [id, userId]
    )

    return result
}

async function editAgenda(appointmentDate, appointmentTime, id, userId) {
    const [result] = await connection.query(`
        UPDATE appointments
        SET appointment_date = ?, appointment_time = ?
        WHERE id = ? AND user_id = ?
          AND TIMESTAMP(CONCAT(?, ' ', ?)) > NOW()`,
        [appointmentDate, appointmentTime, id, userId, appointmentDate, appointmentTime]
    )

    if (result.affectedRows === 0) {
        throw Error(MESSAGES.INVALID_DATA)
    }

    return result
}

async function getHorariosDisponiveis(companyId, appointmentDate, intervalMinutes, startTime, endTime) {
    const query = `
        WITH RECURSIVE schedule_slots AS (
            SELECT CAST(CONCAT(?, ' ', ?) AS DATETIME) AS slot_time
            UNION ALL
            SELECT DATE_ADD(slot_time, INTERVAL ? MINUTE)
            FROM schedule_slots
            WHERE DATE_ADD(slot_time, INTERVAL ? MINUTE) <= CAST(CONCAT(?, ' ', ?) AS DATETIME)
        )
        SELECT TIME_FORMAT(s.slot_time, '%H:%i') AS horario
        FROM schedule_slots s
        WHERE s.slot_time > NOW()
          AND NOT EXISTS (
              SELECT 1
              FROM appointments a
              WHERE a.company_id = ?
                AND a.status IN ('PENDING', 'CONFIRMED')
                AND TIMESTAMP(a.appointment_date, a.appointment_time) < DATE_ADD(s.slot_time, INTERVAL ? MINUTE)
                AND DATE_ADD(TIMESTAMP(a.appointment_date, a.appointment_time), INTERVAL ? MINUTE) > s.slot_time
          )
        ORDER BY s.slot_time
    `

    const parameters = [
        appointmentDate,
        startTime,
        intervalMinutes,
        intervalMinutes,
        appointmentDate,
        endTime,
        companyId,
        intervalMinutes,
        intervalMinutes
    ]

    const [rows] = await connection.query(query, parameters)
    return rows
}

async function admDeleteAgenda(id) {
    const [rows] = await connection.query("DELETE FROM appointments WHERE id = ?", [id])
    return rows
}

async function findExpiredAppointments() {
    const [rows] = await connection.query(`
        SELECT *, DATE_ADD(CONCAT(appointment_date, ' ', appointment_time), INTERVAL 35 MINUTE) AS expiration_time
        FROM appointments
        WHERE DATE_ADD(CONCAT(appointment_date, ' ', appointment_time), INTERVAL 35 MINUTE) < NOW()
    `)

    return rows
}

async function updateStatus() {
    const [rows] = await connection.query(`
        UPDATE appointments
        SET status = 'EXPIRED'
        WHERE DATE_ADD(CONCAT(appointment_date, ' ', appointment_time), INTERVAL 35 MINUTE) < NOW()
          AND status IN ('PENDING', 'CONFIRMED')
    `)

    return rows
}

export default {
    agendar,
    horarioVerify,
    getAgenda,
    getAllAgenda,
    deleteAgenda,
    editAgenda,
    getHorariosDisponiveis,
    admDeleteAgenda,
    findExpiredAppointments,
    updateStatus,
}
