// ========================================
// CONFIGURAÇÕES DA LANDING PAGE
// ========================================
// Este arquivo contém todas as configurações que podem ser editadas pelo cliente
// Sem necessidade de mexer no código principal

const SITE_CONFIG = {
    // ========================================
    // INFORMAÇÕES DA EMPRESA
    // ========================================
    company: {
        name: "Digital Experience Solutions",
        logo: "DX Solutions", // Texto ou URL da imagem
        phone: "(11) 99999-9999",
        email: "contato@dxsolutions.com",
        address: "São Paulo, SP",
        website: "https://dxsolutions.com"
    },

    // ========================================
    // REDES SOCIAIS
    // ========================================
    social: {
        facebook: "https://facebook.com/dxsolutions",
        instagram: "https://instagram.com/dxsolutions",
        linkedin: "https://linkedin.com/company/dxsolutions",
        twitter: "https://twitter.com/dxsolutions",
        youtube: "https://youtube.com/dxsolutions"
    },

    // ========================================
    // CONTEÚDO DA PÁGINA
    // ========================================
    content: {
        // Hero Section
        hero: {
            title: "Transforme Sua Experiência Digital",
            subtitle: "Descubra a plataforma completa que revoluciona a forma como você conecta, personaliza e converte. Em apenas 2 minutos, nosso quiz inteligente identifica a solução perfeita para sua jornada de transformação digital.",
            ctaText: "Descobrir Minha Solução",
            ctaIcon: "fas fa-rocket"
        },

        // Estatísticas
        stats: [
            {
                number: "98%",
                label: "Taxa de Conversão"
            },
            {
                number: "2min",
                label: "Tempo do Quiz"
            },
            {
                number: "50k+",
                label: "Experiências Criadas"
            }
        ],

        // Seção Sobre
        about: {
            title: "Por que escolher nossa plataforma de experiência digital?",
            description: "Nossa plataforma unifica dados, conteúdo e automação para criar experiências personalizadas em tempo real. Baseada em IA avançada e anos de experiência em transformação digital, oferecemos a solução completa que grandes empresas confiam.",
            features: [
                {
                    icon: "fas fa-brain",
                    title: "IA Preditiva",
                    description: "Machine learning que antecipa necessidades e comportamentos dos usuários"
                },
                {
                    icon: "fas fa-bolt",
                    title: "Experiência em Tempo Real",
                    description: "Personalização instantânea baseada em comportamento e contexto"
                },
                {
                    icon: "fas fa-shield-alt",
                    title: "Enterprise-Grade",
                    description: "Segurança, escalabilidade e conformidade para grandes organizações"
                }
            ]
        },

        // CTA Section
        cta: {
            title: "Pronto para revolucionar sua experiência digital?",
            subtitle: "Junte-se a milhares de empresas que já transformaram seus resultados com nossa plataforma. Agora é sua vez!",
            buttonText: "Começar Transformação - É Grátis!",
            buttonIcon: "fas fa-rocket"
        }
    },

    // ========================================
    // DEPOIMENTOS
    // ========================================
    testimonials: [
        {
            name: "Ana Silva",
            position: "CTO",
            company: "TechCorp Brasil",
            text: "A plataforma revolucionou nossa experiência digital. Aumentamos 300% nas conversões e 150% na retenção de clientes. Simplesmente transformador!",
            rating: 5,
            avatar: "fas fa-user"
        },
        {
            name: "Carlos Mendes",
            position: "Diretor de Marketing Digital",
            company: "E-commerce Pro",
            text: "A personalização em tempo real mudou completamente nossa estratégia. ROI de 450% no primeiro trimestre. Recomendo para qualquer empresa séria.",
            rating: 5,
            avatar: "fas fa-user"
        },
        {
            name: "Mariana Costa",
            position: "VP de Produto",
            company: "Fintech Solutions",
            text: "Enterprise-grade com simplicidade de uso. Nossa equipe implementou em semanas o que antes levaria meses. Experiência excepcional!",
            rating: 5,
            avatar: "fas fa-user"
        }
    ],

    // ========================================
    // CONFIGURAÇÃO DO QUIZ
    // ========================================
    quiz: {
        title: "Quiz de Transformação Digital",
        questions: [
            {
                id: 1,
                question: "Qual é o principal desafio da sua empresa?",
                options: [
                    { text: "Baixa conversão de leads", value: "conversion" },
                    { text: "Experiência fragmentada", value: "experience" },
                    { text: "Dados desorganizados", value: "data" },
                    { text: "Falta de personalização", value: "personalization" }
                ]
            },
            {
                id: 2,
                question: "Qual é o tamanho da sua organização?",
                options: [
                    { text: "Startup (1-50 funcionários)", value: "startup" },
                    { text: "Empresa em crescimento (51-200)", value: "growth" },
                    { text: "Empresa estabelecida (201-1000)", value: "established" },
                    { text: "Enterprise (1000+ funcionários)", value: "enterprise" }
                ]
            },
            {
                id: 3,
                question: "Qual é o seu setor principal?",
                options: [
                    { text: "E-commerce & Varejo", value: "ecommerce" },
                    { text: "Serviços Financeiros", value: "finance" },
                    { text: "Saúde & Life Sciences", value: "healthcare" },
                    { text: "Manufatura & Industrial", value: "manufacturing" },
                    { text: "Educação & Treinamento", value: "education" },
                    { text: "Serviços Profissionais", value: "services" }
                ]
            },
            {
                id: 4,
                question: "Qual é o seu orçamento para transformação digital?",
                options: [
                    { text: "Até R$ 50.000/ano", value: "budget_small" },
                    { text: "R$ 50.000 - R$ 200.000/ano", value: "budget_medium" },
                    { text: "R$ 200.000 - R$ 1.000.000/ano", value: "budget_large" },
                    { text: "Acima de R$ 1.000.000/ano", value: "budget_enterprise" }
                ]
            },
            {
                id: 5,
                question: "Qual é a sua urgência para implementar?",
                options: [
                    { text: "Crítico - Preciso agora", value: "critical" },
                    { text: "Alto - Próximos 3 meses", value: "high" },
                    { text: "Médio - Próximos 6 meses", value: "medium" },
                    { text: "Planejamento - Próximo ano", value: "planning" }
                ]
            }
        ],

        // Resultados do Quiz
        results: {
            "conversion_startup_ecommerce_budget_small_critical": {
                title: "DX Starter - Conversão Inteligente",
                description: "Solução perfeita para startups de e-commerce que precisam aumentar conversões rapidamente com orçamento otimizado. Foco em automação e personalização básica.",
                icon: "fas fa-chart-line",
                features: [
                    "Automação de marketing",
                    "Personalização básica",
                    "Analytics avançado",
                    "Integração com e-commerce",
                    "Suporte especializado"
                ],
                price: "R$ 2.997/mês",
                cta: "Começar Teste Grátis",
                ctaLink: "#",
                ctaIcon: "fas fa-rocket"
            },
            "experience_growth_finance_budget_medium_high": {
                title: "DX Professional - Experiência Unificada",
                description: "Ideal para empresas financeiras em crescimento que buscam unificar experiências e aumentar engajamento. Plataforma completa com foco em compliance e segurança.",
                icon: "fas fa-universal-access",
                features: [
                    "Experiência unificada",
                    "Compliance financeiro",
                    "Segurança avançada",
                    "Integração multicanal",
                    "Suporte prioritário"
                ],
                price: "R$ 8.997/mês",
                cta: "Solicitar Demonstração",
                ctaLink: "#",
                ctaIcon: "fas fa-play"
            },
            "data_established_healthcare_budget_large_medium": {
                title: "DX Enterprise - Governança de Dados",
                description: "Solução enterprise para organizações de saúde estabelecidas que precisam de governança de dados robusta e conformidade regulatória. Foco em LGPD e HIPAA.",
                icon: "fas fa-database",
                features: [
                    "Governança de dados",
                    "Conformidade LGPD/HIPAA",
                    "IA preditiva avançada",
                    "Integração com sistemas legados",
                    "Consultoria especializada"
                ],
                price: "R$ 25.997/mês",
                cta: "Agendar Consultoria",
                ctaLink: "#",
                ctaIcon: "fas fa-calendar"
            },
            "personalization_enterprise_manufacturing_budget_enterprise_planning": {
                title: "DX Transform - Transformação Completa",
                description: "Plataforma completa para grandes manufaturas que planejam transformação digital abrangente. Inclui IoT, IA avançada e consultoria estratégica.",
                icon: "fas fa-cogs",
                features: [
                    "Transformação digital completa",
                    "IoT e automação",
                    "IA e machine learning",
                    "Estratégia de longo prazo",
                    "Suporte 24/7 dedicado"
                ],
                price: "Sob consulta",
                cta: "Falar com Especialista",
                ctaLink: "#",
                ctaIcon: "fas fa-phone"
            }
        },

        // Resultado padrão (quando não há combinação específica)
        defaultResult: {
            title: "DX Custom - Solução Personalizada",
            description: "Com base nas suas necessidades específicas, recomendamos uma solução customizada que atenda perfeitamente aos seus objetivos de transformação digital.",
            icon: "fas fa-star",
            features: [
                "Análise personalizada",
                "Implementação customizada",
                "Treinamento da equipe",
                "Suporte dedicado",
                "Roadmap de evolução"
            ],
            price: "Sob consulta",
            cta: "Falar com Especialista",
            ctaLink: "#",
            ctaIcon: "fas fa-phone"
        }
    },

    // ========================================
    // SEO E META TAGS
    // ========================================
    seo: {
        title: "Transforme Sua Experiência Digital - DX Solutions",
        description: "Descubra a plataforma completa de experiência digital que revoluciona conversões. Quiz personalizado para encontrar sua solução ideal em 2 minutos!",
        keywords: "experiência digital, transformação digital, personalização, conversão, marketing digital, plataforma, IA, machine learning",
        author: "DX Solutions",
        ogTitle: "Transforme Sua Experiência Digital - DX Solutions",
        ogDescription: "Descubra a plataforma completa de experiência digital que revoluciona conversões.",
        ogImage: "https://dxsolutions.com/og-image.jpg",
        ogUrl: "https://dxsolutions.com",
        twitterCard: "summary_large_image"
    },

    // ========================================
    // ANALYTICS E TRACKING
    // ========================================
    analytics: {
        googleAnalytics: "GA_MEASUREMENT_ID", // Substitua pelo seu ID
        facebookPixel: "YOUR_PIXEL_ID", // Substitua pelo seu Pixel ID
        googleTagManager: "GTM-XXXXXXX", // Substitua pelo seu GTM ID
        hotjar: "HOTJAR_ID" // Substitua pelo seu Hotjar ID
    },

    // ========================================
    // INTEGRAÇÕES
    // ========================================
    integrations: {
        // Webhook para CRM (Zapier, Make, etc.)
        webhookUrl: "https://hooks.zapier.com/hooks/catch/YOUR_WEBHOOK_URL",
        
        // Email marketing
        mailchimp: {
            apiKey: "YOUR_MAILCHIMP_API_KEY",
            listId: "YOUR_LIST_ID"
        },
        
        // WhatsApp Business
        whatsapp: {
            phone: "5511999999999",
            message: "Olá! Gostaria de saber mais sobre a solução de experiência digital recomendada pelo quiz."
        }
    },

    // ========================================
    // CONFIGURAÇÕES DE DESIGN
    // ========================================
    design: {
        // Cores principais (inspiradas na Sitecore)
        colors: {
            primary: "#0066cc",        // Azul Sitecore
            primaryDark: "#004499",    // Azul escuro
            secondary: "#ff6600",      // Laranja Sitecore
            accent: "#00cc66",         // Verde sucesso
            textDark: "#1a1a1a",       // Texto escuro
            textLight: "#666666",      // Texto claro
            textWhite: "#ffffff",      // Texto branco
            bgLight: "#f8f9fa",        // Fundo claro
            bgWhite: "#ffffff",        // Fundo branco
            borderColor: "#e9ecef"     // Borda
        },

        // Fontes
        fonts: {
            primary: "Inter",
            secondary: "Arial, sans-serif"
        },

        // Animações
        animations: {
            enabled: true,
            duration: "0.3s",
            easing: "ease"
        }
    },

    // ========================================
    // CONFIGURAÇÕES DE PERFORMANCE
    // ========================================
    performance: {
        lazyLoading: true,
        imageOptimization: true,
        minifyCSS: true,
        minifyJS: true,
        cacheControl: true
    },

    // ========================================
    // CONFIGURAÇÕES DE SEGURANÇA
    // ========================================
    security: {
        https: true,
        csp: true,
        xssProtection: true,
        rateLimiting: true
    }
};

