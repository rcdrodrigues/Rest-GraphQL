const request = require('supertest');
const { expect } = require('chai');
const app = require('../../../app');
const loginData = require('../fixture/requisicoes/login/postLogin.json');

describe('Transfers - GET /transfers', () => {
  let token;

  
  before(async () => {
    const resLogin = await request(app).post('/users/login').send(loginData);
    expect(resLogin.status).to.equal(200);
    token = resLogin.body.token;
    expect(token).to.be.a('string');

    await request(app)
      .post('/transfers')
      .set('Authorization', `Bearer ${token}`) 
      .send({ from: loginData.username, to: 'priscila', value: 1 });
  });

  it('Deve listar transferências (200)', async () => {
    const res = await request(app)
      .get('/transfers')
      .set('Authorization', `Bearer ${token}`); 

    expect(res.status).to.equal(200);
    expect(res.body).to.be.an('array').that.is.not.empty;

    const t = res.body[0];
    expect(t).to.be.an('object');
    expect(t).to.include.all.keys('from', 'to', 'value');
    expect(t.from).to.be.a('string');
    expect(t.to).to.be.a('string');
    expect(t.value).to.be.a('number');
  });
});
