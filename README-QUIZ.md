# 🎯 Landing Page com Quiz Interativo

Uma landing page moderna e conversiva com quiz personalizado para captura de leads e qualificação de prospects.

## 🚀 Características Principais

### ✅ **Quiz Interativo**
- 3 perguntas estratégicas de múltipla escolha
- Progresso visual em tempo real
- Navegação intuitiva (anterior/próxima)
- Resultados personalizados baseados nas respostas
- 4 perfis diferentes com características únicas

### ✅ **Formulário de Captura**
- Validação em tempo real
- Campos: Nome e E-mail
- Mensagens de erro personalizadas
- Simulação de envio com loading

### ✅ **Design Moderno**
- Interface responsiva (desktop, tablet, mobile)
- Animações suaves e transições
- Modo escuro/claro
- Cores personalizáveis via CSS variables
- Fonte Poppins do Google Fonts

### ✅ **Funcionalidades Avançadas**
- **SEO Otimizado**: Meta tags, Open Graph, Twitter Cards
- **Analytics**: Google Analytics e Facebook Pixel
- **CRM Integration**: Webhook para envio de leads
- **Social Sharing**: Compartilhamento em redes sociais
- **Performance**: Lazy loading e otimizações

## 📁 Estrutura do Projeto

```
landing-quiz/
├── landing-quiz.html      # Página principal (tudo em um arquivo)
├── config-quiz.js         # Configurações personalizáveis
└── README-QUIZ.md         # Este arquivo
```

## 🎨 Personalização

### **1. Configurações Básicas**
Edite o arquivo `config-quiz.js`:

```javascript
company: {
    name: "Sua Empresa",
    logo: "Seu Logo",
    phone: "(11) 99999-9999",
    email: "contato@empresa.com",
    website: "https://seusite.com"
}
```

### **2. Perguntas do Quiz**
```javascript
quiz: {
    questions: [
        {
            id: 1,
            question: "Sua pergunta aqui?",
            options: [
                { text: "Opção 1", value: "valor1" },
                { text: "Opção 2", value: "valor2" }
            ]
        }
    ]
}
```

### **3. Resultados Personalizados**
```javascript
results: {
    "chave_resultado": {
        title: "Título do Resultado",
        description: "Descrição personalizada",
        icon: "fas fa-icon",
        features: ["Característica 1", "Característica 2"]
    }
}
```

### **4. Analytics**
```javascript
analytics: {
    googleAnalytics: "GA_MEASUREMENT_ID",
    facebookPixel: "FB_PIXEL_ID",
    crmWebhook: "https://seu-crm.com/webhook"
}
```

### **5. Cores e Design**
Edite as variáveis CSS no arquivo `landing-quiz.html`:

```css
:root {
    --primary-color: #2563eb;    /* Cor principal */
    --secondary-color: #22c55e;  /* Cor secundária */
    --text-dark: #1f2937;        /* Texto escuro */
    --text-light: #6b7280;       /* Texto claro */
}
```

## 🔧 Configuração de Analytics

### **Google Analytics**
1. Crie uma conta no Google Analytics
2. Obtenha o ID de medição (GA_MEASUREMENT_ID)
3. Substitua no arquivo `config-quiz.js`

### **Facebook Pixel**
1. Crie um pixel no Facebook Business Manager
2. Obtenha o ID do pixel (FB_PIXEL_ID)
3. Substitua no arquivo `config-quiz.js`

### **CRM Integration**
1. Configure um webhook no seu CRM
2. Atualize a URL no arquivo `config-quiz.js`
3. O sistema enviará automaticamente os dados dos leads

## 📊 Eventos Rastreados

- `page_view` - Visualização da página
- `quiz_started` - Início do quiz
- `quiz_completed` - Conclusão do quiz
- `lead_conversion` - Conversão de lead
- `social_share` - Compartilhamento social

## 🎯 Fluxo de Conversão

1. **Hero Section** - Apresentação e CTA inicial
2. **Quiz** - 3 perguntas interativas
3. **Resultado** - Perfil personalizado + CTA para formulário
4. **Formulário** - Captura de nome e e-mail
5. **Sucesso** - Confirmação e opção de refazer

## 📱 Responsividade

A landing page é totalmente responsiva e funciona perfeitamente em:
- **Desktop** (1200px+)
- **Tablet** (768px - 1199px)
- **Mobile** (320px - 767px)

## ⚡ Performance

- **Lazy Loading** de imagens
- **Debounce** em eventos de scroll
- **CSS otimizado** com variáveis
- **JavaScript modular** e eficiente
- **Animações suaves** com CSS transitions

## 🔒 Segurança

- **Validação client-side** de formulários
- **Sanitização** de dados de entrada
- **HTTPS** recomendado para produção
- **Headers de segurança** configuráveis

## 🚀 Deploy

### **Opções de Hospedagem**
1. **Netlify** (Recomendado)
2. **Vercel**
3. **GitHub Pages**
4. **Hostinger**
5. **GoDaddy**

### **Passos para Deploy**
1. Personalize o arquivo `config-quiz.js`
2. Configure analytics e CRM
3. Faça upload dos arquivos
4. Configure domínio customizado
5. Teste todas as funcionalidades

## 📈 Métricas Importantes

- **Taxa de Conversão** do quiz
- **Tempo médio** de conclusão
- **Taxa de abandono** por pergunta
- **Conversões** de leads
- **Engajamento** social

## 🛠️ Manutenção

### **Atualizações Regulares**
- Verificar funcionamento dos analytics
- Monitorar performance da página
- Atualizar perguntas do quiz conforme necessário
- Ajustar resultados baseado em feedback

### **Backup**
- Mantenha backup dos arquivos
- Versionamento com Git
- Documentação de mudanças

## 📞 Suporte

Para dúvidas ou suporte:
- Email: contato@quizpro.com
- Documentação: Este README
- Issues: GitHub (se aplicável)

---

**Desenvolvido com ❤️ para maximizar conversões e engajamento**
