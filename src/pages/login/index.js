// Seleciona o formulário de login
const formularioLogin = document.querySelector('.auth-form');

if (formularioLogin) {
    formularioLogin.addEventListener('submit', function (evento) {
        evento.preventDefault();

        const email = document.querySelector('#login-email').value.trim();
        const senha = document.querySelector('#login-password').value;

        // Busca os usuários salvos no navegador
        const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
        let usuarioEncontrado = false;

        // Procura um usuário com o e-mail e a senha informados
        for (let i = 0; i < usuarios.length; i++) {
            if (usuarios[i].email === email && usuarios[i].senha === senha) {
                usuarioEncontrado = true;
            }
        }

        if (usuarioEncontrado) {
            alert('Login realizado com sucesso!');
            window.location.href = '../home/index.html';
        } else {
            alert('E-mail ou senha incorretos.');
        }
    });
}
