const url = "https://ettppojrxvsiplrxkabj.supabase.co";

const chave = "sb_publishable_DVRXAlMxKoLVyxKUBRLjTQ_tVEKg8yC";

const banco = supabase.createClient(url, chave);

console.log("Cliente Supabase inicializado!");

async function entrar() {
    let email = document.getElementById("email").value;
    let senha = document.getElementById("senha").value;

    const { data, error } = await banco.auth.signInWithPassword({
        email: email,
        password: senha
    });

    if (error) {
        document.getElementById("mensagem").innerText = error.message;
    } else {
        document.getElementById("mensagem").innerText = "Login realizado com sucesso!";
        listarTarefas();
    }
}

async function cadastrarTarefa() {
    let titulo = document.getElementById("titulo").value.trim();
    let materia = document.getElementById("materia").value.trim();
    let data = document.getElementById("data").value;

    if (!titulo || !materia || !data) {
        document.getElementById("mensagemTarefa").innerText = "Preencha todos os campos!";
        return;
    }

    const { data: usuario } = await banco.auth.getUser();

    if (!usuario.user) {
        document.getElementById("mensagemTarefa").innerText = "Faça o login primeiro!";
        return;
    }

    const { error } = await banco
        .from("tarefas")
        .insert({
            titulo: titulo,
            materia: materia,
            data_entrega: data,
            concluida: false,
            id_usuario: usuario.user.id
        });

    if (error) {
        document.getElementById("mensagemTarefa").innerText = error.message;
    } else {
        document.getElementById("mensagemTarefa").innerText = "Tarefa cadastrada com sucesso!";

        document.getElementById("titulo").value = "";
        document.getElementById("materia").value = "";
        document.getElementById("data").value = "";

        listarTarefas();
    }
}


async function listarTarefas() {
    const { data, error } = await banco
        .from("tarefas")
        .select("*")
        .order("data_entrega");

    if (error) {
        console.log(error.message);
        return;
    }

    let lista = document.getElementById("listaTarefas");
    lista.innerHTML = "";

    data.forEach(tarefa => {
        let item = document.createElement("li");

        item.innerText = tarefa.titulo + " - " + tarefa.materia
            + " - " + tarefa.data_entrega
            + (tarefa.concluida ? " - Concluída " : " - Pendente ");

        let editar = document.createElement("button");
        editar.innerText = "Editar";
        editar.onclick = () => editarTarefa(tarefa.id, tarefa.titulo);

        let concluir = document.createElement("button");
        concluir.innerText = tarefa.concluida ? "Reabrir" : "Concluir";
        concluir.onclick = () => concluirTarefa(tarefa.id, !tarefa.concluida);

        let excluir = document.createElement("button");
        excluir.innerText = "Excluir";
        excluir.onclick = () => excluirTarefa(tarefa.id);

        item.appendChild(editar);
        item.appendChild(concluir);
        item.appendChild(excluir);

        lista.appendChild(item);
    });
}

async function editarTarefa(id, tituloAtual) {
    let titulo = prompt("Novo título:", tituloAtual);

    if (!titulo || !titulo.trim()) return;

    const { error } = await banco
        .from("tarefas")
        .update({ titulo: titulo.trim() })
        .eq("id", id);

    if (error) {
        alert(error.message);
    } else {
        listarTarefas();
    }
}

async function concluirTarefa(id, status) {
    const { error } = await banco
        .from("tarefas")
        .update({ concluida: status })
        .eq("id", id);

    if (error) {
        alert(error.message);
    } else {
        listarTarefas();
    }
}

async function excluirTarefa(id) {
    if (!confirm("Deseja excluir esta tarefa?")) return;

    const { error } = await banco
        .from("tarefas")
        .delete()
        .eq("id", id);

    if (error) {
        alert(error.message);
    } else {
        listarTarefas();
    }
}
