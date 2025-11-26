describe("Todo App", () => {
  it("Carrega a página e verifica o título", () => {
    cy.visit("http://localhost:3000");

    cy.contains("Lista de Tarefas").should("be.visible");
  });

  it("Adiciona uma nova tarefa", () => {
    cy.visit("http://localhost:3000");

    cy.get("#novaTarefa").type("Estudar Cypress");
    cy.get("#btnAdicionar").click();

    cy.contains("Estudar Cypress").should("be.visible");
  });

 it("Exclui uma tarefa", () => {
  cy.visit("http://localhost:3000");

  // cria uma tarefa temporária
  cy.get("#novaTarefa").type("Tarefa Temporária");
  cy.get("#btnAdicionar").click();

  // verifica que apareceu
  cy.contains("Tarefa Temporária").should("be.visible");

  // exclui a tarefa correta
  cy.contains("li", "Tarefa Temporária")
    .find("button")
    .click();

  // confirma que sumiu
  cy.contains("Tarefa Temporária").should("not.exist");
});
});
