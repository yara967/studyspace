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

    carregarTarefas();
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
        };

        novaTarefa.appendChild(checkbox);
        novaTarefa.appendChild(texto);
        novaTarefa.appendChild(botaoExcluir);

        document.getElementById("listaTarefas").appendChild(novaTarefa);
    });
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

    carregarMaterias();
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
        };

        novaMateria.appendChild(botaoExcluir);

        document.getElementById("listaMaterias").appendChild(novaMateria);
    });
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

    carregarNotas();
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

    carregarEventos();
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

        novoEvento.textContent = evento.evento + " - Data: " + evento.data_evento;

        document.getElementById("listaEventos").appendChild(novoEvento);
    });
}