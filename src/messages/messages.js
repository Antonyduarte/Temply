const MESSAGES = {
    // ERROS DE AGENDAMENTO
    TIME_CONFLICT: "TIME_CONFLICT",
    INVALID_DATA: "Data ou horário inválidos",
    INVALID_TIME: "Horário inválido",
    NO_APPOINTMENTS: "NO_APPOINTMENTS",
    INTERVAL_ERROR: "Erro ao agendar",
    UNVAILABLE_DATA: "Horário indisponível, mantenha pelo menos 35 minutos entre agendamentos",
    EDIT_DATA_TRUE: "Horário alterado com sucesso",
    EDIT_DATA_FALSE: "Ocorreu um erro, seu horário não foi alterado",
    DATA_NOT_FOUND: "Agendamento não encontrado",
    FOUND_REGISTER_FALSE: "Nenhum registro encontrado",
    MAX_LENGTH_SCHEDULE: "O Título do agendamento deve ser menor",
    
    //MENSAGENS DE LOGIN/REGISTER/AUTH
    USER_NOT_FOUND: "Usuário não encontrado",
    INVALID_LOGIN: "Login inválido",
    REGEX_MAIL: "Formato inválido de e-mail",
    INVALID_PASSWORD: "Sua senha deve conter mais de 8 dígitos",
    DELETE_INVALID_PASS: "Senha incorreta",
    COMPANY_ALREADY_EXISTS: "Empresa já cadastrada",
    CREATED_ACC_MSG: "Conta criada com sucesso",
    MAIL_ALREADY_EXISTS: "Email já cadastrado",
    PHONE_ALREADY_EXISTS: "Número de telefone já cadastrado",
    PHONE_REGEX_MESSAGE: "Número de telefone inválido",
    
    //rate limit
    RATE_LIMIT_MSG: "Limite de requisições excedido. Tente novamente mais tarde",

    //INTERNAL SERVER ERROR
    INTERNAL_ERROR: "INTERNAL_ERROR",
    INTERNAL_ERROR_MSG: "Ocorreu um erro interno, tente novamente mais tarde",

    //EMPTY DATA
    EMPTY_DATA_MSG: "Certifique-se de preencher todos os campos",
    // FORGOT PASSWORD MESSAGE
    FORGOT_MESSAGE: "Se este e-mail estiver cadastrado, enviaremos um código de segurança para o mesmo",
    //RESET PASSWORD
    UNVAILABLE_CODE: "Código expirado ou inválido",
    PASSWORD_ALTERED: "Senha alterada com sucesso",
    //MENSAGENS DE AGENDAMENTO
    DELETED_DATA: "Deletado com sucesso",
    //REFRESH TOKEN 201 GERADO COM SUCESSO
    REFRESH_TOKEN_TRUE: "Tokens renovados com sucesso",
    INVALID_REFRESH_TOKEN: "Refresh token inválido",
    EXPIRED_REFRESH_TOKEN: "Refresh token expirado",
    SUCCESS_DELETED_ACC: "Conta deletada com sucesso"
}

export { MESSAGES }
