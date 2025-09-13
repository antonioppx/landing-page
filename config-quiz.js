// ========================================
// CONFIGURAÇÕES DA LANDING PAGE COM QUIZ
// ========================================
// Este arquivo contém todas as configurações que podem ser editadas pelo cliente
// Sem necessidade de mexer no código principal

const QUIZ_CONFIG = {
    // ========================================
    // INFORMAÇÕES DA EMPRESA
    // ========================================
    company: {
        name: "QuizPro",
        logo: "QuizPro",
        phone: "(11) 99999-9999",
        email: "contato@quizpro.com",
        website: "https://quizpro.com"
    },

    // ========================================
    // CONFIGURAÇÕES DO QUIZ
    // ========================================
    quiz: {
        title: "Descubra Seu Perfil Ideal",
        subtitle: "Responda 3 perguntas simples e descubra qual é o seu perfil ideal. Receba insights personalizados e dicas exclusivas para maximizar seu potencial!",
        questions: [
            {
                id: 1,
                question: "Qual área você mais se identifica?",
                options: [
                    { text: "Saúde e Bem-estar", value: "health" },
                    { text: "Marketing e Negócios", value: "business" },
                    { text: "Lifestyle e Desenvolvimento Pessoal", value: "lifestyle" },
                    { text: "Tecnologia e Inovação", value: "tech" }
                ]
            },
            {
                id: 2,
                question: "Como você prefere aprender?",
                options: [
                    { text: "Lendo livros e artigos", value: "reading" },
                    { text: "Assistindo vídeos e cursos", value: "video" },
                    { text: "Praticando e experimentando", value: "practice" },
                    { text: "Interagindo com outras pessoas", value: "social" }
                ]
            },
            {
                id: 3,
                question: "Qual é seu principal objetivo atual?",
                options: [
                    { text: "Melhorar minha saúde física", value: "physical" },
                    { text: "Crescer profissionalmente", value: "career" },
                    { text: "Desenvolver habilidades pessoais", value: "personal" },
                    { text: "Aprender novas tecnologias", value: "learning" }
                ]
            }
        ],
        results: {
            "health_reading_physical": {
                title: "Perfil Wellness Scholar",
                description: "Você é uma pessoa que valoriza muito o conhecimento sobre saúde e bem-estar. Prefere aprender através da leitura e tem foco em melhorar sua saúde física.",
                icon: "fas fa-heart",
                features: [
                    "Aprende melhor através da leitura",
                    "Foco em saúde e bem-estar",
                    "Valoriza conhecimento científico",
                    "Disciplinado com rotinas de exercícios"
                ]
            },
            "business_video_career": {
                title: "Perfil Business Visionary",
                description: "Você é um profissional focado em crescimento de carreira. Prefere conteúdo visual e está sempre buscando oportunidades de desenvolvimento profissional.",
                icon: "fas fa-chart-line",
                features: [
                    "Aprende melhor com vídeos",
                    "Foco em crescimento profissional",
                    "Visão estratégica de negócios",
                    "Sempre buscando novas oportunidades"
                ]
            },
            "lifestyle_practice_personal": {
                title: "Perfil Lifestyle Explorer",
                description: "Você é uma pessoa que valoriza o desenvolvimento pessoal e prefere aprender fazendo. Está sempre experimentando novas formas de melhorar sua vida.",
                icon: "fas fa-compass",
                features: [
                    "Aprende melhor praticando",
                    "Foco em desenvolvimento pessoal",
                    "Gosta de experimentar coisas novas",
                    "Valoriza experiências práticas"
                ]
            },
            "tech_social_learning": {
                title: "Perfil Tech Innovator",
                description: "Você é uma pessoa apaixonada por tecnologia e inovação. Prefere aprender através da interação social e está sempre buscando novos conhecimentos.",
                icon: "fas fa-rocket",
                features: [
                    "Aprende melhor interagindo",
                    "Foco em tecnologia e inovação",
                    "Gosta de compartilhar conhecimento",
                    "Sempre atualizado com novidades"
                ]
            }
        }
    },

    // ========================================
    // ESTATÍSTICAS DO HERO
    // ========================================
    stats: [
        { number: "3", label: "Perguntas" },
        { number: "2min", label: "Tempo" },
        { number: "98%", label: "Precisão" }
    ],

    // ========================================
    // CONFIGURAÇÕES DE FORMULÁRIO
    // ========================================
    form: {
        title: "Receba Seu Resultado Completo",
        subtitle: "Digite seus dados abaixo e receba um relatório detalhado com dicas personalizadas",
        fields: [
            { name: "name", label: "Nome Completo", type: "text", required: true },
            { name: "email", label: "E-mail", type: "email", required: true }
        ]
    },

    // ========================================
    // CONFIGURAÇÕES DE ANALYTICS
    // ========================================
    analytics: {
        googleAnalytics: "GA_MEASUREMENT_ID", // Substitua pelo seu ID do GA
        facebookPixel: "FB_PIXEL_ID", // Substitua pelo seu ID do Facebook Pixel
        crmWebhook: "https://seu-crm.com/webhook/quiz-lead" // URL do webhook do seu CRM
    },

    // ========================================
    // CONFIGURAÇÕES DE DESIGN
    // ========================================
    design: {
        primaryColor: "#2563eb",
        secondaryColor: "#22c55e",
        enableDarkMode: true,
        enableSocialShare: true,
        enableAnimations: true
    },

    // ========================================
    // CONFIGURAÇÕES DE SEO
    // ========================================
    seo: {
        title: "Quiz Personalizado - Descubra Seu Perfil Ideal | QuizPro",
        description: "Descubra seu perfil ideal com nosso quiz personalizado. Receba resultados exclusivos e dicas personalizadas em apenas 2 minutos!",
        keywords: "quiz, perfil, personalidade, desenvolvimento pessoal, autoconhecimento, teste, resultado personalizado",
        canonicalUrl: "https://quizpro.com",
        ogImage: "https://quizpro.com/og-image.jpg"
    }
};

