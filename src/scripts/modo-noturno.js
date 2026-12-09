const btnTema = document.getElementById('btnTema');
const iconeLua = document.querySelector('.icone-lua');
const iconeSol = document.querySelector('.icone-sol');

function trocarIcones() {
    if (document.body.classList.contains('modo-noturno')) {
        iconeLua.classList.add('desativado');
        iconeLua.classList.remove('ativo');
        iconeSol.classList.add('ativo');
        iconeSol.classList.remove('desativado');
    } else {
        iconeSol.classList.add('desativado');
        iconeSol.classList.remove('ativo');
        iconeLua.classList.add('ativo');
        iconeLua.classList.remove('desativado');
    }
}

function mudarTema() {
    document.body.classList.toggle('modo-noturno');

    if (document.body.classList.contains('modo-noturno')) {
        localStorage.setItem('modo', 'noturno');
    } else {
        localStorage.setItem('modo', 'claro');
    }

    trocarIcones();
}

function carregarTema() {
    if (localStorage.getItem('modo') === 'noturno') {
        document.body.classList.add('modo-noturno');
    }
    trocarIcones();
}

btnTema.addEventListener('click', mudarTema);

carregarTema();
