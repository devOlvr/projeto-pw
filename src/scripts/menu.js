const btnMenu = document.querySelector('.botao-menu');
const menu = document.querySelector('.lista-menu');

btnMenu.addEventListener('click', function () {
    menu.classList.toggle('ativo');

    if (menu.classList.contains('ativo')) {
        btnMenu.setAttribute('aria-expanded', 'true');
    } else {
        btnMenu.setAttribute('aria-expanded', 'false');
    }
});
