const form = document.querySelector("form");

const telefone = document.querySelector("#telefone");
const email = document.querySelector("#email");
const cpf = document.querySelector("#cpf");
const nascimento = document.querySelector("#nascimento");

const erroTelefone = document.querySelector("#erro-telefone");
const erroEmail = document.querySelector("#erro-email");
const erroCPF = document.querySelector("#erro-cpf");
const erroNascimento = document.querySelector("#erro-nascimento");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const valorTelefone = telefone.value.trim();
    const valorEmail = email.value.trim();
    const valorCPF = cpf.value.trim();
    const valorNascimento = nascimento.value.trim();

    erroTelefone.textContent = "";
    erroEmail.textContent = "";
    erroCPF.textContent = "";
    erroNascimento.textContent = "";

});
