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
        { title: "Parque Natural do Itabira", desc: "Pontos turísticos", link: "pontos-turisticos.html" },
        { title: "Pedra da Penha", desc: "Pontos turísticos", link: "pontos-turisticos.html", extra: "pedra" },
        { title: "Casa de Cultura Roberto Carlos", desc: "Pontos turísticos", link: "pontos-turisticos.html", extra: "rei museu" },
        { title: "Casa dos Braga", desc: "Pontos turísticos", link: "pontos-turisticos.html", extra: "rubem braga museu" },
        { title: "Floresta Nacional de Pacotuba", desc: "Pontos turísticos", link: "pontos-turisticos.html" },
        { title: "Cachoeira Alta", desc: "Pontos turísticos", link: "pontos-turisticos.html", extra: "cachoeira banho" },
        { title: "Museu Ferroviário Domingos Lage", desc: "História", link: "historia.html" },
        { title: "Ponte do Arco", desc: "História", link: "historia.html" },
        { title: "Roberto Carlos", desc: "Personalidades · O Rei", link: "personalidades.html", extra: "famoso artista cachoeirense" },
        { title: "Rubem Braga", desc: "Personalidades · O Mestre da Crônica", link: "personalidades.html", extra: "famoso artista cachoeirense" },
        { title: "Aloisio's Restaurante", desc: "Gastronomia", link: "gastronomia.html" },
        { title: "K-Skina Lanches e Pizzaria", desc: "Gastronomia", link: "gastronomia.html" },
        { title: "Kioto Culinária Japonesa", desc: "Gastronomia", link: "gastronomia.html", extra: "restaurante comida bar onde comer" },
        { title: "River's Grill", desc: "Gastronomia", link: "gastronomia.html", extra: "restaurante comida bar onde comer" },
        { title: "Hotel Fazenda Cafundó", desc: "Hospedagem", link: "hospedagem.html" },
        { title: "Roteiro de 1 Dia", desc: "Roteiros", link: "roteiros.html" },
        { title: "Como Chegar", desc: "Informações", link: "informacoes.html" },
        { title: "Guias Turísticos", desc: "Guias", link: "guias-turisticos.html" },
        { title: "Viação Real Ita", desc: "Mobilidade · Ônibus intermunicipal", link: "mobilidade.html", extra: "onibus rodoviaria passagem real ita" },
        { title: "Viação Sudeste", desc: "Mobilidade · Ônibus intermunicipal", link: "mobilidade.html", extra: "onibus rodoviaria passagem" },
        { title: "Viação Planeta", desc: "Mobilidade · Ônibus intermunicipal", link: "mobilidade.html", extra: "onibus rodoviaria passagem" },
        { title: "Viação Alvorada", desc: "Mobilidade · Ônibus intermunicipal", link: "mobilidade.html", extra: "onibus rodoviaria passagem" },
        { title: "Águia Branca", desc: "Mobilidade · Ônibus interestadual", link: "mobilidade.html", extra: "onibus rodoviaria passagem viacao aguia branca" },
        { title: "Nova Itapemirim", desc: "Mobilidade · Ônibus interestadual", link: "mobilidade.html", extra: "onibus rodoviaria passagem viacao itapemirim" },
        { title: "Viação Rio Doce", desc: "Mobilidade · Ônibus interestadual", link: "mobilidade.html", extra: "onibus rodoviaria passagem" },
        { title: "Gontijo", desc: "Mobilidade · Ônibus interestadual", link: "mobilidade.html", extra: "onibus rodoviaria passagem viacao" },
        { title: "Expresso União", desc: "Mobilidade · Ônibus interestadual", link: "mobilidade.html", extra: "onibus rodoviaria passagem viacao uniao" },
        { title: "Ponto Cachoeiro", desc: "Mobilidade · App de ônibus municipal", link: "mobilidade.html", extra: "aplicativo onibus transporte publico horarios" },
        { title: "Uber", desc: "Mobilidade · Carro de aplicativo", link: "mobilidade.html", extra: "aplicativo corrida motorista" },
        { title: "99", desc: "Mobilidade · Carro de aplicativo", link: "mobilidade.html", extra: "aplicativo corrida motorista noventa e nove" },
        { title: "Real Mob", desc: "Mobilidade · Carro de aplicativo", link: "mobilidade.html", extra: "aplicativo corrida motorista" },
        { title: "Ubiz Car", desc: "Mobilidade · Carro de aplicativo", link: "mobilidade.html", extra: "aplicativo corrida motorista ubiz" },
        { title: "Mob 10", desc: "Mobilidade · Carro de aplicativo", link: "mobilidade.html", extra: "aplicativo corrida motorista mob10" },
        { title: "Localiza", desc: "Mobilidade · Locadora de veículos", link: "mobilidade.html", extra: "aluguel alugar carro" },
        { title: "Rede Brasil (RBR)", desc: "Mobilidade · Locadora de veículos", link: "mobilidade.html", extra: "rbr aluguel alugar carro" },
        { title: "Real Loc", desc: "Mobilidade · Locadora de veículos", link: "mobilidade.html", extra: "aluguel alugar carro" },
        { title: "Top Prime", desc: "Mobilidade · Locadora de veículos", link: "mobilidade.html", extra: "aluguel alugar carro" },
        { title: "Uniloc", desc: "Mobilidade · Locadora de veículos", link: "mobilidade.html", extra: "aluguel alugar van" },
        { title: "Soares Locação", desc: "Mobilidade · Locadora de veículos", link: "mobilidade.html", extra: "aluguel alugar van motorista" },
        { title: "Luzytur Viagens e Turismo", desc: "Agências de Viagens", link: "agencia-viagens.html" },
        { title: "Eco Tour Brasil", desc: "Agências de Viagens", link: "agencia-viagens.html" },
        { title: "AP Viagens & Eventos", desc: "Agências de Viagens", link: "agencia-viagens.html" },
        { title: "CVC Perim Center", desc: "Agências de Viagens", link: "agencia-viagens.html" },
        { title: "Itatur Turismo", desc: "Agências de Viagens", link: "agencia-viagens.html" },
        { title: "Realize Viagens", desc: "Agências de Viagens", link: "agencia-viagens.html" },
        { title: "Deal Viagens", desc: "Agências de Viagens", link: "agencia-viagens.html" },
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
        { title: "Baioco Turismo", desc: "Agências de Viagens (online)", link: "agencia-viagens.html" },
        { title: "Pico do Itabira", desc: "Pontos turísticos", link: "pontos-turisticos.html", extra: "parque natural do itabira montanha trilha mirante" },
        { title: "Ponte de Ferro", desc: "Pontos turísticos", link: "pontos-turisticos.html", extra: "ponte trilhos ferroviaria" },
        { title: "FLONA - Floresta Nacional de Pacotuba", desc: "Pontos turísticos", link: "pontos-turisticos.html", extra: "flona floresta nacional pacotuba mata atlantica" },
        { title: "Palácio Bernardino Monteiro", desc: "Pontos turísticos", link: "pontos-turisticos.html", extra: "palacio historico" },
        { title: "Museu Ferroviário Domingos Lage", desc: "Pontos turísticos", link: "pontos-turisticos.html", extra: "museu trem estacao" },
        { title: "Mercado Municipal de Cachoeiro", desc: "Pontos turísticos", link: "pontos-turisticos.html", extra: "mercado compras feira" },
        { title: "Cachoeira de Bom Jardim", desc: "Pontos turísticos", link: "pontos-turisticos.html", extra: "cachoeira banho" },
        { title: "Mirante de Alto Formoso", desc: "Pontos turísticos", link: "pontos-turisticos.html", extra: "mirante vista" },
        { title: "Pedra da Ema – Burarama", desc: "Pontos turísticos", link: "pontos-turisticos.html", extra: "pedra ema burarama" },
        { title: "Pedra do Caramba", desc: "Pontos turísticos", link: "pontos-turisticos.html", extra: "pedra caramba" },
        { title: "Fábrica de Pios", desc: "Pontos turísticos", link: "pontos-turisticos.html", extra: "pios artesanato maurilio coelho" },
        { title: "442 Sport Bar", desc: "Gastronomia", link: "gastronomia.html", extra: "restaurante comida bar onde comer" },
        { title: "Armazém São Pedro", desc: "Gastronomia", link: "gastronomia.html", extra: "restaurante comida bar onde comer" },
        { title: "Bar Bom Gosto", desc: "Gastronomia", link: "gastronomia.html", extra: "restaurante comida bar onde comer" },
        { title: "Bar do Elias", desc: "Gastronomia", link: "gastronomia.html", extra: "restaurante comida bar onde comer" },
        { title: "Bar e Restaurante Pirote", desc: "Gastronomia", link: "gastronomia.html", extra: "restaurante comida bar onde comer" },
        { title: "Boteco Caranguejo", desc: "Gastronomia", link: "gastronomia.html", extra: "restaurante comida bar onde comer" },
        { title: "Bravos Steakhouse", desc: "Gastronomia", link: "gastronomia.html", extra: "restaurante comida bar onde comer" },
        { title: "Brazão", desc: "Gastronomia", link: "gastronomia.html", extra: "restaurante comida bar onde comer" },
        { title: "Cervejiiinha Bar", desc: "Gastronomia", link: "gastronomia.html", extra: "restaurante comida bar onde comer" },
        { title: "Deck House", desc: "Gastronomia", link: "gastronomia.html", extra: "restaurante comida bar onde comer" },
        { title: "Eco Bar", desc: "Gastronomia", link: "gastronomia.html", extra: "restaurante comida bar onde comer" },
        { title: "Espetto Capixaba", desc: "Gastronomia", link: "gastronomia.html", extra: "restaurante comida bar onde comer" },
        { title: "Garage Food & Beer", desc: "Gastronomia", link: "gastronomia.html", extra: "restaurante comida bar onde comer" },
        { title: "Go Back Churrascaria", desc: "Gastronomia", link: "gastronomia.html", extra: "restaurante comida bar onde comer" },
        { title: "Hora Extra", desc: "Gastronomia", link: "gastronomia.html", extra: "restaurante comida bar onde comer" },
        { title: "Katatas Gourmet", desc: "Gastronomia", link: "gastronomia.html", extra: "restaurante comida bar onde comer" },
        { title: "Kiko's", desc: "Gastronomia", link: "gastronomia.html", extra: "restaurante comida bar onde comer" },
        { title: "Nova Estrela", desc: "Gastronomia", link: "gastronomia.html", extra: "restaurante comida bar onde comer" },
        { title: "Origem Cozinha Contemporânea Brasileira", desc: "Gastronomia", link: "gastronomia.html", extra: "restaurante comida bar onde comer" },
        { title: "Restaurante Bom Apetite", desc: "Gastronomia", link: "gastronomia.html", extra: "restaurante comida bar onde comer" },
        { title: "Restaurante Panela de Barro", desc: "Gastronomia", link: "gastronomia.html", extra: "restaurante comida bar onde comer" },
        { title: "Zardos Restaurante Pizzaria", desc: "Gastronomia", link: "gastronomia.html", extra: "restaurante comida bar onde comer" },
        { title: "Hotel Rio Grande", desc: "Hospedagem", link: "hospedagem.html", extra: "hotel pousada dormir hospedar" },
        { title: "Easy Hotel Cachoeiro by Atlantica", desc: "Hospedagem", link: "hospedagem.html", extra: "hotel pousada dormir hospedar" },
        { title: "Hotel Caiçara", desc: "Hospedagem", link: "hospedagem.html", extra: "hotel pousada dormir hospedar" },
        { title: "Hotel Rinkão", desc: "Hospedagem", link: "hospedagem.html", extra: "hotel pousada dormir hospedar" },
        { title: "Hotel Diamantte", desc: "Hospedagem", link: "hospedagem.html", extra: "hotel pousada dormir hospedar" },
        { title: "Stone Plaza Hotel", desc: "Hospedagem", link: "hospedagem.html", extra: "hotel pousada dormir hospedar" },
        { title: "Cirene's Hotel", desc: "Hospedagem", link: "hospedagem.html", extra: "hotel pousada dormir hospedar" },
        { title: "Chalé Arcangelluz", desc: "Hospedagem", link: "hospedagem.html", extra: "hotel pousada dormir hospedar" },
        { title: "Pousada Regina", desc: "Hospedagem", link: "hospedagem.html", extra: "hotel pousada dormir hospedar" },
        { title: "Pousada Arco-Íris", desc: "Hospedagem", link: "hospedagem.html", extra: "hotel pousada dormir hospedar" },
        { title: "Hospedaria Albert", desc: "Hospedagem", link: "hospedagem.html", extra: "hotel pousada dormir hospedar" },
        { title: "Anderson Freire", desc: "Personalidades · Voz da Música Gospel", link: "personalidades.html", extra: "famoso artista cachoeirense" },
        { title: "Carlos Imperial", desc: "Personalidades · O Rei da Noite", link: "personalidades.html", extra: "famoso artista cachoeirense" },
        { title: "Charles Fricks", desc: "Personalidades · Talento no Palco e na TV", link: "personalidades.html", extra: "famoso artista cachoeirense" },
        { title: "Jece Valadão", desc: "Personalidades · O Ator", link: "personalidades.html", extra: "famoso artista cachoeirense" },
        { title: "Luz del Fuego", desc: "Personalidades · Ícone da Liberdade", link: "personalidades.html", extra: "famoso artista cachoeirense" },
        { title: "Maurílio Coelho", desc: "Personalidades · Mestre da Fábrica de Pios", link: "personalidades.html", extra: "famoso artista cachoeirense" },
        { title: "Newton Braga", desc: "Personalidades · O Poeta", link: "personalidades.html", extra: "famoso artista cachoeirense" },
        { title: "Raul Sampaio", desc: "Personalidades · Voz da Música Capixaba", link: "personalidades.html", extra: "famoso artista cachoeirense" },
        { title: "Ricardo Ferraz", desc: "Personalidades · Humor e Traço", link: "personalidades.html", extra: "famoso artista cachoeirense" },
        { title: "Sérgio Sampaio", desc: "Personalidades · O Cantor e Compositor", link: "personalidades.html", extra: "famoso artista cachoeirense" },
        { title: "Roteiro Emoções", desc: "Roteiros", link: "roteiros.html", extra: "roteiro passeio parada" },
        { title: "Estátua de Roberto Carlos", desc: "Roteiros", link: "roteiros.html", extra: "roteiro passeio parada" },
        { title: "Museu Ferroviário", desc: "Roteiros", link: "roteiros.html", extra: "roteiro passeio parada" },
        { title: "Conservatório de Música", desc: "Roteiros", link: "roteiros.html", extra: "roteiro passeio parada" },
        { title: "Colégio Cristo Rei", desc: "Roteiros", link: "roteiros.html", extra: "roteiro passeio parada" },
        { title: "Fábrica de Pios Maurílio Coelho", desc: "Roteiros", link: "roteiros.html", extra: "roteiro passeio parada" },
        { title: "Igreja Nosso Senhor dos Passos", desc: "Roteiros", link: "roteiros.html", extra: "roteiro passeio parada" },
        { title: "Roteiro da Memória e Cultura de Cachoeiro", desc: "Roteiros", link: "roteiros.html", extra: "roteiro passeio parada" },
        { title: "Museu da Antiga Estação Ferroviária", desc: "Roteiros", link: "roteiros.html", extra: "roteiro passeio parada" },
        { title: "Casa de Cultura Roberto Carlos", desc: "Roteiros", link: "roteiros.html", extra: "roteiro passeio parada" },
        { title: "Casa dos Braga", desc: "Roteiros", link: "roteiros.html", extra: "roteiro passeio parada" },
        { title: "Palácio Bernardino Monteiro", desc: "Roteiros", link: "roteiros.html", extra: "roteiro passeio parada" },
        { title: "Telefones de Emergência", desc: "Informações e Serviços · Emergência", link: "informacoes.html", extra: "samu 192 bombeiros 193 policia militar 190 defesa civil 199 urgencia socorro" },
        { title: "Santa Casa de Misericórdia", desc: "Informações e Serviços · Hospitais e Saúde", link: "informacoes.html", extra: "hospital urgencia saude" },
        { title: "Hospital Evangélico", desc: "Informações e Serviços · Hospitais e Saúde", link: "informacoes.html", extra: "hospital urgencia saude ferroviarios" },
        { title: "UPA Marbrasa", desc: "Informações e Serviços · Hospitais e Saúde", link: "informacoes.html", extra: "upa pronto atendimento hospital saude urgencia" },
        { title: "Hospital Infantil Francisco de Assis HIFA", desc: "Informações e Serviços · Hospitais e Saúde", link: "informacoes.html", extra: "hifa hospital infantil crianca pediatria saude" },
        { title: "HIFA Aquidaban", desc: "Informações e Serviços · Hospitais e Saúde", link: "informacoes.html", extra: "hifa hospital elefante branco aquidaban saude" },
        { title: "Unidades Básicas de Saúde", desc: "Informações e Serviços · Hospitais e Saúde", link: "informacoes.html", extra: "ubs posto de saude postinho medico" },
        { title: "Delegacia da Mulher", desc: "Informações e Serviços · Segurança Pública", link: "informacoes.html", extra: "policia denuncia seguranca" },
        { title: "Corpo de Bombeiros", desc: "Informações e Serviços · Segurança Pública", link: "informacoes.html", extra: "bombeiro 193 emergencia seguranca" },
        { title: "Defesa Civil", desc: "Informações e Serviços · Segurança Pública", link: "informacoes.html", extra: "199 emergencia seguranca" },
        { title: "Prefeitura de Cachoeiro", desc: "Informações e Serviços · Utilidades e Apoio", link: "informacoes.html", extra: "prefeitura governo municipal" },
        { title: "Procon Municipal", desc: "Informações e Serviços · Utilidades e Apoio", link: "informacoes.html", extra: "procon consumidor reclamacao" },
        { title: "Fórum da Comarca", desc: "Informações e Serviços · Utilidades e Apoio", link: "informacoes.html", extra: "forum justica tribunal" },
        { title: "Acesso à Região", desc: "Informações e Serviços · Como chegar", link: "informacoes.html", extra: "como chegar estrada rodovia br-101 es-060" },
        { title: "Dicas Úteis", desc: "Informações e Serviços", link: "informacoes.html", extra: "dicas planejar viagem" },
        { title: "Distâncias", desc: "Informações e Serviços", link: "informacoes.html", extra: "distancia km quilometros" },
        { title: "Distância até Vitória", desc: "Informações e Serviços · Distâncias", link: "informacoes.html", extra: "distancia km quilometros vitória" },
        { title: "Distância até Rio de Janeiro", desc: "Informações e Serviços · Distâncias", link: "informacoes.html", extra: "distancia km quilometros rio de janeiro" },
        { title: "Distância até Belo Horizonte", desc: "Informações e Serviços · Distâncias", link: "informacoes.html", extra: "distancia km quilometros belo horizonte" },
        { title: "Distância até São Paulo", desc: "Informações e Serviços · Distâncias", link: "informacoes.html", extra: "distancia km quilometros são paulo" },
        { title: "Localização no Mapa", desc: "Informações e Serviços", link: "informacoes.html", extra: "mapa localizacao" },
        { title: "Eco Park Itabira", desc: "Entretenimento", link: "entretenimento.html", extra: "parque lazer natureza" },
        { title: "Cinema e Shopping Sul", desc: "Entretenimento", link: "entretenimento.html", extra: "cinema filme shopping" },
        { title: "Perim Center", desc: "Entretenimento", link: "entretenimento.html", extra: "shopping lazer cinema" },
        { title: "Teatro Rubem Braga", desc: "Entretenimento", link: "entretenimento.html", extra: "teatro show espetaculo" },
        { title: "Festa de Cachoeiro", desc: "Eventos", link: "eventos.html", extra: "festa evento agenda" },
        { title: "Festival do Rei – Gastronomia & Cultura", desc: "Eventos", link: "eventos.html", extra: "festa evento agenda" },
        { title: "Festa de São Pedro", desc: "Eventos", link: "eventos.html", extra: "festa evento agenda" },
        { title: "Cachoeiro Stone Fair", desc: "Eventos", link: "eventos.html", extra: "festa evento agenda" },
        { title: "Feira da Bondade", desc: "Eventos", link: "eventos.html", extra: "festa evento agenda" },
        { title: "Cleide Prado", desc: "Guias de Turismo", link: "guias-turisticos.html", extra: "guia turistico whatsapp contato" },
        { title: "Celi Serafim Argeu", desc: "Guias de Turismo", link: "guias-turisticos.html", extra: "guia turistico whatsapp contato" },
        { title: "Anna Paula da Cunha", desc: "Guias de Turismo", link: "guias-turisticos.html", extra: "guia turistico whatsapp contato" },
        { title: "Emerson Costa", desc: "Guias de Turismo", link: "guias-turisticos.html", extra: "guia turistico whatsapp contato" },
        { title: "Lucimar Barros Costa", desc: "Guias de Turismo", link: "guias-turisticos.html", extra: "guia turistico whatsapp contato" },
        { title: "Edison Fassarella", desc: "Guias de Turismo", link: "guias-turisticos.html", extra: "guia turistico whatsapp contato" },
        { title: "Garcia Marques", desc: "Guias de Turismo", link: "guias-turisticos.html", extra: "guia turistico whatsapp contato" },
        { title: "Luciana Lourenço", desc: "Guias de Turismo", link: "guias-turisticos.html", extra: "guia turistico whatsapp contato" },
        { title: "Aline Reis", desc: "Guias de Turismo", link: "guias-turisticos.html", extra: "guia turistico whatsapp contato" },
        { title: "Cristiano Neves da Cunha", desc: "Guias de Turismo", link: "guias-turisticos.html", extra: "guia turistico whatsapp contato" },
        { title: "Sandra Dezan de Sant’Anna", desc: "Guias de Turismo", link: "guias-turisticos.html", extra: "guia turistico whatsapp contato" },
        { title: "João Luiz Madureira", desc: "Guias de Turismo", link: "guias-turisticos.html", extra: "guia turistico whatsapp contato" },
        { title: "Albertina Morais", desc: "Guias de Turismo", link: "guias-turisticos.html", extra: "guia turistico whatsapp contato" },
        { title: "Patrícia D'Agostini", desc: "Guias de Turismo", link: "guias-turisticos.html", extra: "guia turistico whatsapp contato" },
        { title: "Thais Theodoro Guaitolini", desc: "Guias de Turismo", link: "guias-turisticos.html", extra: "guia turistico whatsapp contato" }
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
