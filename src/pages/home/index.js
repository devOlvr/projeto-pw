// Seleciona o formulário de contato
const formularioContato = document.querySelector('.contact-form');

if (formularioContato) {
    formularioContato.addEventListener('submit', function (evento) {
        evento.preventDefault();

        const nome = document.querySelector('#contact-name').value.trim();
        const email = document.querySelector('#contact-email').value.trim();
        const mensagem = document.querySelector('#contact-message').value.trim();

        // Confere se os campos foram preenchidos
        if (nome === '' || email === '' || mensagem === '') {
            alert('Preencha todos os campos antes de enviar.');
        } else {
            alert('Mensagem enviada com sucesso!');
            formularioContato.reset();
        }
    });
}
