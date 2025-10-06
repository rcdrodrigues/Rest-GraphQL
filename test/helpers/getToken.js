const request = require('supertest');
const app = require('../../app');
const loginData = require('../rest/fixture/requisicoes/login/postLogin.json');

async function userGetToken() {
    const res = await request(app)
        .post('/users/login')
        .send(loginData);

    if (res.status !== 200 || !res.body.token) {
        throw new Error(
            `Falha ao obter token. Status: ${res.status}, Body: ${JSON.stringify(res.body)}`
        );
    }

    return res.body.token;
}

module.exports = { userGetToken };