describe("Testes de API - Reqres", () => {
  it("Criar usuário", () => {
    cy.request({
      method: "POST",
      url: "https://fakestoreapi.com/users",
      body: {
        username: "Carolina",
        email: "carol@reqres.in",
        password: "12345678",
      },
    }).then((response) => {
      expect(response.status).to.eq(201);
      expect(response.body).to.be.an("object").and.not.be.null;

      expect(response.body).to.have.property("id").and.to.be.a("number");
      expect(Number.isInteger(response.body.id)).to.be.true;
    });
  });
});
