const request = require ('supertest');
const {expect} = require ('chai');
require ('dotenv').config();


describe ('Listar usuários', () => {
    it ('Deve retornar 200 quando listar usuários', async () =>{
         const res = await request (process.env.BASE_URL_REST)
            .get('/users')

            expect(res.status).to.equal(200);
            expect(Array.isArray(res.body)).to.equal(true);
            expect(res.body.length).to.be.greaterThan(0);

                        
            expect(res.body[0]).to.have.property('username').that.is.a('string');
            expect(res.body[0]).to.have.property('favorecidos').that.is.an('array');
            expect(res.body[0]).to.have.property('saldo').that.is.a('number');

    });
});