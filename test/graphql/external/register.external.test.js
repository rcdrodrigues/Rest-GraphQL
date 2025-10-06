const request = require('supertest');
const { expect } = require('chai');
const template = require('../fixture/requisicoes/registro/registerUser.json');

const GRAPHQL_URL = process.env.BASE_URL_GRAPHQL || 'http://localhost:4000/graphql';

function usuarioUnico() {
    const body = JSON.parse(JSON.stringify(template));
    body.variables.username = `user_${Date.now()}`;
    return body;
}

describe('Registro - GraphQL', () => {
    it('Deve registrar um usuário com sucesso', async () => {
        const body = usuarioUnico();
        const res = await request(GRAPHQL_URL).post('').send(body);

        expect(res.status).to.equal(200);
        expect(res.body).to.not.have.property('errors');

        const user = res.body.data.registerUser;

        expect(user.username).to.equal(body.variables.username);
        expect(user.favorecidos).to.be.an('array');
        expect(user).to.have.property('saldo', 10000);
    })

    it('Deve retornar erro ao tentar fazer cadastro duplicado', async () => {
        const body = usuarioUnico();

        await request(GRAPHQL_URL).post('').send(body).expect(200);
        const dup = await request(GRAPHQL_URL).post('').send(body);
        
        expect(dup.status).to.equal(200);
        expect(dup.body).to.have.property('errors');
    })
})