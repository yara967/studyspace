
let nomesMaterias = [];
let somasNotas = [];
let quantidadesNotas = [];

function adicionarTarefa() {
    let tarefa = document.getElementById("tarefa").value;
    let prazo = document.getElementById("prazo").value;

    if (tarefa === "") {
        alert("Digite uma tarefa!");
        return;
    }

    let novaTarefa = document.createElement("li");
    let checkbox = document.createElement("input");
    let texto = document.createElement("span");
    let botaoExcluir = document.createElement("button");

    checkbox.type = "checkbox";
    texto.textContent = tarefa + " - Prazo: " + prazo;
    botaoExcluir.textContent = "Excluir";

    checkbox.onchange = function() {
        if (checkbox.checked) {
            texto.style.textDecoration = "line-through";
        } else {
            texto.style.textDecoration = "none";
        }
    };

    botaoExcluir.onclick = function() {
        novaTarefa.remove();
    };

    novaTarefa.appendChild(checkbox);
    novaTarefa.appendChild(texto);
    novaTarefa.appendChild(botaoExcluir);

    document.getElementById("listaTarefas").appendChild(novaTarefa);

    document.getElementById("tarefa").value = "";
    document.getElementById("prazo").value = "";
}


function adicionarMateria() {
    let materia = document.getElementById("materia").value;

    if (materia === "") {
        alert("Digite uma matéria!");
        return;
    }

    let novaMateria = document.createElement("li");
    let botaoExcluir = document.createElement("button");

    novaMateria.textContent = materia;
    botaoExcluir.textContent = "Excluir";

    botaoExcluir.onclick = function() {
        novaMateria.remove();
    };

    novaMateria.appendChild(botaoExcluir);

    document.getElementById("listaMaterias").appendChild(novaMateria);

    document.getElementById("materia").value = "";
}


function adicionarNota() {
    let nomeMateria = document.getElementById("nomeMateria").value;
    let valorNota = document.getElementById("nota").value;

    if (nomeMateria === "" || valorNota === "") {
        alert("Preencha todos os campos!");
        return;
    }

    let nota = Number(valorNota);
    let indice = -1;

    for (let i = 0; i < nomesMaterias.length; i++) {
        if (nomesMaterias[i].toLowerCase() === nomeMateria.toLowerCase()) {
            indice = i;
        }
    }

    if (indice === -1) {
        nomesMaterias.push(nomeMateria);
        somasNotas.push(nota);
        quantidadesNotas.push(1);

        let novaNota = document.createElement("li");

        novaNota.textContent = nomeMateria + " - Média: " + nota.toFixed(1);

        document.getElementById("listaNotas").appendChild(novaNota);

    } else {
        somasNotas[indice] += nota;
        quantidadesNotas[indice]++;

        let media = somasNotas[indice] / quantidadesNotas[indice];

        document.getElementById("listaNotas").children[indice].textContent =
            nomesMaterias[indice] + " - Média: " + media.toFixed(1);
    }

    document.getElementById("nomeMateria").value = "";
    document.getElementById("nota").value = "";
}


function adicionarEvento() {
    let evento = document.getElementById("evento").value;
    let data = document.getElementById("dataEvento").value;

    let novoEvento = document.createElement("li");

    novoEvento.textContent = evento + " - Data: " + data;

    document.getElementById("listaEventos").appendChild(novoEvento);

    document.getElementById("evento").value = "";
    document.getElementById("dataEvento").value = "";
}
