
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
    vus: 10,
    duration: '30s',
};

export default function () {
    const url = 'http://localhost:8080/auth/login';

    const emails = [
        'arthur01@example.com',
        'bernardo02@example.com',
        'caio03@example.com',
        'daniel04@example.com',
        'eduardo05@example.com',
        'fernando06@example.com',
        'gustavo07@example.com',
        'henrique08@example.com',
        'igor09@example.com',
        'leonardo10@example.com',
        'miguel11@example.com',
        'nicolas12@example.com',
        'otavio13@example.com',
        'paulo14@example.com',
        'ricardo15@example.com',
        'samuel16@example.com',
        'thiago17@example.com',
        'vinicius18@example.com',
        'alexandre19@example.com',
        'bruno20@example.com',
        'cristiano21@example.com',
        'diego22@example.com',
        'enzo23@example.com',
        'fabio24@example.com',
        'heitor25@example.com',
        'jorge26@example.com',
        'lucas27@example.com',
        'murilo28@example.com',
        'rafael29@example.com',
        'matheus30@example.com'
    ]

    const payload = JSON.stringify({
        email: emails[(__VU - 1) % emails.length],
        senha: '123123123'
    });

    const params = {
        headers: {
            'Content-Type': 'application/json'
        }
    };

    const response = http.post(url, payload, params)
    console.log(`VU: ${__VU}`)
    console.log(`Status: ${response.status}`)
    console.log(`Body: ${response.body}`)
    console.log(`Erro: ${response.error}`)

    check(response, {
        'Login realizado com sucesso': (r) => r.status === 200,
        'Resposta abaixo de 1 segundo': (r) => r.timings.duration < 1000,
        'Retornou token': (r) => {
            try {
                const body = JSON.parse(r.body)
                return Boolean(body.data?.acessToken);
            } catch {
                return false;
            }
        }
    });

    sleep(1);
}
