let alunos = [];

function adicionarAluno() {
    let nome = document.getElementById("nome").value;
    let nota1 = parseFloat(document.getElementById("nota1").value);
    let nota2 = parseFloat(document.getElementById("nota2").value);

    if (!nome || isNaN(nota1) || isNaN(nota2)) {
        document.getElementById("resultado").innerText = "Preencha todos os campos corretamente.";
        return;
    }

    let media = (nota1 + nota2) / 2;
    let situacao = media >= 7 ? "Aprovado" : "Reprovado";

    let aluno = {
        id: Date.now(),
        nome,
        nota1,
        nota2,
        media,
        situacao
    };

    alunos.push(aluno);

    limparCampos();
    atualizarLista();
}

function atualizarLista() {
    let lista = document.getElementById("listaAlunos");
    lista.innerHTML = "";

    alunos.forEach(aluno => {
        let item = document.createElement("li");

        item.innerHTML = `
            <strong>${aluno.nome}</strong> - Média: ${aluno.media.toFixed(2)} (${aluno.situacao})
            <button onclick="removerAluno(${aluno.id})">Remover</button>
            <button onclick="editarAluno(${aluno.id})">Atualizar</button>
        `;

        lista.appendChild(item);
    });
}

function removerAluno(id) {
    alunos = alunos.filter(aluno => aluno.id !== id);
    atualizarLista();
}

function editarAluno(id) {
    let aluno = alunos.find(a => a.id === id);

    document.getElementById("nome").value = aluno.nome;
    document.getElementById("nota1").value = aluno.nota1;
    document.getElementById("nota2").value = aluno.nota2;

    removerAluno(id);
}

function limparCampos() {
    document.getElementById("nome").value = "";
    document.getElementById("nota1").value = "";
    document.getElementById("nota2").value = "";
}