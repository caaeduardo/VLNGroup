# VLN Group Website

Este projeto é uma reprodução fiel do protótipo Figma da VLN Group, desenvolvido com HTML5, CSS3 e JavaScript moderno.

## 📋 Requisitos Atendidos

1.  **Layout Idêntico**:
    *   Estrutura de navegação e posicionamento de elementos.
    *   Cores, fontes (Inter) e espaçamentos baseados no design visual.
    *   Efeitos de background geométrico e sombras.

2.  **Implementação Técnica**:
    *   HTML5 semântico.
    *   CSS3 com variáveis (Custom Properties) para fácil manutenção.
    *   JavaScript puro (Vanilla JS) para interatividade.
    *   Responsividade completa (Mobile, Tablet, Desktop).

3.  **Qualidade**:
    *   Código limpo e organizado.
    *   Compatibilidade cross-browser.

## 🚀 Como Executar

1.  Clone este repositório ou baixe os arquivos.
2.  Abra o arquivo `index.html` em qualquer navegador moderno.
3.  Não é necessário instalação de dependências ou servidor web (embora recomendado para evitar problemas de CORS com fontes/ícones em alguns navegadores locais).

## 📁 Estrutura de Arquivos

```
VLNGroup/
├── assets/
│   └── images/          # Pasta para imagens locais (atualmente usando placeholders Unsplash)
├── css/
│   └── style.css       # Estilos principais
├── js/
│   └── main.js         # Lógica de interação (Menu Mobile, Slider, Scroll)
├── index.html          # Página principal
└── README.md           # Documentação
```

## 🎨 Decisões Técnicas

*   **Fontes**: Utilizada a fonte `Inter` via Google Fonts para garantir legibilidade e modernidade.
*   **Ícones**: Utilizado `FontAwesome` (CDN) para ícones vetoriais nítidos.
*   **Imagens**: Imagens de placeholder via Unsplash Source para demonstração. Para produção, substitua os arquivos na pasta `assets/images` e atualize os caminhos no HTML.
*   **CSS Grid & Flexbox**: Utilizados extensivamente para garantir alinhamento perfeito e responsividade fluida.
*   **Animações**: Transições suaves de hover e fade no slider de depoimentos.

## 📱 Responsividade

O site foi otimizado para:
*   **Desktop**: > 1024px
*   **Tablet**: 768px - 1024px
*   **Mobile**: < 768px (Menu hambúrguer, colunas empilhadas)

---
Desenvolvido com foco em pixel-perfect e performance.
