describe("Deleção de usuário", () => {
  it("Deletar usuário", () => {
    cy.request({
      method: "DELETE",
      url: "https://fakestoreapi.com/users/1",
    }).then((response) => {
      expect(response.status).to.eq(200);
    });
  });
});