// ========================================
// FUNÇÕES DE APLICAÇÃO DAS CONFIGURAÇÕES
// ========================================

// Aplicar configurações quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', function() {
    applySiteConfig();
});

// Função principal para aplicar todas as configurações
function applySiteConfig() {
    updateCompanyInfo();
    updateContent();
    updateTestimonials();
    updateQuizConfig();
    updateSEO();
    applyDesignConfig();
    initializeAnalytics();
}

// Atualizar informações da empresa
function updateCompanyInfo() {
    // Logo
    const logoElements = document.querySelectorAll('.logo h2');
    logoElements.forEach(el => {
        el.textContent = SITE_CONFIG.company.logo;
    });

    // Informações de contato
    const phoneElements = document.querySelectorAll('.footer-section ul li:first-child');
    phoneElements.forEach(el => {
        el.innerHTML = `<i class="fas fa-phone"></i> ${SITE_CONFIG.company.phone}`;
    });

    const emailElements = document.querySelectorAll('.footer-section ul li:nth-child(2)');
    emailElements.forEach(el => {
        el.innerHTML = `<i class="fas fa-envelope"></i> ${SITE_CONFIG.company.email}`;
    });

    const addressElements = document.querySelectorAll('.footer-section ul li:last-child');
    addressElements.forEach(el => {
        el.innerHTML = `<i class="fas fa-map-marker-alt"></i> ${SITE_CONFIG.company.address}`;
    });

    // Redes sociais
    const socialLinks = document.querySelectorAll('.social-links a');
    if (socialLinks.length >= 4) {
        socialLinks[0].href = SITE_CONFIG.social.facebook;
        socialLinks[1].href = SITE_CONFIG.social.instagram;
        socialLinks[2].href = SITE_CONFIG.social.linkedin;
        socialLinks[3].href = SITE_CONFIG.social.twitter;
    }
}

