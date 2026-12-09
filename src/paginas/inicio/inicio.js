const formContato = document.getElementById('formContato');

function enviarMensagem(evento) {
    evento.preventDefault();

    const nome = document.getElementById('contatoNome').value.trim();
    const email = document.getElementById('contatoEmail').value.trim();
    const mensagem = document.getElementById('contatoMensagem').value.trim();

    if (nome === '' || email === '' || mensagem === '') {
        alert('Preencha todos os campos antes de enviar.');
    } else {
        alert('Mensagem enviada com sucesso!');
        formContato.reset();
    }
}

formContato.addEventListener('submit', enviarMensagem);
