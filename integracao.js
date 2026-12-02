
async function iniciarBanco() {
    const { data, error } = await banco.auth.getSession();

    if (error) {
        console.log(error.message);
        return;
    }

    if (!data.session) {
        turnstile.ready(function() {
            turnstile.render("#captcha", {
                sitekey: "0x4AAAAAAGchRd4sP0bI45Xb",
                appearance: "interaction-only",

                callback: async function(token) {
                    const { error } = await banco.auth.signInAnonymously({
                        options: {
                            captchaToken: token
                        }
                    });

                    if (error) {
                        alert(error.message);
                        turnstile.reset("#captcha");
                        return;
                    }

                    document.getElementById("captcha").style.display = "none";

                    await carregarDados();
                },

                "error-callback": function() {
                    console.log("Erro na verificação de segurança.");
                }
            });
        });

    } else {
        await carregarDados();
    }
}

async function carregarDados() {
    console.log("Conectado ao StudySpace!");

    await carregarTarefas();
    await carregarMaterias();
    await carregarNotas();
    await carregarEventos();
}

iniciarBanco();