// Atualizar conteúdo da página
function updateContent() {
    // Hero section
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) heroTitle.textContent = SITE_CONFIG.content.hero.title;

    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (heroSubtitle) heroSubtitle.textContent = SITE_CONFIG.content.hero.subtitle;

    const ctaButtons = document.querySelectorAll('.cta-button');
    ctaButtons.forEach(button => {
        const icon = button.querySelector('i');
        if (icon) icon.className = SITE_CONFIG.content.hero.ctaIcon;
        button.innerHTML = `<i class="${SITE_CONFIG.content.hero.ctaIcon}"></i> ${SITE_CONFIG.content.hero.ctaText}`;
    });

    // Estatísticas
    const stats = document.querySelectorAll('.stat');
    SITE_CONFIG.content.stats.forEach((stat, index) => {
        if (stats[index]) {
            const numberEl = stats[index].querySelector('.stat-number');
            const labelEl = stats[index].querySelector('.stat-label');
            if (numberEl) numberEl.textContent = stat.number;
            if (labelEl) labelEl.textContent = stat.label;
        }
    });

    // About section
    const aboutTitle = document.querySelector('.about-text h2');
    if (aboutTitle) aboutTitle.textContent = SITE_CONFIG.content.about.title;

    const aboutDesc = document.querySelector('.about-text p');
    if (aboutDesc) aboutDesc.textContent = SITE_CONFIG.content.about.description;

    // Features
    const features = document.querySelectorAll('.feature');
    SITE_CONFIG.content.about.features.forEach((feature, index) => {
        if (features[index]) {
            const iconEl = features[index].querySelector('i');
            const titleEl = features[index].querySelector('h3');
            const descEl = features[index].querySelector('p');
            
            if (iconEl) iconEl.className = feature.icon;
            if (titleEl) titleEl.textContent = feature.title;
            if (descEl) descEl.textContent = feature.description;
        }
    });

    // CTA section
    const ctaTitle = document.querySelector('.cta-content h2');
    if (ctaTitle) ctaTitle.textContent = SITE_CONFIG.content.cta.title;

    const ctaSubtitle = document.querySelector('.cta-content p');
    if (ctaSubtitle) ctaSubtitle.textContent = SITE_CONFIG.content.cta.subtitle;
}

