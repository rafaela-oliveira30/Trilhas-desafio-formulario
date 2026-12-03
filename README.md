# 📝 Formulário de Inscrição - Programa Trilhas

Este projeto é uma interface visual de uma página de cadastro/inscrição, desenvolvida para o **Programa Trilhas (Inova Maranhão)**. O layout foi construído seguindo rigorosamente as diretrizes visuais (Style Guide) fornecidas, garantindo consistência de cores, tipografia e componentes.

## 🎨 Design System & Style Guide

O projeto utiliza as variáveis de design definidas no Style Guide oficial disponibilizado no Figma:

* **Tipografia:** Fonte [Poppins](https://fonts.google.com/specimen/Poppins) (pesos 400 e 700).
* **Cores Principais (Brand):**
  * Laranja (Ações Primárias): `#F3541C`
  * Azul Escuro (Fundo Lateral): `#2135A6`
  * Laranja Escuro (Hover): `#E43A12`
* **Cores de Texto:**
  * Primário: `#292524`
  * Secundário: `#57534E`
* **Superfícies e Bordas:**
  * Fundo do Formulário: `#FFFFFF`
  * Borda Padrão: `#D6D3D1`

## 📁 Estrutura de Arquivos

A estrutura do projeto está organizada da seguinte forma:

```text
📂 Trilhas-desafio-formulario
 ┣ 📂 assets
 ┃ ┗ 📂 image
 ┃   ┣ 🖼️ ilustracao.svg (Ilustração do estudante)
 ┃   ┗ 🖼️ logo-trilhas-inova.svg (Logotipo branco no rodapé)
 ┣ 📜 index.html
 ┣ 📜 style.css
 ┣ 📜 script.js
 ┗ 📜 README.md
```

## 🚀 Como Executar o Projeto

Como este é um projeto front-end (HTML, CSS e JavaScript estático), não é necessário instalar dependências ou rodar um servidor complexo.

1. Faça o download ou clone este repositório.
2. Certifique-se de que as imagens (`ilustracao.svg` e `logo-trilhas-inova.svg`) estão dentro da pasta `assets/image/`.
3. Abra o arquivo `index.html` em qualquer navegador moderno (Chrome, Firefox, Edge, Safari).

## ✨ Funcionalidades e Características

* **Layout Responsivo:** O formulário se adapta a telas menores. Em dispositivos móveis, a seção ilustrativa é ocultada para focar na usabilidade do formulário.
* **Componentes Customizados:**
  * Select (`<select>`) estilizado sem a seta padrão do navegador.
  * Checkbox customizado com animação de "check" ao selecionar.
* **Validação de Formulário (JavaScript):** O arquivo `script.js` realiza a validação dos campos de **CPF, data de nascimento, telefone e e-mail**, destacando visualmente os campos com erro e exibindo mensagens orientativas.
* **Estados de Foco:** Inputs mudam a cor da borda ao receberem foco, indicando a interação do usuário.
* **Acessibilidade Básica:** Uso de tags semânticas (`<main>`, `<section>`, `<header>`), associação correta de `<label>` com `id` dos inputs e contraste adequado de cores.

## 🛠️ Tecnologias Utilizadas

* **HTML5:** Estruturação semântica.
* **CSS3:** Estilização, Flexbox para layout, Variáveis CSS (`:root`) para o Design System e Media Queries para responsividade.
* **JavaScript:** Lógica de validação e manipulação do DOM (`script.js`).
* **Google Fonts:** Importação da fonte Poppins.

## 👥 Autores

Desenvolvido em dupla para o Desafio do curso Front-end do **Programa Trilhas (Inova Maranhão)**:

* **Rafaela Oliveira** – [@rafaela-oliveira30](https://github.com/rafaela-oliveira30)
* **Luis Felipe** – [@luisffelipereis](https://github.com/luisffelipereis)
