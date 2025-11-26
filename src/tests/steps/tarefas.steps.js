const { Given, When, Then } = require('@cucumber/cucumber');
const fetch = require('node-fetch'); // se não tiver: npm install node-fetch@2

let ultimaTarefa = null;

// Limpar todas as tarefas
Given('que não existem tarefas cadastradas', async () => {
  console.log("Step: limpar todas as tarefas");

  const resp = await fetch('http://localhost:3000/api/tarefas');
  const dados = await resp.json();

  for (const t of dados) {
    await fetch(`http://localhost:3000/api/tarefas/${t.id}`, { method: 'DELETE' });
  }
});

// Garante que uma tarefa já existe
Given('que a tarefa {string} já está cadastrada', async (texto) => {
  console.log(`Step: garantir que a tarefa "${texto}" já está cadastrada`);

  await fetch('http://localhost:3000/api/tarefas', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ texto })
  });

  ultimaTarefa = { texto };
});

// Adiciona uma tarefa
When('eu adiciono a tarefa {string}', async (texto) => {
  console.log(`Step: adicionando a tarefa "${texto}"`);

  await fetch('http://localhost:3000/api/tarefas', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ texto })
  });

  ultimaTarefa = { texto };
});

// Remove uma tarefa
When('eu removo a tarefa {string}', async (texto) => {
  console.log(`Step: removendo a tarefa "${texto}"`);

  const resp = await fetch('http://localhost:3000/api/tarefas');
  const dados = await resp.json();

  const tarefa = dados.find(t => t.texto === texto);
  if (tarefa) {
    await fetch(`http://localhost:3000/api/tarefas/${tarefa.id}`, { method: 'DELETE' });
  }
});

// Verifica se a tarefa aparece
Then('a tarefa {string} deve aparecer na lista', async (texto) => {
  console.log(`Step: verificando se a tarefa "${texto}" aparece na lista`);

  const resp = await fetch('http://localhost:3000/api/tarefas');
  const dados = await resp.json();

  if (!dados.find(t => t.texto === texto)) {
    throw new Error(`A tarefa "${texto}" não está na lista!`);
  }
});

// Verifica se a tarefa não aparece
Then('a tarefa {string} não deve mais aparecer na lista', async (texto) => {
  console.log(`Step: verificando se a tarefa "${texto}" não está na lista`);

  const resp = await fetch('http://localhost:3000/api/tarefas');
  const dados = await resp.json();

  if (dados.find(t => t.texto === texto)) {
    throw new Error(`A tarefa "${texto}" ainda está na lista!`);
  }
});
