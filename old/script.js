/**
 * Navigation Manager - Portfolio Bruno Poggian
 * 
 * Responsável por:
 * - Gerenciar navegação entre seções
 * - Atualizar estado ativo (tabs + file explorer)
 * - Scroll suave com acessibilidade
 * - Controle do menu mobile (drawer)
 */

const NavigationManager = (() => {
    'use strict';

    // ==================== CONFIGURAÇÕES ====================
    const CONFIG = {
        rootMargin: '-20% 0px -65% 0px',
        threshold: 0.1,
        scrollBehavior: 'smooth'
    };

    // ==================== ELEMENTOS DOM ====================
    const elements = {
        sections: document.querySelectorAll('.section'),
        tabs: document.querySelectorAll('.tab'),
        fileButtons: document.querySelectorAll('.file-item button'),
        titlebarFile: document.getElementById('titlebarFile'),
        statusFile: document.getElementById('statusFile'),
        sidebar: document.getElementById('sidebar'),
        overlay: document.getElementById('overlay'),
        menuToggle: document.getElementById('menuToggle')
    };

    // ==================== FUNÇÕES CORE ====================

    /**
     * Define a seção e os itens ativos
     * @param {string} sectionId - ID da seção ativa
     */
    const setActiveState = (sectionId) => {
        const activeFileButton = document.querySelector(
            `.file-item button[data-target="${sectionId}"]`
        );

        // Atualiza Tabs
        elements.tabs.forEach(tab => {
            tab.classList.toggle('active', tab.dataset.target === sectionId);
        });

        // Atualiza File Buttons
        elements.fileButtons.forEach(button => {
            button.classList.toggle('active', button.dataset.target === sectionId);
        });

        // Atualiza nome do arquivo no titlebar e status bar
        if (activeFileButton) {
            const fileName = activeFileButton.dataset.file || sectionId;
            if (elements.titlebarFile) elements.titlebarFile.textContent = fileName;
            if (elements.statusFile) elements.statusFile.textContent = fileName;
        }
    };

    /**
     * Realiza scroll suave até a seção
     * @param {string} sectionId - ID da seção alvo
     */
    const scrollToSection = (sectionId) => {
        const targetSection = document.getElementById(sectionId);

        if (!targetSection) {
            console.warn(`[Navigation] Seção não encontrada: #${sectionId}`);
            return;
        }

        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        targetSection.scrollIntoView({
            behavior: prefersReducedMotion ? 'auto' : CONFIG.scrollBehavior,
            block: 'start'
        });

        closeDrawer();
    };

    // ==================== MENU MOBILE ====================

    const openDrawer = () => {
        elements.sidebar?.classList.add('open');
        elements.overlay?.classList.add('show');
    };

    const closeDrawer = () => {
        elements.sidebar?.classList.remove('open');
        elements.overlay?.classList.remove('show');
    };

    // ==================== EVENT LISTENERS ====================

    const setupEventListeners = () => {
        // Tabs
        elements.tabs.forEach(tab => {
            tab.addEventListener('click', () => scrollToSection(tab.dataset.target));
        });

        // File Explorer Buttons
        elements.fileButtons.forEach(button => {
            button.addEventListener('click', () => scrollToSection(button.dataset.target));
        });

        // Menu Toggle (Mobile)
        if (elements.menuToggle) {
            elements.menuToggle.addEventListener('click', () => {
                elements.sidebar.classList.contains('open') 
                    ? closeDrawer() 
                    : openDrawer();
            });
        }

        // Fechar drawer ao clicar no overlay
        if (elements.overlay) {
            elements.overlay.addEventListener('click', closeDrawer);
        }

        // Fechar drawer com tecla ESC
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && elements.sidebar?.classList.contains('open')) {
                closeDrawer();
            }
        });
    };

    // ==================== INTERSECTION OBSERVER ====================

    const setupObserver = () => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setActiveState(entry.target.id);
                }
            });
        }, {
            rootMargin: CONFIG.rootMargin,
            threshold: CONFIG.threshold
        });

        elements.sections.forEach(section => observer.observe(section));
    };

    // ==================== INICIALIZAÇÃO ====================

    const init = () => {
        if (!elements.sections.length) {
            console.warn('[Navigation] Nenhuma seção encontrada.');
            return;
        }

        setupEventListeners();
        setupObserver();

        console.log('%cNavigation Manager inicializado com sucesso ✓', 
            'color: #2563eb; font-weight: 600; font-size: 13px;');
    };

    // Inicializar automaticamente
    init();

    // API pública (caso precise chamar de fora)
    return {
        scrollTo: scrollToSection,
        closeDrawer
    };

})();