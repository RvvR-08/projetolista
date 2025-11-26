Feature: Gerenciamento de tarefas
  Como usuário do site
  Eu quero adicionar e remover tarefas
  Para organizar meu dia

  Scenario: Adicionar uma nova tarefa
    Given que não existem tarefas cadastradas
    When eu adiciono a tarefa "Comprar leite"
    Then a tarefa "Comprar leite" deve aparecer na lista

  Scenario: Remover uma tarefa existente
    Given que não existem tarefas cadastradas
    Given que a tarefa "Comprar leite" já está cadastrada
    When eu removo a tarefa "Comprar leite"
    Then a tarefa "Comprar leite" não deve mais aparecer na lista
