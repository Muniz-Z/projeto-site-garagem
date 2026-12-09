    function toggleActive(id) {
            var botao = document.getElementById(id);
            var botoes = document.getElementsByClassName('botao');
            for (var i = 0; i < botoes.length; i++) {
                botoes[i].classList.remove('ativo');
            }
            botao.classList.add('ativo');
        }