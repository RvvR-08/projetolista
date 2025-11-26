const { adicionarTarefa, removerTarefa } = require("../logic/tarefas");

describe("Testes da lógica de tarefas", () => {

  let lista;

  beforeEach(() => {
    lista = [];
  });

  test("adiciona tarefa corretamente", () => {
    lista = adicionarTarefa(lista, "Estudar Node");

    expect(lista.length).toBe(1);
    expect(lista[0].texto).toBe("Estudar Node");
  });

  test("remove tarefa corretamente", () => {
    lista = adicionarTarefa(lista, "Tarefa 1");
    const id = lista[0].id;

    lista = removerTarefa(lista, id);

    expect(lista.length).toBe(0);
  });

});
