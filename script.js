let nomesMaterias = [];
let somasNotas = [];
let quantidadesNotas = [];

async function adicionarTarefa() {
    let tarefa = document.getElementById("tarefa").value.trim();
    let prazo = document.getElementById("prazo").value;

    if (tarefa === "") {
        alert("Digite uma tarefa!");
        return;
    }

    const { error } = await banco
        .from("tarefas")
        .insert({
            titulo: tarefa,
            data_entrega: prazo || null,
            concluida: false
        });

    if (error) {
        alert(error.message);
        return;
    }

    document.getElementById("tarefa").value = "";
    document.getElementById("prazo").value = "";

    await carregarTarefas();
}

async function carregarTarefas() {
    const { data, error } = await banco
        .from("tarefas")
        .select("*")
        .order("id");

    if (error) {
        console.log(error.message);
        return;
    }

    document.getElementById("listaTarefas").innerHTML = "";

    data.forEach(tarefa => {
        let novaTarefa = document.createElement("li");
        let checkbox = document.createElement("input");
        let texto = document.createElement("span");
        let botaoExcluir = document.createElement("button");

        checkbox.type = "checkbox";
        checkbox.checked = tarefa.concluida;
        texto.textContent = tarefa.titulo + " - Prazo: " + (tarefa.data_entrega || "");
        botaoExcluir.textContent = "Excluir";

        if (checkbox.checked) {
            texto.style.textDecoration = "line-through";
        }

        checkbox.onchange = async function() {
            const { error } = await banco
                .from("tarefas")
                .update({ concluida: checkbox.checked })
                .eq("id", tarefa.id);

            if (error) {
                alert(error.message);
                checkbox.checked = !checkbox.checked;
                return;
            }

            if (checkbox.checked) {
                texto.style.textDecoration = "line-through";
            } else {
                texto.style.textDecoration = "none";
            }

            atualizarDashboard();
        };

        botaoExcluir.onclick = async function() {
            const { error } = await banco
                .from("tarefas")
                .delete()
                .eq("id", tarefa.id);

            if (error) {
                alert(error.message);
                return;
            }

            novaTarefa.remove();
            atualizarDashboard();
        };

        novaTarefa.appendChild(checkbox);
        novaTarefa.appendChild(texto);
        novaTarefa.appendChild(botaoExcluir);

        document.getElementById("listaTarefas").appendChild(novaTarefa);
    });

    atualizarDashboard();
}

async function adicionarMateria() {
    let materia = document.getElementById("materia").value.trim();

    if (materia === "") {
        alert("Digite uma matéria!");
        return;
    }

    const { error } = await banco
        .from("materias")
        .insert({ nome: materia });

    if (error) {
        alert(error.message);
        return;
    }

    document.getElementById("materia").value = "";

    await carregarMaterias();
}

async function carregarMaterias() {
    const { data, error } = await banco
        .from("materias")
        .select("*")
        .order("id");

    if (error) {
        alert(error.message);
        return;
    }

    document.getElementById("listaMaterias").innerHTML = "";

    data.forEach(materia => {
        let novaMateria = document.createElement("li");
        let botaoExcluir = document.createElement("button");

        novaMateria.textContent = materia.nome;
        botaoExcluir.textContent = "Excluir";

        botaoExcluir.onclick = async function() {
            const { error } = await banco
                .from("materias")
                .delete()
                .eq("id", materia.id);

            if (error) {
                alert(error.message);
                return;
            }

            novaMateria.remove();
            atualizarDashboard();
        };

        novaMateria.appendChild(botaoExcluir);

        document.getElementById("listaMaterias").appendChild(novaMateria);
    });

    atualizarDashboard();
}

async function adicionarNota() {
    let nomeMateria = document.getElementById("nomeMateria").value.trim();
    let valorNota = document.getElementById("nota").value;

    if (nomeMateria === "" || valorNota === "") {
        alert("Preencha todos os campos!");
        return;
    }

    let nota = Number(valorNota);

    if (!Number.isFinite(nota)) {
        alert("Digite uma nota válida!");
        return;
    }

    const { error } = await banco
        .from("notas")
        .insert({
            materia: nomeMateria,
            nota: nota
        });

    if (error) {
        alert(error.message);
        return;
    }

    document.getElementById("nomeMateria").value = "";
    document.getElementById("nota").value = "";

    await carregarNotas();
}

async function carregarNotas() {
    const { data, error } = await banco
        .from("notas")
        .select("*")
        .order("id");

    if (error) {
        alert(error.message);
        return;
    }

    nomesMaterias = [];
    somasNotas = [];
    quantidadesNotas = [];

    document.getElementById("listaNotas").innerHTML = "";

    data.forEach(registro => {
        let nomeMateria = registro.materia;
        let nota = Number(registro.nota);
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
        } else {
            somasNotas[indice] += nota;
            quantidadesNotas[indice]++;
        }
    });

    for (let i = 0; i < nomesMaterias.length; i++) {
        let media = somasNotas[i] / quantidadesNotas[i];
        let novaNota = document.createElement("li");

        novaNota.textContent = nomesMaterias[i] + " - Média: " + media.toFixed(1);

        document.getElementById("listaNotas").appendChild(novaNota);
    }

    atualizarDashboard();
}

async function adicionarEvento() {
    let evento = document.getElementById("evento").value.trim();
    let data = document.getElementById("dataEvento").value;

    if (evento === "" || data === "") {
        alert("Preencha todos os campos!");
        return;
    }

    const { error } = await banco
        .from("eventos")
        .insert({
            evento: evento,
            data_evento: data
        });

    if (error) {
        alert(error.message);
        return;
    }

    document.getElementById("evento").value = "";
    document.getElementById("dataEvento").value = "";

    await carregarEventos();
}

async function carregarEventos() {
    const { data, error } = await banco
        .from("eventos")
        .select("*")
        .order("id");

    if (error) {
        alert(error.message);
        return;
    }

    document.getElementById("listaEventos").innerHTML = "";

    data.forEach(evento => {
        let novoEvento = document.createElement("li");
        let textoEvento = document.createElement("span");
        let botaoExcluir = document.createElement("button");

        textoEvento.textContent = evento.evento + " - Data: " + evento.data_evento;
        botaoExcluir.textContent = "Excluir";

        botaoExcluir.onclick = async function() {
            const { error } = await banco
                .from("eventos")
                .delete()
                .eq("id", evento.id);

            if (error) {
                alert(error.message);
                return;
            }

            novoEvento.remove();
            atualizarDashboard();
        };

        novoEvento.appendChild(textoEvento);
        novoEvento.appendChild(botaoExcluir);

        document.getElementById("listaEventos").appendChild(novoEvento);
    });

    atualizarDashboard();
}

function atualizarDashboard() {
    let ids = [
        "listaMaterias", "listaTarefas", "listaEventos",
        "totalMaterias", "totalTarefas", "totalEventos",
        "mediaGeral", "tarefasDashboard", "eventosDashboard"
    ];

    if (ids.some(id => !document.getElementById(id))) {
        return;
    }

    let totalMaterias = document.getElementById("listaMaterias").children.length;

    let listaTarefas = document.getElementById("listaTarefas").children;
    let tarefasPendentes = 0;

    for (let i = 0; i < listaTarefas.length; i++) {
        let checkbox = listaTarefas[i].querySelector("input");

        if (checkbox && checkbox.checked === false) {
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
        let dataEvento = textoEvento.split(" - Data: ").pop();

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

            if (checkbox && checkbox.checked === false) {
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
        let dataEvento = textoEvento.split(" - Data: ").pop();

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