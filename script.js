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


    if (!/^[0-9()\s-]+$/.test(valorTelefone)) {

        erroTelefone.textContent = "Insira um número de telefone válido.";

    } else {

        const numeroTelefone = valorTelefone.replace(/\D/g, "");

        if ((numeroTelefone.length !== 10 && numeroTelefone.length !== 11) ||
            numeroTelefone.substring(0, 2) === "00") {

            erroTelefone.textContent = "Insira um número de telefone válido.";
        }
    }

    const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!formatoEmail.test(valorEmail)) {
        erroEmail.textContent = "Insira um endereço de e-mail válido.";
    }


    if (!/^[0-9.-]+$/.test(valorCPF)) {

        erroCPF.textContent = "Insira um CPF válido.";

    } else {

        const numeroCPF = valorCPF.replace(/\D/g, "");

        if (numeroCPF.length !== 11 || /^(\d)\1{10}$/.test(numeroCPF)) {
            erroCPF.textContent = "Insira um CPF válido.";
        } else {

            const digitos = numeroCPF.split("").map(Number);
            let soma = 0;

            for (let i = 0; i < 9; i++) {

                soma += digitos[i] * (10 - i);

            }

            let resto = (soma * 10) % 11;

            if (resto === 10) {
                resto = 0;
            }

            if (resto !== digitos[9]) {

                erroCPF.textContent = "Insira um CPF válido.";

            } else {

                soma = 0;

                for (let i = 0; i < 10; i++) {

                    soma += digitos[i] * (11 - i);

                }

                resto = (soma * 10) % 11;

                if (resto === 10) {
                    resto = 0;
                }

                if (resto !== digitos[10]) {

                    erroCPF.textContent = "Insira um CPF válido.";

                }

            }

        }

    }


});


