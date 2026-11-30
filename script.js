function toggleMenu(event, idDoMenu) {
    event.preventDefault(); /* Evita que a tela pule para o topo */

    // (Opcional) Fecha outros menus abertos antes de abrir o novo
    var todosMenus = document.querySelectorAll('.dropdown-conteudo, .dropdown-cont');
    todosMenus.forEach(function (menu) {
        if (menu.id !== idDoMenu) {
            menu.classList.remove('mostrar');
        }
    });

    // Abre ou fecha o menu específico que foi clicado
    document.getElementById(idDoMenu).classList.toggle("mostrar");
}

/* Função única: Fecha os menus se o usuário clicar fora */
window.onclick = function (event) {
    // Verifica se onde o usuário clicou NÃO é um botão de menu ou a setinha
    if (!event.target.matches('.dropbtn') && !event.target.matches('.dropbt') && !event.target.matches('.drseta')) {

        // Pega todos os menus suspensos e remove a classe 'mostrar'
        var todosMenus = document.querySelectorAll(".dropdown-conteudo, .dropdown-cont");
        todosMenus.forEach(function (menu) {
            if (menu.classList.contains('mostrar')) {
                menu.classList.remove('mostrar');
            }
        });
    }
}


function mostrarTrimestre(numero) {
    // Esconde todos os trimestres que existirem na página
    var todos = document.querySelectorAll('.trimestre, [id^="tri"]');
    todos.forEach(function (el) {
        // apenas elementos do tipo Element com style
        if (el && el.style) el.style.display = 'none';
    });

    // Mostra o trimestre solicitado, se existir
    var alvo = document.getElementById('tri' + numero);
    if (alvo && alvo.style) {
        alvo.style.display = 'block';
    } else {
        // Se não encontrou, loga para ajudar no debug
        console.warn('mostrarTrimestre: elemento "tri' + numero + '" não encontrado nesta página.');
    }
}

let indexAtual = 0;

function mudarSlide(direcao) {
  const slides = document.getElementById('slides');
  const totalSlides = slides.children.length;

  indexAtual += direcao;

  if (indexAtual >= totalSlides) {
    indexAtual = 0;
  } else if (indexAtual < 0) {
    indexAtual = totalSlides - 1;
  }

  slides.style.transform = `translateX(${-indexAtual * 100}%)`;
}

/* =========================================
   CARROSSEL REUTILIZÁVEL (pode haver vários na mesma página)
   Uso: <div class="carousel" data-carousel> ... veja atividades-extras.html
   ========================================= */
document.querySelectorAll('[data-carousel]').forEach(function (car) {
    var trilho = car.querySelector('.carousel-slides');
    var total = trilho.children.length;
    var atual = 0;
    var dots = car.querySelector('.carousel-dots');

    for (var i = 0; i < total; i++) {
        var d = document.createElement('button');
        d.type = 'button';
        d.setAttribute('aria-label', 'Ir para o slide ' + (i + 1));
        d.dataset.i = i;
        dots.appendChild(d);
    }

    function ir(n) {
        atual = (n + total) % total;
        trilho.style.transform = 'translateX(' + (-atual * 100) + '%)';
        dots.querySelectorAll('button').forEach(function (b, k) {
            b.classList.toggle('ativo', k === atual);
        });
    }

    car.querySelector('.prev').addEventListener('click', function () { ir(atual - 1); });
    car.querySelector('.next').addEventListener('click', function () { ir(atual + 1); });
    dots.addEventListener('click', function (e) {
        if (e.target.dataset.i !== undefined) ir(parseInt(e.target.dataset.i, 10));
    });

    // arrastar no celular
    var x0 = null;
    car.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    car.addEventListener('touchend', function (e) {
        if (x0 === null) return;
        var dx = e.changedTouches[0].clientX - x0;
        if (Math.abs(dx) > 40) ir(atual + (dx < 0 ? 1 : -1));
        x0 = null;
    });

    ir(0);
});


/* =========================================
   GALERIA "Um pouco mais de mim" (fotos empilhadas + texto)
   Uso: <div class="galeria" data-galeria> ... veja index.html
   ========================================= */
document.querySelectorAll('[data-galeria]').forEach(function (gal) {
    var fotos = gal.querySelectorAll('.polaroid');
    var total = fotos.length;
    var info = gal.querySelector('.galeria-info');
    var titulo = gal.querySelector('.galeria-titulo');
    var texto = gal.querySelector('.galeria-texto');
    var num = gal.querySelector('.galeria-atual');
    var barra = gal.querySelector('.galeria-barra span');
    var atual = 0;
    var primeira = true;

    function doisDigitos(n) { return (n < 10 ? '0' : '') + n; }
    gal.querySelector('.galeria-total').textContent = '/ ' + doisDigitos(total);

    function mostrar(n) {
        atual = (n + total) % total;
        fotos.forEach(function (f, i) {
            f.dataset.pos = (i - atual + total) % total;
        });
        function atualizarTexto() {
            titulo.textContent = fotos[atual].dataset.titulo || '';
            texto.textContent = fotos[atual].dataset.texto || '';
            num.textContent = doisDigitos(atual + 1);
            barra.style.width = ((atual + 1) / total * 100) + '%';
            info.classList.remove('troca');
        }
        if (primeira) { primeira = false; atualizarTexto(); return; }
        info.classList.add('troca');
        setTimeout(atualizarTexto, 220);
    }

    gal.querySelector('.galeria-prev').addEventListener('click', function () { mostrar(atual - 1); });
    gal.querySelector('.galeria-next').addEventListener('click', function () { mostrar(atual + 1); });

    // clicar numa foto de trás traz ela para a frente
    fotos.forEach(function (f, i) {
        f.addEventListener('click', function () { if (i !== atual) mostrar(i); });
    });

    // arrastar no celular
    var x0 = null;
    gal.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    gal.addEventListener('touchend', function (e) {
        if (x0 === null) return;
        var dx = e.changedTouches[0].clientX - x0;
        if (Math.abs(dx) > 40) mostrar(atual + (dx < 0 ? 1 : -1));
        x0 = null;
    });

    mostrar(0);
});
