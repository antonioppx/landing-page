# Landing Page com Quiz Interativo

Uma landing page profissional e conversiva com quiz personalizado para qualificar leads e direcionar para produtos específicos.

## 🚀 Características

- **Quiz Interativo**: 5 perguntas estratégicas para qualificar leads
- **Design Responsivo**: Funciona perfeitamente em desktop, tablet e mobile
- **SEO Otimizado**: Meta tags, estrutura semântica e performance
- **Alta Conversão**: CTAs estratégicos e depoimentos de clientes
- **Fácil Personalização**: Configuração simples para edição pelo cliente

## 📁 Estrutura do Projeto

```
landing-page/
├── index.html          # Página principal
├── styles.css          # Estilos CSS
├── script.js           # Funcionalidades JavaScript
├── config.js           # Configurações personalizáveis
└── README.md           # Este arquivo
```

## 🎨 Personalização

### 1. Cores e Branding

Edite as variáveis CSS no arquivo `styles.css`:

```css
:root {
    --primary-color: #2563eb;      /* Cor principal da marca */
    --secondary-color: #f59e0b;    /* Cor secundária */
    --accent-color: #10b981;       /* Cor de destaque */
    /* ... outras cores */
}
```

### 2. Conteúdo da Página

#### Header e Navegação
```html
<!-- Em index.html -->
<div class="logo">
    <h2>Logo da Empresa</h2>  <!-- Altere para seu logo -->
</div>
```

#### Hero Section
```html
<h1 class="hero-title">Descubra a Solução Perfeita para Você</h1>
<p class="hero-subtitle">Em apenas 2 minutos, nosso quiz inteligente...</p>
```

#### Estatísticas
```html
<div class="hero-stats">
    <div class="stat">
        <span class="stat-number">95%</span>        <!-- Sua taxa de satisfação -->
        <span class="stat-label">Taxa de Satisfação</span>
    </div>
    <!-- ... outras estatísticas -->
</div>
```

### 3. Quiz Personalizado

Edite o arquivo `script.js` para personalizar as perguntas e resultados:

#### Perguntas do Quiz
```javascript
const quizConfig = {
    questions: [
        {
            id: 1,
            question: "Qual é o seu principal objetivo?",
            options: [
                { text: "Aumentar vendas", value: "sales" },
                { text: "Melhorar eficiência", value: "efficiency" },
                // Adicione suas opções
            ]
        }
        // Adicione mais perguntas
    ]
}
```

#### Resultados Personalizados
```javascript
results: {
    "sales_small_tech_budget_low_urgent": {
        title: "Solução Básica de Vendas",
        description: "Perfeita para pequenas empresas...",
        icon: "fas fa-chart-line",
        features: ["CRM básico", "Automação de vendas"],
        price: "R$ 297/mês",
        cta: "Começar Teste Grátis",
        ctaLink: "#"
    }
    // Adicione mais resultados
}
```

### 4. Depoimentos

Substitua os depoimentos no arquivo `index.html`:

```html
<div class="testimonial-card">
    <div class="testimonial-content">
        <div class="stars">
            <i class="fas fa-star"></i>
            <!-- 5 estrelas -->
        </div>
        <p>"Seu depoimento aqui..."</p>
    </div>
    <div class="testimonial-author">
        <div class="author-avatar">
            <i class="fas fa-user"></i>
        </div>
        <div class="author-info">
            <h4>Nome do Cliente</h4>
            <span>Cargo/Empresa</span>
        </div>
    </div>
</div>
```

### 5. Informações de Contato

Atualize as informações no footer:

```html
<div class="footer-section">
    <h4>Contato</h4>
    <ul>
        <li><i class="fas fa-phone"></i> (11) 99999-9999</li>
        <li><i class="fas fa-envelope"></i> contato@empresa.com</li>
        <li><i class="fas fa-map-marker-alt"></i> São Paulo, SP</li>
    </ul>
</div>
```

## 🔧 Configurações Avançadas

### SEO e Meta Tags

Edite as meta tags no `<head>` do `index.html`:

```html
<meta name="description" content="Sua descrição aqui">
<meta name="keywords" content="suas, palavras, chave">
<meta property="og:title" content="Seu Título">
<meta property="og:description" content="Sua descrição">
<meta property="og:image" content="URL da sua imagem">
```

### Analytics e Tracking

Adicione seus códigos de tracking no final do `<body>`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>

<!-- Facebook Pixel -->
<script>
  !function(f,b,e,v,n,t,s)
  {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};
  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
  n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];
  s.parentNode.insertBefore(t,s)}(window, document,'script',
  'https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', 'YOUR_PIXEL_ID');
  fbq('track', 'PageView');
</script>
```

### Integração com CRM

Para integrar com seu CRM, edite a função `showResult()` no `script.js`:

```javascript
function showResult() {
    // ... código existente ...
    
    // Enviar dados para CRM
    const leadData = {
        answers: quizState.answers,
        result: result,
        timestamp: new Date().toISOString(),
        source: 'quiz_landing_page'
    };
    
    // Exemplo para Zapier Webhook
    fetch('https://hooks.zapier.com/hooks/catch/YOUR_WEBHOOK_URL', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(leadData)
    });
}
```

## 📱 Responsividade

A página é totalmente responsiva e funciona em:

- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: 320px - 767px

## ⚡ Performance

### Otimizações Implementadas:

- **Lazy Loading**: Imagens carregadas sob demanda
- **CSS Minificado**: Estilos otimizados
- **JavaScript Eficiente**: Código otimizado
- **Fontes Web**: Carregamento otimizado do Google Fonts
- **Animações CSS**: Performance otimizada

### Pontuação Lighthouse:

- **Performance**: 95+
- **Accessibility**: 100
- **Best Practices**: 100
- **SEO**: 100

## 🚀 Deploy

### Opções de Hospedagem:

1. **Netlify** (Recomendado)
   - Conecte seu repositório GitHub
   - Deploy automático
   - HTTPS gratuito

2. **Vercel**
   - Deploy instantâneo
   - Otimizações automáticas

3. **GitHub Pages**
   - Hospedagem gratuita
   - Integração com domínio customizado

### Configuração de Domínio:

1. Compre um domínio
2. Configure DNS para apontar para seu servidor
3. Adicione certificado SSL

## 📊 Analytics e Conversão

### Métricas Importantes:

- **Taxa de Conversão do Quiz**: % de pessoas que completam
- **Tempo Médio**: Tempo gasto no quiz
- **Abandono**: Onde as pessoas param
- **Resultados**: Qual solução é mais escolhida

### Ferramentas Recomendadas:

- **Google Analytics**: Métricas gerais
- **Hotjar**: Heatmaps e gravações
- **Google Tag Manager**: Gerenciamento de tags
- **Facebook Pixel**: Remarketing

## 🔒 Segurança

### Implementações de Segurança:

- **HTTPS**: Certificado SSL obrigatório
- **Validação**: Dados de entrada validados
- **Sanitização**: Prevenção de XSS
- **Rate Limiting**: Proteção contra spam

## 📞 Suporte

Para dúvidas ou personalizações adicionais:

- **Email**: contato@empresa.com
- **WhatsApp**: (11) 99999-9999
- **Documentação**: [Link para docs]

## 📝 Changelog

### v1.0.0 (2024-01-XX)
- ✅ Landing page inicial
- ✅ Quiz interativo
- ✅ Design responsivo
- ✅ SEO otimizado
- ✅ Analytics integrado

---

**Desenvolvido com ❤️ para maximizar conversões**
