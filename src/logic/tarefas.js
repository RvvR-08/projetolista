function adicionarTarefa(lista, texto) {
  if (!texto || texto.trim() === "") return lista;

  return [...lista, { id: Date.now(), texto }];
}

function removerTarefa(lista, id) {
  return lista.filter(t => t.id !== id);
}

module.exports = { adicionarTarefa, removerTarefa };
