import express from 'express';

let alunos = [
  {ra: 123, nome: "João", turma: "ADS", cursos:["Javascript","ReactJS",'Redux']},
  {ra: 124, nome: "Maria", turma: "DSM", cursos:["Java","Angular",'IOT']}
]

const app = express();
app.use(express.json());
const port = 3000;

app.get("/", (req, res) => {
  res.send("Hello, Express!");
});

// Post – Adicionar um aluno na lista
app.post("/alunos", (req, res) => {
  console.log(req.body)
  const novoAluno = req.body;
  console.log("Adicionando novo aluno:", novoAluno);
  if(novoAluno === undefined || novoAluno.nome === undefined || novoAluno.turma === undefined) {
    return res.status(400).json({ error: "Dados incompletos. RA, nome e turma são obrigatórios." });
  }
  alunos.push(novoAluno);
  res.status(201).json(alunos);
});

// Post – Adicionar um curso para o aluno
app.post("/alunos/:ra/cursos", (req, res) => {
  const ra = parseInt(req.params.ra);
  const aluno = alunos.find(a => a.ra === ra);
  if(aluno) {
    const { cursos } = req.body;
    aluno.cursos.push(...cursos);
    res.status(201).json(aluno);
  } else {
    res.status(404).json({ error: "Aluno não encontrado" });
  }
})
// Put – Alterar os dados de um aluno através do RA
app.put("/alunos/:ra", (req, res) => {
  const ra = parseInt(req.params.ra);
  const alunoIndex = alunos.findIndex(a => a.ra === ra);
  if(alunoIndex !== -1) {
    const dadosAtualizados = req.body;
    alunos[alunoIndex] = { ...alunos[alunoIndex], ...dadosAtualizados };
    res.json(alunos[alunoIndex]);
  } else {
    res.status(404).json({ error: "Aluno não encontrado" });
  }
});
// Put – Alterar o curso do aluno
app.put("/alunos/:ra/cursos", (req, res) => {
  const ra = parseInt(req.params.ra);
  const aluno = alunos.find(a => a.ra === ra);
  if(aluno) {
    const { cursoAntigo, cursoNovo } = req.body;
    const index = aluno.cursos.indexOf(cursoAntigo);
    if(index !== -1) {
      aluno.cursos[index] = cursoNovo;
      res.json(aluno);
    } else {
      res.status(404).json({ error: "Curso não encontrado" });
    }
  } else {
    res.status(404).json({ error: "Aluno não encontrado" });
  }
});

// Delete – Remover um aluno da lista
app.delete("/alunos/:ra", (req, res) => {
  const ra = parseInt(req.params.ra);
  const alunoIndex = alunos.findIndex(a => a.ra === ra);
  if(alunoIndex !== -1) {
    alunos.splice(alunoIndex, 1);
    res.status(204).send();
  } else {
    res.status(404).json({ error: "Aluno não encontrado" });
  }
});

// Delete – Remover o curso do aluno
app.delete("/alunos/:ra/cursos", (req, res) => {
  const ra = parseInt(req.params.ra);
  const aluno = alunos.find(a => a.ra === ra);
  if(aluno) {
    const { curso } = req.body;
    const index = aluno.cursos.indexOf(curso);
    if(index !== -1) {
      aluno.cursos.splice(index, 1);
      res.json(aluno);
    } else {
      res.status(404).json({ error: "Curso não encontrado" });
    }
  } else {
    res.status(404).json({ error: "Aluno não encontrado" });
  }
});

// Get – Listar um aluno através do RA informado (Nome, Turma, Cursos)
app.get("/alunos/:ra", (req, res) => {
  const ra = parseInt(req.params.ra);
  console.log(`Buscando aluno com RA: ${ra}`);

  const aluno = alunos.find(a => a.ra === ra);

  if (aluno) {
    res.json(aluno);
  } else {
    res.status(404).json({ error: "Aluno não encontrado" });
  }
});

// Get – Listar todos os alunos (RA, Nome, Turma)
app.get("/alunos", (req, res) => {
  res.json(alunos);
});



app.listen(port, () => {
  console.log(`Express server running at http://localhost:${port}`);
});
