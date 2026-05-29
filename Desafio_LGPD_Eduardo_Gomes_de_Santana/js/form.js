
//class contato

class contato {

    constructor(nome, email, telefone, motivo, mensagem) {
        this.nome = nome;
        this.email = email;
        this.telefone = telefone;
        this.motivo = motivo;
        this.mensagem = mensagem;
    }

}

function Post(form, event) {

    event.preventDefault(); // impede o recarregtamento da página

    let data = new contato(form.elements.namedItem("nome").value,
        form.elements.namedItem("email").value,
        form.elements.namedItem("telefone").value,
        form.elements.namedItem("motivo").value,
        form.elements.namedItem("mensagem").value
    );

    console.log(data);

    Enviar(form, event);

    return false;
}

function Enviar(form, event) {
    event.preventDefault();

    let nome = document.getElementById("nomeid");

    if (nome.value != "") {
        alert('Obrigado sr(a) ' + nome.value + ' os seus dados foram encaminhados com sucesso!');
    }

    limparInputs(form);
}

function limparInputs(form) {

    const inputs = form.querySelectorAll('input, select, textarea');

    inputs.forEach(input => {
        if (input.type !== 'submit' && input.type !== 'button'){
            input.value = '';
        }
    });

}

// LGPD SPRINT 
function toggleButtonState(el){

    const botaoEnviar = document.getElementById("botaoenviarid");

    if(el.checked){
        botaoEnviar.disabled = false;
    } else {
        botaoEnviar.disabled = true;
    }
  
}

