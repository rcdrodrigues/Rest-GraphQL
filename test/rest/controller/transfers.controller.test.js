const request = require('supertest');
const { expect } = require('chai');
const app = require('../../../app');
const loginData = require('../fixture/requisicoes/login/postLogin.json');

describe('Transfers', () => {
  it('Deve permitir realizar transferências (201)', async () => {
    
    const resLogin = await request(app)
     .post('/users/login')
     .send(loginData);
    expect(resLogin.status).to.equal(200);
    const token = resLogin.body.token;
    expect(token).to.be.a('string');

    
    const resTransfer = await request(app)
      .post('/transfers')                         
      .set('Authorization', `Bearer ${token}`)    
      .send({
        from: loginData.username,                 
        to: 'priscila',                           
        value: 100                                
      });

   
    expect(resTransfer.status).to.equal(201);
    expect(resTransfer.body).to.be.an('object');
    expect(resTransfer.body).to.include.all.keys('from', 'to', 'value');
    expect(resTransfer.body.from).to.equal(loginData.username);
    expect(resTransfer.body.to).to.equal('priscila');
    expect(resTransfer.body.value).to.be.a('number').and.equal(100);

  });
});
