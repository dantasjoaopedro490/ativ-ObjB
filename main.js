const tarefa = []
let contador = 0, qtdTarefa;

qtdTarefa = Number(prompt("Quantos Produtos serão cadastrados"))
do {
    tarefa[contador] = prompt("Digite aqui suas Tarefas");
    contador++;
} while (contador != qtdTarefa);

contador = 0;

do {
    alert("Tarefas: " + tarefa[contador])
    contador++
} while (contador != qtdTarefa);