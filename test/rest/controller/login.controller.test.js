const request = require('supertest');
const { expect } = require('chai');
const app = require('../../../app');
const  postLogin = require('../fixture/requisicoes/login/postLogin.json');

describe('Login', () => {
  it('Deve fazer login com credenciais válidas', async () => {
    const res = await request(app)
      .post('/users/login')
      .send(loginData);

    expect(res.status).to.equal(200);
    expect(res.body).to.have.property('token').that.is.a('string');
    expect(res.body).to.have.nested.property('user.username', loginData.username);
  });

  it('Deve falhar com senha incorreta', async () => {
    const res = await request(app)
      .post('/users/login')
      .send({ ...loginData, password: 'senha_errada' });

    expect(res.status).to.be.oneOf([400, 401]);
  });

  it('Deve falhar se houver campos vazios', async () => {
    const res = await request(app)
      .post('/users/login')
      .send({});

    expect(res.status).to.equal(400);
  });
});