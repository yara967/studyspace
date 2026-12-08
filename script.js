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

        atualizarDashboard();
    };

    botaoExcluir.onclick = function() {
        novaTarefa.remove();
        atualizarDashboard();
    };

    novaTarefa.appendChild(checkbox);
    novaTarefa.appendChild(texto);
    novaTarefa.appendChild(botaoExcluir);

    document.getElementById("listaTarefas").appendChild(novaTarefa);

    atualizarDashboard();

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
        atualizarDashboard();
    };

    novaMateria.appendChild(botaoExcluir);

    document.getElementById("listaMaterias").appendChild(novaMateria);

    atualizarDashboard();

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

    atualizarDashboard();

    document.getElementById("nomeMateria").value = "";
    document.getElementById("nota").value = "";
}

// ADICIONAR EVENTO
function adicionarEvento() {
    let evento = document.getElementById("evento").value;
    let data = document.getElementById("dataEvento").value;

    if (evento === "" || data === "") {
        alert("Preencha o evento e a data!");
        return;
    }

    let novoEvento = document.createElement("li");
    let textoEvento = document.createElement("span");
    let botaoExcluir = document.createElement("button");

    textoEvento.textContent = evento + " - Data: " + data;
    botaoExcluir.textContent = "Excluir";

    botaoExcluir.onclick = function() {
        novoEvento.remove();
        atualizarDashboard();
    };

    novoEvento.appendChild(textoEvento);
    novoEvento.appendChild(botaoExcluir);

    document.getElementById("listaEventos").appendChild(novoEvento);

    atualizarDashboard();

    document.getElementById("evento").value = "";
    document.getElementById("dataEvento").value = "";
}

function atualizarDashboard() {

    let totalMaterias = document.getElementById("listaMaterias").children.length;

    let listaTarefas = document.getElementById("listaTarefas").children;
    let tarefasPendentes = 0;

    for (let i = 0; i < listaTarefas.length; i++) {
        let checkbox = listaTarefas[i].querySelector("input");

        if (checkbox.checked === false) {
            tarefasPendentes++;
        }
    }

    let listaEventos = document.getElementById("listaEventos").children;
    let totalEventos = 0;

    let hoje = new Date();

    let dataHoje = hoje.getFullYear() + "-" +
        String(hoje.getMonth() + 1).padStart(2, "0") + "-" +
        String(hoje.getDate()).padStart(2, "0");

    for (let i = 0; i < listaEventos.length; i++) {
        let textoEvento = listaEventos[i].querySelector("span").textContent;
        let dataEvento = textoEvento.split("Data: ")[1];

        if (dataEvento >= dataHoje) {
            totalEventos++;
        }
    }

    let somaTotal = 0;
    let quantidadeTotal = 0;

    for (let i = 0; i < somasNotas.length; i++) {
        somaTotal += somasNotas[i];
        quantidadeTotal += quantidadesNotas[i];
    }

    document.getElementById("totalMaterias").textContent =
        totalMaterias + " cadastradas";

    document.getElementById("totalTarefas").textContent =
        tarefasPendentes + " pendentes";

    document.getElementById("totalEventos").textContent =
        totalEventos + " cadastrados";

    if (quantidadeTotal > 0) {
        let media = somaTotal / quantidadeTotal;

        document.getElementById("mediaGeral").textContent =
            "Média geral: " + media.toFixed(1);
    } else {
        document.getElementById("mediaGeral").textContent =
            "Sem notas registradas";
    }

    let tarefasDashboard = document.getElementById("tarefasDashboard");

    tarefasDashboard.innerHTML = "";

    if (tarefasPendentes === 0) {
        tarefasDashboard.innerHTML = "<li>Nenhuma tarefa pendente.</li>";
    } else {
        for (let i = 0; i < listaTarefas.length; i++) {
            let checkbox = listaTarefas[i].querySelector("input");

            if (checkbox.checked === false) {
                let textoTarefa = listaTarefas[i].querySelector("span").textContent;
                let novaTarefa = document.createElement("li");

                novaTarefa.textContent = textoTarefa;
                tarefasDashboard.appendChild(novaTarefa);
            }
        }
    }

    let eventosDashboard = document.getElementById("eventosDashboard");

    eventosDashboard.innerHTML = "";

    let encontrouEvento = false;

    for (let i = 0; i < listaEventos.length; i++) {
        let textoEvento = listaEventos[i].querySelector("span").textContent;
        let dataEvento = textoEvento.split("Data: ")[1];

        if (dataEvento >= dataHoje) {
            let novoEvento = document.createElement("li");

            novoEvento.textContent = textoEvento;
            eventosDashboard.appendChild(novoEvento);

            encontrouEvento = true;
        }
    }

    if (encontrouEvento === false) {
        eventosDashboard.innerHTML = "<li>Nenhum evento próximo.</li>";
    }
}

atualizarDashboard();
