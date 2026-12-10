document.addEventListener("DOMContentLoaded", function () {

    // ===== Garante o menu hambúrguer em TODAS as páginas =====
    // Se a página não tiver o botão ☰ ou o menu lateral, eles são criados aqui.
    (function garantirMenuMobile() {
        const nav = document.querySelector('.navbar') || document.querySelector('nav');
        if (!nav) return;

        const paginas = [
            ['index.html', 'Início'],
            ['pontos-turisticos.html', 'Pontos Turísticos'],
            ['personalidades.html', 'Personalidades'],
            ['gastronomia.html', 'Gastronomia'],
            ['hospedagem.html', 'Hospedagem'],
            ['historia.html', 'História'],
            ['roteiros.html', 'Roteiros'],
            ['informacoes.html', 'Informações e Serviços'],
            ['mobilidade.html', 'Mobilidade'],
            ['entretenimento.html', 'Entretenimento'],
            ['eventos.html', 'Eventos'],
            ['guias-turisticos.html', 'Guias de Turismo'],
            ['agencia-viagens.html', 'Agências de Viagens']
        ];

        // Página atual (para marcar o item ativo no menu)
        const atual = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

        // Botão ☰
        if (!document.getElementById('menuToggle')) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'menu-toggle';
            btn.id = 'menuToggle';
            btn.setAttribute('aria-label', 'Abrir menu');
            btn.textContent = '☰';
            nav.appendChild(btn);
        }

        // Fundo escuro atrás do menu
        if (!document.getElementById('mobileMenuOverlay')) {
            const overlay = document.createElement('div');
            overlay.className = 'mobile-menu-overlay';
            overlay.id = 'mobileMenuOverlay';
            document.body.appendChild(overlay);
        }

        // Menu lateral
        if (!document.getElementById('mobileMenu')) {
            const itens = paginas.map(function (p) {
                const ativo = (p[0] === atual) ? ' class="active"' : '';
                return '<li><a href="' + p[0] + '"' + ativo + '>' + p[1] + '</a></li>';
            }).join('');

            const aside = document.createElement('aside');
            aside.className = 'mobile-menu';
            aside.id = 'mobileMenu';
            aside.innerHTML =
                '<div class="mobile-menu-header">' +
                    '<h2>Explore o Sul Capixaba</h2>' +
                    '<button type="button" class="mobile-menu-close" id="mobileMenuClose" aria-label="Fechar menu">✕</button>' +
                '</div>' +
                '<ul class="mobile-menu-list">' + itens + '</ul>';
            document.body.appendChild(aside);
        }
    })();

    // ===== Navbar: efeito ao rolar =====
    const navbar = document.getElementById('navbar');
    if (navbar) {
        const atualizarNavbar = () => {
            navbar.classList.toggle('scrolled', window.scrollY > 50);
        };
        window.addEventListener('scroll', atualizarNavbar);
        atualizarNavbar();
    }

    // ===== Menu mobile =====
    const menuToggle = document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
    const mobileMenuClose = document.getElementById('mobileMenuClose');

    const abrirMenu = () => {
        if (!mobileMenu || !mobileMenuOverlay) return;
        mobileMenu.classList.add('active');
        mobileMenuOverlay.classList.add('active');
    };
    const fecharMenu = () => {
        if (!mobileMenu || !mobileMenuOverlay) return;
        mobileMenu.classList.remove('active');
        mobileMenuOverlay.classList.remove('active');
    };

    if (menuToggle && mobileMenu && mobileMenuOverlay) {
        menuToggle.addEventListener('click', abrirMenu);
        if (mobileMenuClose) mobileMenuClose.addEventListener('click', fecharMenu);
        mobileMenuOverlay.addEventListener('click', fecharMenu);
    }

    // ===== Modal genérico (Saiba mais) =====
    window.abrirModal = function (titulo, descricao) {
        const modalOverlay = document.getElementById('modalOverlay');
        if (!modalOverlay) return;
        const t = document.getElementById('modalTitulo');
        const d = document.getElementById('modalDescricao');
        if (t) t.textContent = titulo;
        if (d) d.textContent = descricao;
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    window.fecharModal = function () {
        const modalOverlay = document.getElementById('modalOverlay');
        if (modalOverlay) {
            modalOverlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    };

    // =========================================
    // PESQUISA GLOBAL
    // =========================================

    // Base de busca (título, categoria e palavras extras que também encontram o item)
    const siteDatabase = [
        // --- Páginas do site ---
        { title: "Pontos Turísticos", desc: "Página", link: "pontos-turisticos.html", extra: "passeios atracoes cachoeiras" },
        { title: "Personalidades", desc: "Página", link: "personalidades.html", extra: "famosos artistas" },
        { title: "Gastronomia", desc: "Página", link: "gastronomia.html", extra: "restaurantes comida onde comer" },
        { title: "Hospedagem", desc: "Página", link: "hospedagem.html", extra: "hotel pousada dormir" },
        { title: "História", desc: "Página", link: "historia.html", extra: "historia da cidade" },
        { title: "Roteiros", desc: "Página", link: "roteiros.html", extra: "roteiro passeio dia" },
        { title: "Informações e Serviços", desc: "Página", link: "informacoes.html", extra: "como chegar telefones uteis" },
        { title: "Mobilidade", desc: "Página", link: "mobilidade.html", extra: "onibus taxi transporte" },
        { title: "Entretenimento", desc: "Página", link: "entretenimento.html", extra: "lazer diversao" },
        { title: "Eventos", desc: "Página", link: "eventos.html", extra: "festas agenda" },
        { title: "Guias de Turismo", desc: "Página", link: "guias-turisticos.html", extra: "guia turistico" },
        { title: "Agências de Viagens", desc: "Página", link: "agencia-viagens.html", extra: "agencia viagem pacotes passagens" },

        // --- Pontos turísticos ---
        { title: "Parque Natural do Itabira", desc: "Pontos turísticos", link: "pontos-turisticos.html" },
        { title: "Pedra da Penha", desc: "Pontos turísticos", link: "pontos-turisticos.html" },
        { title: "Casa de Cultura Roberto Carlos", desc: "Pontos turísticos", link: "pontos-turisticos.html" },
        { title: "Casa dos Braga", desc: "Pontos turísticos", link: "pontos-turisticos.html" },
        { title: "Floresta Nacional de Pacotuba", desc: "Pontos turísticos", link: "pontos-turisticos.html" },
        { title: "Cachoeira Alta", desc: "Pontos turísticos", link: "pontos-turisticos.html" },

        // --- História ---
        { title: "Museu Ferroviário Domingos Lage", desc: "História", link: "historia.html" },
        { title: "Ponte do Arco", desc: "História", link: "historia.html" },

        // --- Personalidades ---
        { title: "Roberto Carlos", desc: "Personalidades", link: "personalidades.html" },
        { title: "Rubem Braga", desc: "Personalidades", link: "personalidades.html" },

        // --- Gastronomia ---
        { title: "Aloisio's Restaurante", desc: "Gastronomia", link: "gastronomia.html" },
        { title: "K-Skina Lanches e Pizzaria", desc: "Gastronomia", link: "gastronomia.html" },
        { title: "Kioto Culinária Japonesa", desc: "Gastronomia", link: "gastronomia.html" },
        { title: "River's Grill", desc: "Gastronomia", link: "gastronomia.html" },

        // --- Hospedagem ---
        { title: "Hotel Fazenda Cafundó", desc: "Hospedagem", link: "hospedagem.html" },

        // --- Roteiros / Informações / Guias ---
        { title: "Roteiro de 1 Dia", desc: "Roteiros", link: "roteiros.html" },
        { title: "Como Chegar", desc: "Informações", link: "informacoes.html" },
        { title: "Guias Turísticos", desc: "Guias", link: "guias-turisticos.html" },

        // --- Mobilidade: viações (abrem a página de detalhes de cada uma) ---
        { title: "Viação Real Ita", desc: "Mobilidade · Ônibus intermunicipal", link: "mobilidade.html", extra: "onibus rodoviaria passagem real ita" },
        { title: "Viação Sudeste", desc: "Mobilidade · Ônibus intermunicipal", link: "mobilidade.html", extra: "onibus rodoviaria passagem" },
        { title: "Viação Planeta", desc: "Mobilidade · Ônibus intermunicipal", link: "mobilidade.html", extra: "onibus rodoviaria passagem" },
        { title: "Viação Alvorada", desc: "Mobilidade · Ônibus intermunicipal", link: "mobilidade.html", extra: "onibus rodoviaria passagem" },
        { title: "Águia Branca", desc: "Mobilidade · Ônibus interestadual", link: "mobilidade.html", extra: "onibus rodoviaria passagem viacao aguia branca" },
        { title: "Nova Itapemirim", desc: "Mobilidade · Ônibus interestadual", link: "mobilidade.html", extra: "onibus rodoviaria passagem viacao itapemirim" },
        { title: "Viação Rio Doce", desc: "Mobilidade · Ônibus interestadual", link: "mobilidade.html", extra: "onibus rodoviaria passagem" },
        { title: "Gontijo", desc: "Mobilidade · Ônibus interestadual", link: "mobilidade.html", extra: "onibus rodoviaria passagem viacao" },
        { title: "Expresso União", desc: "Mobilidade · Ônibus interestadual", link: "mobilidade.html", extra: "onibus rodoviaria passagem viacao uniao" },

        // --- Mobilidade: aplicativos ---
        { title: "Ponto Cachoeiro", desc: "Mobilidade · App de ônibus municipal", link: "mobilidade.html", extra: "aplicativo onibus transporte publico horarios" },
        { title: "Uber", desc: "Mobilidade · Carro de aplicativo", link: "mobilidade.html", extra: "aplicativo corrida motorista" },
        { title: "99", desc: "Mobilidade · Carro de aplicativo", link: "mobilidade.html", extra: "aplicativo corrida motorista noventa e nove" },
        { title: "Real Mob", desc: "Mobilidade · Carro de aplicativo", link: "mobilidade.html", extra: "aplicativo corrida motorista" },
        { title: "Ubiz Car", desc: "Mobilidade · Carro de aplicativo", link: "mobilidade.html", extra: "aplicativo corrida motorista ubiz" },
        { title: "Mob 10", desc: "Mobilidade · Carro de aplicativo", link: "mobilidade.html", extra: "aplicativo corrida motorista mob10" },

        // --- Mobilidade: locadoras de veículos ---
        { title: "Localiza", desc: "Mobilidade · Locadora de veículos", link: "mobilidade.html", extra: "aluguel alugar carro" },
        { title: "Rede Brasil (RBR)", desc: "Mobilidade · Locadora de veículos", link: "mobilidade.html", extra: "rbr aluguel alugar carro" },
        { title: "Real Loc", desc: "Mobilidade · Locadora de veículos", link: "mobilidade.html", extra: "aluguel alugar carro" },
        { title: "Top Prime", desc: "Mobilidade · Locadora de veículos", link: "mobilidade.html", extra: "aluguel alugar carro" },
        { title: "Uniloc", desc: "Mobilidade · Locadora de veículos", link: "mobilidade.html", extra: "aluguel alugar van" },
        { title: "Soares Locação", desc: "Mobilidade · Locadora de veículos", link: "mobilidade.html", extra: "aluguel alugar van motorista" },

        // --- Agências de viagens (cidade) ---
        { title: "Luzytur Viagens e Turismo", desc: "Agências de Viagens", link: "agencia-viagens.html" },
        { title: "Eco Tour Brasil", desc: "Agências de Viagens", link: "agencia-viagens.html" },
        { title: "AP Viagens & Eventos", desc: "Agências de Viagens", link: "agencia-viagens.html" },
        { title: "CVC Perim Center", desc: "Agências de Viagens", link: "agencia-viagens.html" },
        { title: "Itatur Turismo", desc: "Agências de Viagens", link: "agencia-viagens.html" },
        { title: "Realize Viagens", desc: "Agências de Viagens", link: "agencia-viagens.html" },
        { title: "Deal Viagens", desc: "Agências de Viagens", link: "agencia-viagens.html" },

        // --- Agências online ---
        { title: "Emerson Tour", desc: "Agências de Viagens (online)", link: "agencia-viagens.html" },
        { title: "Cristiantur Turismo", desc: "Agências de Viagens (online)", link: "agencia-viagens.html" },
        { title: "Fassa Tour", desc: "Agências de Viagens (online)", link: "agencia-viagens.html" },
        { title: "Viatorum Viagens", desc: "Agências de Viagens (online)", link: "agencia-viagens.html" },
        { title: "L3 Turismo", desc: "Agências de Viagens (online)", link: "agencia-viagens.html" },
        { title: "Sonhajar Turismo", desc: "Agências de Viagens (online)", link: "agencia-viagens.html" },
        { title: "ONG Caminhadas e Trilhas", desc: "Agências de Viagens (online)", link: "agencia-viagens.html" },
        { title: "Paulinho Passeios Espírito Santo", desc: "Agências de Viagens (online)", link: "agencia-viagens.html" },
        { title: "Silêncio de Maria", desc: "Agências de Viagens (online)", link: "agencia-viagens.html" },
        { title: "Don Quixote Turismo", desc: "Agências de Viagens (online)", link: "agencia-viagens.html" },
        { title: "D'Agostini Viagens e Turismo", desc: "Agências de Viagens (online)", link: "agencia-viagens.html" },
        { title: "Baioco Turismo", desc: "Agências de Viagens (online)", link: "agencia-viagens.html" }
    ];

    // Remove acentos e deixa minúsculo (assim "historia" encontra "História")
    const normalizar = (texto) =>
        String(texto).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

    // Escapa texto antes de colocar no HTML
    const escaparHTML = (texto) =>
        String(texto).replace(/[&<>"']/g, (c) => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
        }[c]));

    // Se a página não tiver a janela de pesquisa, cria automaticamente
    function garantirJanelaDePesquisa() {
        if (document.getElementById('searchModal')) return;

        const modal = document.createElement('div');
        modal.className = 'search-modal';
        modal.id = 'searchModal';
        modal.innerHTML =
            '<div class="search-box-container">' +
                '<button type="button" class="search-close" id="closeSearch" aria-label="Fechar pesquisa">✕</button>' +
                '<input type="text" id="globalSearchInput" placeholder="Pesquisar no site..." autocomplete="off" aria-label="Pesquisar no site">' +
            '</div>' +
            '<div class="search-results" id="searchResults"></div>';
        document.body.appendChild(modal);
    }

    garantirJanelaDePesquisa();

    const searchBtn = document.getElementById('searchBtn');
    const searchModal = document.getElementById('searchModal');
    const closeSearch = document.getElementById('closeSearch');
    const globalSearchInput = document.getElementById('globalSearchInput');
    const searchResults = document.getElementById('searchResults');

    if (searchModal && globalSearchInput && searchResults) {

        const abrirBusca = () => {
            fecharMenu();
            searchModal.classList.add('active');
            document.body.style.overflow = 'hidden';
            setTimeout(() => globalSearchInput.focus(), 50);
        };

        const fecharBusca = () => {
            searchModal.classList.remove('active');
            document.body.style.overflow = '';
            globalSearchInput.value = '';
            searchResults.innerHTML = '';
        };

        // Botão "Pesquisar" da barra de navegação
        if (searchBtn) searchBtn.addEventListener('click', abrirBusca);

        // Atalho no menu mobile (o botão da barra some em telas pequenas)
        const listaMobile = document.querySelector('.mobile-menu-list');
        if (listaMobile && !document.getElementById('mobileSearchItem')) {
            const li = document.createElement('li');
            li.id = 'mobileSearchItem';
            li.innerHTML = '<a href="#">🔍 Pesquisar</a>';
            li.querySelector('a').addEventListener('click', (e) => {
                e.preventDefault();
                abrirBusca();
            });
            listaMobile.insertBefore(li, listaMobile.firstChild);
        }

        if (closeSearch) closeSearch.addEventListener('click', fecharBusca);

        // Clicar no fundo escuro fecha a pesquisa
        searchModal.addEventListener('click', (e) => {
            if (e.target === searchModal) fecharBusca();
        });

        // ESC fecha; Ctrl+K / "/" abrem
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && searchModal.classList.contains('active')) {
                fecharBusca();
                return;
            }
            const digitando = /^(input|textarea|select)$/i.test((e.target.tagName || ''));
            if ((e.ctrlKey && e.key.toLowerCase() === 'k') || (e.key === '/' && !digitando)) {
                e.preventDefault();
                abrirBusca();
            }
        });

        // Pesquisa enquanto digita
        globalSearchInput.addEventListener('input', (e) => {
            const termo = normalizar(e.target.value.trim());
            searchResults.innerHTML = '';
            if (termo.length < 2) return;

            // Todas as palavras digitadas precisam aparecer (ex.: "agencia cvc")
            const palavras = termo.split(/\s+/).filter(Boolean);
            const filtrados = siteDatabase.filter(item => {
                const alvo = normalizar(item.title + ' ' + item.desc + ' ' + (item.extra || ''));
                return palavras.every(p => alvo.includes(p));
            });

            if (filtrados.length === 0) {
                searchResults.innerHTML = '<div class="search-result-item"><p>Nenhum resultado encontrado.</p></div>';
                return;
            }

            filtrados.forEach(item => {
                const a = document.createElement('a');
                a.href = item.link;
                a.className = 'search-result-item';
                a.innerHTML = '<h4>' + escaparHTML(item.title) + '</h4><p>' + escaparHTML(item.desc) + '</p>';
                searchResults.appendChild(a);
            });
        });

        // Enter abre o primeiro resultado
        globalSearchInput.addEventListener('keydown', (e) => {
            if (e.key !== 'Enter') return;
            const primeiro = searchResults.querySelector('a.search-result-item');
            if (primeiro) window.location.href = primeiro.getAttribute('href');
        });
    }

    // ===== Rodapé: botão de créditos (Instagram) =====
    const btnCreditos = document.getElementById('btnCreditos');
    const creditosPanel = document.getElementById('creditosPanel');

    if (btnCreditos && creditosPanel) {
        btnCreditos.addEventListener('click', (e) => {
            e.stopPropagation();
            const aberto = creditosPanel.classList.toggle('aberto');
            btnCreditos.setAttribute('aria-expanded', aberto);
        });

        // Fecha ao clicar fora
        document.addEventListener('click', (e) => {
            if (!creditosPanel.contains(e.target)) {
                creditosPanel.classList.remove('aberto');
                btnCreditos.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // ===== Cards que viram: toque no celular (TODAS as páginas) =====
    // Este é o ÚNICO código que vira os cards no toque. Ele escuta o clique na
    // fase de "captura" (antes de chegar no card) e para a propagação, assim os
    // scripts antigos que ainda existem dentro de guias-turisticos.html,
    // agencia-viagens.html e roteiros.html NÃO viram o card uma segunda vez
    // (era isso que fazia o card virar e desvirar no mesmo toque = "parado").
    (function configurarCardsQueViram() {
        const ehToque = window.matchMedia('(hover: none), (pointer: coarse)').matches;
        const cards = document.querySelectorAll('.flip-card, .foto-flip');
        if (!ehToque || !cards.length) return;

        const todosVirados = () =>
            document.querySelectorAll('.flip-card.flipped, .foto-flip.flipped');

        // Um escutador em cada "pai" dos cards (a grade que contém os cards)
        const pais = new Set();
        cards.forEach(function (c) { pais.add(c.parentElement); });

        pais.forEach(function (pai) {
            pai.addEventListener('click', function (e) {
                const card = e.target.closest('.flip-card, .foto-flip');
                if (!card || !pai.contains(card)) return;

                // Botões e links do verso (WhatsApp, Instagram, Maps...) funcionam normal
                if (e.target.closest('a, button')) return;

                e.stopPropagation(); // impede o script antigo da página de virar de novo

                const vaiVirar = !card.classList.contains('flipped');
                todosVirados().forEach(function (c) {
                    if (c !== card) c.classList.remove('flipped');
                });
                card.classList.toggle('flipped', vaiVirar);
            }, true);
        });

        // Tocar fora de qualquer card desvira os que estiverem virados
        document.addEventListener('click', function (e) {
            if (e.target.closest('.flip-card, .foto-flip')) return;
            todosVirados().forEach(function (c) { c.classList.remove('flipped'); });
        });
    })();
});
