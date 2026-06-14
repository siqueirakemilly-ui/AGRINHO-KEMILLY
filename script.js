// script.js

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. DADOS DOS COMPONENTES (ARRAY DE OBJETOS)
    // ==========================================
    
    const tecnologias = [
        {
            meta: "Manejo Integrado",
            titulo: "Tecnologia de Aplicação Educacional e MIP",
            descricao: "Implementação de monitoramento de pragas baseado em armadilhas de precisão e previsão climática. Evita aplicações calendarizadas redundantes, diminuindo em até 40% a carga química sobre o ecossistema regional.",
            icone: "fa-solid fa-calculator"
        },
        {
            meta: "Segurança Hídrica",
            titulo: "Zonamento de Amortecimento de Microbacias",
            descricao: "Mapas dinâmicos detalhando as áreas de preservação permanente e faixas de segurança obrigatórias para aplicação terrestre. Proteção integral dos rios fundamentais do centro do Paraná.",
            icone: "fa-solid fa-droplet"
        },
        {
            meta: "Inovação Biológica",
            titulo: "Inserção de Defensivos Bioinsumos",
            descricao: "Consorciação de defensivos químicos tradicionais com agentes macro e microbiológicos. Acelera o controle de lagartas e percevejos sem induzir resistência severa nas populações locais.",
            icone: "fa-solid fa-dna"
        }
    ];

    const faqs = [
        {
            pergunta: "Quais são as regras básicas de armazenamento de defensivos agrícolas?",
            resposta: "O armazenamento deve ocorrer em local isolado, com ventilação adequada, piso impermeável e bacias de contenção para eventuais vazamentos. O acesso deve ser restrito a pessoal capacitado, portando chaves e sinalização de risco explícita em conformidade com as normas estaduais da ADAPAR."
        },
        {
            pergunta: "Como estudantes e pesquisadores podem colaborar com o portal?",
            resposta: "Disponibilizamos um canal de submissão de artigos e dados de monitoramento de campo. Pesquisas validadas na região central do Paraná sobre eficiência de bicos de pulverização e deriva de defensivos podem ser anexadas diretamente via formulário técnico."
        },
        {
            pergunta: "O que diz a legislação do Paraná sobre a devolução de embalagens vazias?",
            resposta: "Todas as embalagens rígidas devem passar obrigatoriamente pela tríplice lavagem no momento do preparo da calda. Posteriormente, o produtor tem o prazo legal de até um ano para realizar a devolução nas unidades ou postos de recebimento licenciados pelo INPEV."
        }
    ];

    // ==========================================
    // 2. RENDERIZAÇÃO DINÂMICA DO CARROSSEL
    // ==========================================
    const carouselContainer = document.getElementById('dynamic-carousel');
    
    if (carouselContainer) {
        tecnologias.forEach(item => {
            const slide = document.createElement('div');
            slide.classList.add('carousel-item');
            slide.innerHTML = `
                <div class="carousel-card">
                    <div class="carousel-card-content">
                        <span class="carousel-meta">${item.meta}</span>
                        <h3>${item.titulo}</h3>
                        <p>${item.descricao}</p>
                    </div>
                    <div class="carousel-graphic-placeholder">
                        <i class="${item.icone}"></i>
                    </div>
                </div>
            `;
            carouselContainer.appendChild(slide);
        });
    }

    // Lógica de Movimentação do Carrossel
    let currentSlide = 0;
    const totalSlides = tecnologias.length;
    const nextBtn = document.getElementById('carousel-next');
    const prevBtn = document.getElementById('carousel-prev');

    function updateCarousel() {
        if (carouselContainer) {
            carouselContainer.style.transform = `translateX(-${currentSlide * 100}%)`;
        }
    }

    if (nextBtn && prevBtn) {
        nextBtn.addEventListener('click', () => {
            currentSlide = (currentSlide + 1) % totalSlides;
            updateCarousel();
        });

        prevBtn.addEventListener('click', () => {
            currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
            updateCarousel();
        });
    }

    // ==========================================
    // 3. RENDERIZAÇÃO DINÂMICA DO ACORDEÃO
    // ==========================================
    const accordionContainer = document.getElementById('dynamic-accordion');

    if (accordionContainer) {
        faqs.forEach((item, index) => {
            const accItem = document.createElement('div');
            accItem.classList.add('accordion-item');
            accItem.innerHTML = `
                <button class="accordion-header" aria-expanded="false" aria-controls="faq-content-${index}">
                    <span>${item.pergunta}</span>
                    <i class="fa-solid fa-chevron-down"></i>
                </button>
                <div id="faq-content-${index}" class="accordion-content">
                    <div class="accordion-content-inner">
                        <p>${item.resposta}</p>
                    </div>
                </div>
            `;
            accordionContainer.appendChild(accItem);
        });

        // Event Listener para abertura das sanfonas
        const headers = accordionContainer.querySelectorAll('.accordion-header');
        headers.forEach(header => {
            header.addEventListener('click', () => {
                const parent = header.parentElement;
                const isExpanded = header.getAttribute('aria-expanded') === 'true';
                
                // Fecha todos antes de abrir o atual (comportamento sanfona exclusivo)
                accordionContainer.querySelectorAll('.accordion-item').forEach(item => {
                    item.classList.remove('active');
                    item.querySelector('.accordion-header').setAttribute('aria-expanded', 'false');
                });

                if (!isExpanded) {
                    parent.classList.add('active');
                    header.setAttribute('aria-expanded', 'true');
                }
            });
        });
    }

    // ==========================================
    // 4. ACESSIBILIDADE - TAMANHO DE FONTE
    // ==========================================
    const btnFontIncrease = document.getElementById('btn-font-increase');
    const btnFontDecrease = document.getElementById('btn-font-decrease');
    let currentFontSize = 16; // Inicial alinhado com o :root CSS

    if (btnFontIncrease && btnFontDecrease) {
        btnFontIncrease.addEventListener('click', () => {
            if (currentFontSize < 24) {
                currentFontSize += 2;
                document.documentElement.style.setProperty('--base-font-size', `${currentFontSize}px`);
            }
        });

        btnFontDecrease.addEventListener('click', () => {
            if (currentFontSize > 12) {
                currentFontSize -= 2;
                document.documentElement.style.setProperty('--base-font-size', `${currentFontSize}px`);
            }
        });
    }

    // ==========================================
    // 5. ACESSIBILIDADE - ALTO CONTRASTE
    // ==========================================
    const btnContrast = document.getElementById('btn-contrast');
    
    if (btnContrast) {
        btnContrast.addEventListener('click', () => {
            document.body.classList.toggle('high-contrast');
            
            // Grava o estado na sessão do usuário
            const isHighContrast = document.body.classList.contains('high-contrast');
            localStorage.setItem('highContrastActive', isHighContrast);
        });

        // Restaura preferência anterior se houver
        if (localStorage.getItem('highContrastActive') === 'true') {
            document.body.classList.add('high-contrast');
        }
    }
});