// ========================================
// FUNÇÕES DE APLICAÇÃO DAS CONFIGURAÇÕES
// ========================================
function applyQuizConfig() {
    // Aplicar configurações da empresa
    document.title = QUIZ_CONFIG.seo.title;
    document.querySelector('.logo').innerHTML = `<i class="fas fa-star"></i> ${QUIZ_CONFIG.company.name}`;
    
    // Aplicar configurações do quiz
    document.querySelector('.hero-title').textContent = QUIZ_CONFIG.quiz.title;
    document.querySelector('.hero-subtitle').textContent = QUIZ_CONFIG.quiz.subtitle;
    
    // Aplicar estatísticas
    const statsContainer = document.querySelector('.hero-stats');
    statsContainer.innerHTML = '';
    QUIZ_CONFIG.stats.forEach(stat => {
        const statElement = document.createElement('div');
        statElement.className = 'stat';
        statElement.innerHTML = `
            <span class="stat-number">${stat.number}</span>
            <span class="stat-label">${stat.label}</span>
        `;
        statsContainer.appendChild(statElement);
    });
    
    // Aplicar configurações do formulário
    document.querySelector('.form-title').textContent = QUIZ_CONFIG.form.title;
    document.querySelector('.form-subtitle').textContent = QUIZ_CONFIG.form.subtitle;
    
    // Aplicar configurações de analytics
    if (typeof gtag !== 'undefined') {
        gtag('config', QUIZ_CONFIG.analytics.googleAnalytics);
    }
    
    if (typeof fbq !== 'undefined') {
        fbq('init', QUIZ_CONFIG.analytics.facebookPixel);
    }
}

// Aplicar configurações quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', applyQuizConfig);

// Exportar configuração para uso global
window.QUIZ_CONFIG = QUIZ_CONFIG;