// Atualizar depoimentos
function updateTestimonials() {
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    SITE_CONFIG.testimonials.forEach((testimonial, index) => {
        if (testimonialCards[index]) {
            const textEl = testimonialCards[index].querySelector('.testimonial-content p');
            const nameEl = testimonialCards[index].querySelector('.author-info h4');
            const positionEl = testimonialCards[index].querySelector('.author-info span');
            const avatarEl = testimonialCards[index].querySelector('.author-avatar i');

            if (textEl) textEl.textContent = testimonial.text;
            if (nameEl) nameEl.textContent = testimonial.name;
            if (positionEl) positionEl.textContent = testimonial.position;
            if (avatarEl) avatarEl.className = testimonial.avatar;
        }
    });
}

// Atualizar configuração do quiz
function updateQuizConfig() {
    // Atualizar o objeto quizConfig global
    if (typeof quizConfig !== 'undefined') {
        quizConfig.questions = SITE_CONFIG.quiz.questions;
        quizConfig.results = SITE_CONFIG.quiz.results;
    }
}

// Atualizar SEO
function updateSEO() {
    // Meta tags
    const metaTitle = document.querySelector('title');
    if (metaTitle) metaTitle.textContent = SITE_CONFIG.seo.title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.content = SITE_CONFIG.seo.description;

    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) metaKeywords.content = SITE_CONFIG.seo.keywords;

    const metaAuthor = document.querySelector('meta[name="author"]');
    if (metaAuthor) metaAuthor.content = SITE_CONFIG.seo.author;

    // Open Graph
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = SITE_CONFIG.seo.ogTitle;

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.content = SITE_CONFIG.seo.ogDescription;

    const ogImage = document.querySelector('meta[property="og:image"]');
    if (ogImage) ogImage.content = SITE_CONFIG.seo.ogImage;

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.content = SITE_CONFIG.seo.ogUrl;
}

