//O escopo do Laboratório (A Missão)

const alunos = [
    { nome: "Thaissa", nota: 8.5 },
    { nome: "Icaro", nota: 6.0 },
    { nome: "Carlos", nota: 7.0 },
    { nome: "Daniel", nota: 9.0 }
];

// Passo 01: média da turma
let somaNotas = 0;
let aprovados = [];

for (let i = 0; i < alunos.length; i++) {
    somaNotas += alunos[i].nota;

    if (alunos[i].nota >= 7) {
        aprovados.push(alunos[i].nome);
    }
}
for(let i = 0; i < alunos.length; i++){

    console.log(alunos[i].nome)

}
let media = somaNotas / alunos.length;

console.log("Soma das notas:", somaNotas);
console.log("Alunos aprovados:", aprovados);
console.log("Média da turma:", media);

/*-------------PASSO 02---------------*/
/*-----------------------------------*/

class aluno {
    constructor(nome, nota){
        this._nome = nome;
        this._nota = nota;
    }
    estaAprovado(){
        let aprovado = this.nota >= 7 ? "aprovado" : "reprovado";
        return aprovado;
    }
}
class Turma {
    gerarRelatorio(){
        return this.aluno.filtro((aluno) => Aluno.estaAprovado())
    }
}
class Turma {
    constructor(listaAluno = []) {
        this.alunos = listaAluno;
    }

    adicionarAluno(aluno) {
        //let novo_aluno = new aluno(nome, nota);
    this.alunos.push(novo_aluno)
}

gerarRelatorio(){
    return this.alunos.filter((aluno) => aluno.estaAprovado())
  }

adiconarAlunosEmMassa(listaAlunos){
    listaAlunos.forEach(aluno => {
        this.adicionarAluno(aluno)
    });

  }
}
let listaAlunos =[
    { nome: "Ronaldo", nota: 7.0 },
    { nome: "Regina", nota: 9.0 },
    { nome: "Thiago", nota: 5.5 },
    { nome: "Carlos", nota: 6.0 },
    { nome: "João", nota: 8.5 },
    { nome: "Maria", nota: 7.6 }
];
alunosInstanciados = []

listaAlunos.forEach((aluno) => {
    let aluno_novo = new Aluno(aluno.nome, aluno.nota)
    alunosInstanciados.push(aluno_novo)
})

let novo_Aluno = new aluno("Ronaldo", 7)
let Turminha = new Turma()
Turminha.adicionarAluno(novo_aluno)
Turminha.adicionarAluno(listaAlunos)
console.log(Turminha)
//console.log(Turminha.gerarRelatorio())