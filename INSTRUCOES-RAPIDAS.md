# 🚀 Instruções Rápidas - Landing Page com Quiz

## 📝 Como Personalizar Sua Landing Page

### 1. **Informações Básicas da Empresa**
Abra o arquivo `config.js` e edite:

```javascript
company: {
    name: "Sua Empresa",           // ← Nome da sua empresa
    logo: "Logo da Empresa",       // ← Seu logo (texto ou URL)
    phone: "(11) 99999-9999",      // ← Seu telefone
    email: "contato@empresa.com",  // ← Seu email
    address: "São Paulo, SP",      // ← Seu endereço
    website: "https://seusite.com" // ← Seu site
}
```

### 2. **Redes Sociais**
```javascript
social: {
    facebook: "https://facebook.com/suaempresa",    // ← Seu Facebook
    instagram: "https://instagram.com/suaempresa",  // ← Seu Instagram
    linkedin: "https://linkedin.com/company/suaempresa", // ← Seu LinkedIn
    twitter: "https://twitter.com/suaempresa"       // ← Seu Twitter
}
```

### 3. **Conteúdo Principal**
```javascript
content: {
    hero: {
        title: "Descubra a Solução Perfeita para Você",  // ← Seu título principal
        subtitle: "Em apenas 2 minutos...",              // ← Sua descrição
        ctaText: "Começar Quiz Agora"                    // ← Texto do botão
    }
}
```

### 4. **Depoimentos**
```javascript
testimonials: [
    {
        name: "Maria Silva",                    // ← Nome do cliente
        position: "Empresária",                 // ← Cargo
        company: "Tech Solutions",              // ← Empresa
        text: "O quiz foi incrível!...",        // ← Depoimento
        rating: 5                               // ← Avaliação (1-5)
    }
    // Adicione mais depoimentos aqui
]
```

### 5. **Perguntas do Quiz**
```javascript
quiz: {
    questions: [
        {
            question: "Qual é o seu principal objetivo?",  // ← Sua pergunta
            options: [
                { text: "Aumentar vendas", value: "sales" },     // ← Suas opções
                { text: "Melhorar eficiência", value: "efficiency" }
            ]
        }
    ]
}
```

### 6. **Resultados do Quiz**
```javascript
results: {
    "sales_small_tech_budget_low_urgent": {     // ← Combinação das respostas
        title: "Solução Básica de Vendas",      // ← Título do resultado
        description: "Perfeita para...",        // ← Descrição
        price: "R$ 297/mês",                    // ← Preço
        cta: "Começar Teste Grátis",            // ← Texto do botão
        ctaLink: "#"                            // ← Link do botão
    }
}
```

### 7. **Cores da Marca**
```javascript
design: {
    colors: {
        primary: "#2563eb",      // ← Cor principal (azul)
        secondary: "#f59e0b",    // ← Cor secundária (laranja)
        accent: "#10b981"        // ← Cor de destaque (verde)
    }
}
```

### 8. **Analytics (Opcional)**
```javascript
analytics: {
    googleAnalytics: "GA_MEASUREMENT_ID",  // ← Seu ID do Google Analytics
    facebookPixel: "YOUR_PIXEL_ID"         // ← Seu ID do Facebook Pixel
}
```

## 🎯 **Dicas Importantes**

### ✅ **O que FAZER:**
- Mantenha as aspas duplas `""` ao redor dos textos
- Use vírgulas `,` para separar itens
- Teste sempre após fazer alterações
- Faça backup antes de grandes mudanças

### ❌ **O que NÃO fazer:**
- Não remova as vírgulas ou aspas
- Não altere os nomes das propriedades (como `title:`, `description:`)
- Não mexa no arquivo `script.js` ou `styles.css`
- Não remova os colchetes `[]` ou chaves `{}`

## 🔧 **Exemplos Práticos**

### **Exemplo 1: Mudar o título principal**
```javascript
// ANTES
title: "Descubra a Solução Perfeita para Você"

// DEPOIS
title: "Encontre o Produto Ideal para Sua Empresa"
```

### **Exemplo 2: Adicionar novo depoimento**
```javascript
testimonials: [
    // ... depoimentos existentes ...
    {
        name: "Carlos Oliveira",
        position: "Diretor Comercial",
        company: "Empresa XYZ",
        text: "Excelente ferramenta! Recomendo para todos.",
        rating: 5
    }
]
```

### **Exemplo 3: Mudar cores**
```javascript
colors: {
    primary: "#ff6b35",      // Laranja
    secondary: "#004e89",    // Azul escuro
    accent: "#ff6b6b"        // Rosa
}
```

## 📱 **Testando as Mudanças**

1. **Salve o arquivo** `config.js`
2. **Recarregue a página** no navegador (F5)
3. **Verifique** se as mudanças apareceram
4. **Teste o quiz** para garantir que funciona

## 🚀 **Próximos Passos**

1. **Personalize** as informações básicas
2. **Adapte** as perguntas do quiz para seu negócio
3. **Configure** os resultados específicos
4. **Adicione** seus depoimentos reais
5. **Configure** analytics (opcional)
6. **Teste** tudo funcionando
7. **Faça deploy** no seu servidor

## 📞 **Precisa de Ajuda?**

Se tiver dúvidas ou precisar de personalizações mais avançadas:

- **Email**: contato@empresa.com
- **WhatsApp**: (11) 99999-9999
- **Documentação completa**: Veja o arquivo `README.md`

---

**💡 Dica**: Comece pelas informações básicas da empresa e depois personalize o quiz. É mais fácil e você vê os resultados rapidamente!
