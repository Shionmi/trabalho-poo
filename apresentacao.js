let slideAtual = 0;
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;

// Inicializa a apresentação
function iniciarApresentacao() {
    mostrarSlide(0);
    configurarTeclado();
}

// Mostra um slide específico
function mostrarSlide(indice) {
    // Remove classe active de todos os slides
    slides.forEach(slide => slide.classList.remove('active'));
    
    // Valida o índice
    if (indice < 0) {
        indice = 0;
    }
    if (indice >= totalSlides) {
        indice = totalSlides - 1;
    }
    
    // Atualiza índice atual
    slideAtual = indice;
    
    // Adiciona classe active ao slide atual
    slides[slideAtual].classList.add('active');
    
    // Rola para o topo
    window.scrollTo(0, 0);
}

// Próximo slide
function proximoSlide() {
    if (slideAtual < totalSlides - 1) {
        mostrarSlide(slideAtual + 1);
    }
}

// Slide anterior
function slideAnterior() {
    if (slideAtual > 0) {
        mostrarSlide(slideAtual - 1);
    }
}

// Volta para o início
function voltarInicio() {
    mostrarSlide(0);
}

// Configurar navegação por teclado
function configurarTeclado() {
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowRight' || e.key === ' ') {
            e.preventDefault();
            proximoSlide();
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            slideAnterior();
        } else if (e.key === 'Home') {
            e.preventDefault();
            voltarInicio();
        } else if (e.key === 'End') {
            e.preventDefault();
            mostrarSlide(totalSlides - 1);
        }
    });
}

// Inicializa quando o DOM estiver pronto
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciarApresentacao);
} else {
    iniciarApresentacao();
}

// Informações adicionais para debug
console.log(`Apresentação carregada com ${totalSlides} slides`);
console.log('Navegação:');
console.log('- Seta direita / Espaço: Próximo slide');
console.log('- Seta esquerda: Slide anterior');
console.log('- Home: Primeiro slide');
console.log('- End: Último slide');
console.log('- Botões na tela: Navegar entre slides');
