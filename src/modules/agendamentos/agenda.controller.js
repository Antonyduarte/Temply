import * as apiRes from "../../utils/response/apiRes.js"
import agendaService from "./agenda.service.js"
import { MESSAGES } from "../../messages/messages.js"
import { HORA_REGEX, DATA_REGEX } from "../../utils/regex/regex.js"

async function agendar(req, res) {
    const { company_id, compromisso, data, hora } = req.body

    const horaValida = HORA_REGEX.test(hora)
    const dataValida = DATA_REGEX.test(data)

    if (!company_id || !Number.isInteger(Number(company_id)) || Number(company_id) <= 0 || !compromisso || !data || !hora) {
        return res.status(400).json(apiRes.apiResponse(
            false,
            MESSAGES.EMPTY_DATA_MSG // Certifique-se de preencher todos os campos
        ))
    }
    if (compromisso.length > 255){
        return res.status(400).json(apiRes.apiResponse(
            false,
            MESSAGES.MAX_LENGTH_SCHEDULE
        ))
    }
    if (!dataValida) {
        return res.status(400).json(apiRes.apiResponse(
            false,
            MESSAGES.INVALID_DATA // Data inválida
        ))
    }
    if (!horaValida) {
        return res.status(400).json(apiRes.apiResponse(
            false,
            MESSAGES.INVALID_TIME // Horário inválido
        ))
    }

    const user_id = req.user.id

    try {
        let create = await agendaService.agendar(user_id, Number(company_id), compromisso, data, hora)

        return res.status(201).json(apiRes.apiResponse(
            true,
            "Horário agendado com sucesso"
        ))
    } catch (error) {
        if(error.message === MESSAGES.INVALID_DATA) {
            return res.status(400).json(apiRes.apiResponse(
                false,
                MESSAGES.INVALID_DATA
            ))
        }
        if (error.message === MESSAGES.TIME_CONFLICT) {
            return res.status(400).json(apiRes.apiResponse(
                false,
                MESSAGES.UNVAILABLE_DATA
            ))
        } else {
            return res.status(500).json(apiRes.apiResponse(
                false,
                MESSAGES.INTERNAL_ERROR_MSG
            ))
        }
    }
}

async function getHorariosDisponiveis(req, res) {
    const { company_id, data } = req.query

    if (!company_id || !Number.isInteger(Number(company_id)) || Number(company_id) <= 0 || !data || !DATA_REGEX.test(data)) {
        return res.status(400).json(apiRes.apiResponse(
            false,
            MESSAGES.INVALID_DATA
        ))
    }

    try {
        const horarios = await agendaService.getHorariosDisponiveis(Number(company_id), data)

        return res.status(200).json(apiRes.apiResponse(
            true,
            "Horários disponíveis",
            horarios
        ))
    } catch (error) {
        console.error(error)
        return res.status(500).json(apiRes.apiResponse(
            false,
            MESSAGES.INTERNAL_ERROR_MSG,
            error.message,
            error.cause
        ))
    }
}

// GET Agendamentos

async function getAgenda(req, res) {

    try {
        const user_id = req.user.id

        const agenda = await agendaService.getAgenda(user_id)

        if (agenda.length === 0) {
            return res.status(200).json(apiRes.apiResponse(
                true,
                MESSAGES.FOUND_REGISTER_FALSE
            ))
        }

        return res.status(200).json(apiRes.apiResponse(
            true,
            "Agendamentos encontrados",
            agenda
        ))
    } catch (error) {
        return res.status(500).json(apiRes.apiResponse(
            false,
            MESSAGES.INTERNAL_ERROR_MSG
        ))
    }

}

async function getAllAgenda(req, res) {
    try {
        const agenda = await agendaService.getAllAgenda()
        return res.status(200).json(apiRes.apiResponse(
            true,
            "Agendamentos encontrados",
            agenda
        ))
    } catch (error) {
        return res.status(500).json(apiRes.apiResponse(
            false,
            MESSAGES.INTERNAL_ERROR_MSG
        ))
    }
}
// DELETE agenda
async function deleteAgenda(req, res) {
    try {
        const user_id = req.user.id
        const { id } = req.params

        const result = await agendaService.deleteAgenda(id, user_id)

        if (result.affectedRows === 0) {
            return res.status(404).json(apiRes.apiResponse(
                false,
                MESSAGES.FOUND_REGISTER_FALSE,
                null
            ))
        }
        return res.status(200).json(apiRes.apiResponse(
            true,
            "Agendamento deletado com sucesso",
            null
        ))
    } catch (error) {
        return res.status(500).json(
            apiRes.apiResponse(
                false,
                MESSAGES.INTERNAL_ERROR_MSG
            )
        )
    }
}
// EDIT AGENDA - PUT
async function editAgenda(req, res) {
    try {

        const user_id = req.user.id
        const { id, data, hora } = req.body

        if (!id || !data || !hora) {
            return res.status(400).json(apiRes.apiResponse(
                false,
                MESSAGES.EMPTY_DATA_MSG
            ))
        }

        if (!DATA_REGEX.test(data)) {
            return res.status(400).json(apiRes.apiResponse(
                false,
                MESSAGES.INVALID_DATA,
                error.message
            ))
        }

        if (!HORA_REGEX.test(hora)) {
            return res.status(400).json(apiRes.apiResponse(
                false,
                MESSAGES.INVALID_TIME,
                error.message
            ))
        }

        const result = await agendaService.editAgenda(data, hora, id, user_id)

        if (result.affectedRows <= 0) {
            return res.status(404).json(apiRes.apiResponse(
                false,
                MESSAGES.DATA_NOT_FOUND,
                null
            ))
        } return res.status(200).json(apiRes.apiResponse(
            true,
            MESSAGES.EDIT_DATA_TRUE
        ))

    } catch (error) {
        if (error.message === MESSAGES.TIME_CONFLICT) {
            return res.status(400).json(apiRes.apiResponse(
                false,
                "MESSAGES.UNVAILABLE_DATA"
            ))
        }

        return res.status(500).json(apiRes.apiResponse(
            false,
            error.message
        ))
    }
}

// -- ADMIN endpoints --

async function admDeleteAgenda(req, res) {

    try {
        const { id }  = req.params
        if (id.affectedRows === 0) {
            return res.status(400).json(apiRes.apiResponse(
                false,
                MESSAGES.EMPTY_DATA_MSG
            ))
        }

        await agendaService.admDeleteAgenda(id)
        return res.status(200).json(apiRes.apiResponse(
            true,
            MESSAGES.DELETED_DATA
        ))

    } catch (error) {
        return res.status(500).json(apiRes.apiResponse(
            false,
            MESSAGES.INTERNAL_ERROR
        ))
    }

}


export default {
    agendar,
    getHorariosDisponiveis,
    getAgenda,
    getAllAgenda,
    deleteAgenda,
    editAgenda,
    admDeleteAgenda
}
