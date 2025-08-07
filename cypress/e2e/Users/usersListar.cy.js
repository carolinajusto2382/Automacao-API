describe("Listagem de usuário", () => {
  it("Listar usuários", () => {
    cy.request({
      method: "GET",
      url: "https://fakestoreapi.com/users",
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.be.an("array").and.not.be.empty;

      response.body.forEach((user) => {
        expect(user).to.have.property("id").and.to.be.a("number").and.to.not.be
          .null;
        expect(user).to.have.property("username").and.to.be.a("string").and.not
          .be.empty;
        expect(user).to.have.property("email").and.to.be.a("string").and.not.be
          .empty;
      });
    });
  });

  it("Listar usuário por id", () => {
    cy.request({
      method: "GET",
      url: "https://fakestoreapi.com/users/7",
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.be.an("object").and.not.be.null;

      expect(response.body).to.have.property("id").and.to.be.a("number");
      expect(Number.isInteger(response.body.id)).to.be.true;

      expect(response.body).to.have.property("username").and.to.be.a("string")
        .and.not.be.empty;
      expect(response.body).to.have.property("email").and.to.be.a("string").and
        .not.be.empty;
    });
  });

  it("Listar usuário inexistente", () => {
    cy.request({
      method: "GET",
      url: "https://fakestoreapi.com/users/11jchb",
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.status).to.eq(400);
    });
  });
});
