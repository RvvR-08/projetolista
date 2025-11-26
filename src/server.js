const express = require("express");
const path = require("path");

const app = express();
app.use(express.json());

// serve estáticos da pasta public
app.use(express.static(path.join(__dirname, "..", "public")));

let tarefas = [];

// rota pra listar tarefas
app.get("/api/tarefas", (req, res) => {
    res.json(tarefas);
});

// rota pra adicionar tarefa
app.post("/api/tarefas", (req, res) => {
    const { texto } = req.body;

    if (!texto) {
        return res.status(400).json({ erro: "Texto é obrigatório" });
    }

    tarefas.push({ id: Date.now(), texto });

    res.status(201).json({ sucesso: true });
});

// rota pra apagar tarefa
app.delete("/api/tarefas/:id", (req, res) => {
    const id = Number(req.params.id);
    tarefas = tarefas.filter(t => t.id !== id);

    res.json({ sucesso: true });
});

// iniciar servidor
app.listen(3000, () => console.log("Servidor rodando em http://localhost:3000"));
