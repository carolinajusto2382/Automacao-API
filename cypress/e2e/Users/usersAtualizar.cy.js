describe("Atualização do usuário", () => {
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
