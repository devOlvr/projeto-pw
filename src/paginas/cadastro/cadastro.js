const formCadastro = document.getElementById('formCadastro');
const listaUsuarios = [];

function cadastrar(evento) {
    evento.preventDefault();

    const nome = document.getElementById('campoNome').value;
    const email = document.getElementById('campoEmail').value;
    const senha = document.getElementById('campoSenha').value;
    const confirmarSenha = document.getElementById('campoConfirmarSenha').value;

    if (nome === '' || email === '' || senha === '' || confirmarSenha === '') {
        alert('Preencha todos os campos.');
    } else if (senha !== confirmarSenha) {
        alert('As senhas não são iguais.');
    } else {
        listaUsuarios.push({ nome: nome, email: email, senha: senha });
        alert('Cadastro realizado!');
        window.location.href = '../login/tela-login.html';
    }
}

formCadastro.addEventListener('submit', cadastrar);
