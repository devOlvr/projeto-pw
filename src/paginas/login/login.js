const formLogin = document.getElementById('formLogin');

function fazerLogin(evento) {
    evento.preventDefault();

    const email = document.getElementById('campoEmail').value;
    const senha = document.getElementById('campoSenha').value;

    if (email === '' || senha === '') {
        alert('Preencha o e-mail e a senha.');
    } else {
        alert('Login efetuado!');
        window.location.href = '../inicio/tela-inicio.html';
    }
}

formLogin.addEventListener('submit', fazerLogin);
