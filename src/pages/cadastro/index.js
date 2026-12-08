// Seleciona o formulário e os campos
const formularioCadastro = document.querySelector('.auth-form');

if (formularioCadastro) {
    formularioCadastro.addEventListener('submit', function (evento) {
        evento.preventDefault();

        const nome = document.querySelector('#signup-name').value.trim();
        const email = document.querySelector('#signup-email').value.trim();
        const senha = document.querySelector('#signup-password').value;
        const confirmarSenha = document.querySelector('#signup-password-confirm').value;
        const termos = document.querySelector('#signup-terms').checked;

        // Confere se as duas senhas são iguais
        if (senha !== confirmarSenha) {
            alert('As senhas não são iguais. Confira e tente novamente.');
            return;
        }

        // Confere se os termos foram aceitos
        if (!termos) {
            alert('Você precisa aceitar os termos de uso.');
            return;
        }

        // Busca os usuários que já foram cadastrados
        let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];

        // Verifica se o e-mail já está cadastrado
        let emailExiste = false;

        for (let i = 0; i < usuarios.length; i++) {
            if (usuarios[i].email === email) {
                emailExiste = true;
            }
        }

        if (emailExiste) {
            alert('Esse e-mail já está cadastrado.');
            return;
        }

        // Guarda os dados do novo usuário no navegador
        const novoUsuario = {
            nome: nome,
            email: email,
            senha: senha
        };

        usuarios.push(novoUsuario);
        localStorage.setItem('usuarios', JSON.stringify(usuarios));

        alert('Cadastro realizado com sucesso!');
        window.location.href = '../login/index.html';
    });
}
