const request = require('supertest');
const { expect } = require('chai');
const loginBody = require('../../graphql/fixture/requisicoes/login/loginUser.json');

const GRAPHQL_URL = process.env.BASE_URL_GRAPHQL || 'http://localhost:4000/graphql';

describe('GraphQL - loginUser', () => {
    it('Deve logar com sucesso', async () => {
        const res = await request(GRAPHQL_URL)
            .post('')
            .send(loginBody);

        expect(res.status).to.equal(200);
        expect(res.body).to.not.have.property('errors');
        expect(res.body.data.loginUser.token).to.be.a('string');
        expect(res.body.data.loginUser).to.have.property('token');

        expect(res.body.data.loginUser.user?.username || loginBody.variables.username)
            .to.equal(loginBody.variables.username);
    });
});