// Aplicar configurações de design
function applyDesignConfig() {
    const root = document.documentElement;
    
    // Aplicar cores CSS custom properties
    Object.entries(SITE_CONFIG.design.colors).forEach(([key, value]) => {
        root.style.setProperty(`--${key.replace(/([A-Z])/g, '-$1').toLowerCase()}`, value);
    });

    // Aplicar fontes
    if (SITE_CONFIG.design.fonts.primary) {
        document.body.style.fontFamily = `${SITE_CONFIG.design.fonts.primary}, ${SITE_CONFIG.design.fonts.secondary}`;
    }
}

// Inicializar analytics
function initializeAnalytics() {
    // Google Analytics
    if (SITE_CONFIG.analytics.googleAnalytics && SITE_CONFIG.analytics.googleAnalytics !== 'GA_MEASUREMENT_ID') {
        const gaScript = document.createElement('script');
        gaScript.async = true;
        gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${SITE_CONFIG.analytics.googleAnalytics}`;
        document.head.appendChild(gaScript);

        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', SITE_CONFIG.analytics.googleAnalytics);
    }

    // Facebook Pixel
    if (SITE_CONFIG.analytics.facebookPixel && SITE_CONFIG.analytics.facebookPixel !== 'YOUR_PIXEL_ID') {
        !function(f,b,e,v,n,t,s)
        {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};
        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
        n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t,s)}(window, document,'script',
        'https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', SITE_CONFIG.analytics.facebookPixel);
        fbq('track', 'PageView');
    }
}

// Exportar configuração para uso global
window.SITE_CONFIG = SITE_CONFIG;
