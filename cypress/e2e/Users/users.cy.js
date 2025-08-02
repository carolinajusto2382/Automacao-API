describe("Testes de API - Reqres", () => {
  it("Listar usuários", () => {
    cy.request("https://fakestoreapi.com/users").then((response) => {
      expect(response.status).to.eq(200);
    });
  });

  it("Listar usuário por id", () => {
    cy.request("https://fakestoreapi.com/users/1").then((response) => {
      expect(response.status).to.eq(200);
    });
  });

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
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property("id");
    });
  });

  it("Atualizar usuário", () => {
    cy.request({
      method: "PUT",
      url: "https://fakestoreapi.com/users/11",
      body: {
        username: "Caroline",
        email: "carol1@reqres.in",
      },
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property("username");
      expect(response.body).to.have.property("email");
    });
  });
});
