const request = require('supertest');
const { expect } = require('chai');

const BASE_URL = process.env.BASE_URL_REST || 'http://localhost:3000';

const criarUsuario = () => ({
  username: `user_${Date.now()}`,
  password: '123456',
  favorecidos: ['joão']
});

describe('Registro', () => {
    it('Deve registrar um novo usuário com sucesso', async () => {
        const body = criarUsuario();
        const res = await request(BASE_URL)
            .post('/users/register')
            .send(body);

        expect(res.status).to.equal(201);
        expect(res.body).to.have.property('username', body.username);
        expect(res.body).to.have.property('favorecidos').that.is.an('array');
        expect(res.body).to.have.property('saldo', 10000); 
    });

    it('Deve retornar erro ao tentar cadastrar usuário duplicado', async () => {
        const body = criarUsuario();
        await request(BASE_URL)
            .post('/users/register')
            .send(body)
            .expect(201);

        const res = await request(BASE_URL)
            .post('/users/register')
            .send(body);
            
        expect(res.status).to.equal(400);    
    })
});