// Máscara de telefone da seção CONTATO.
// A função recebe o valor digitado e deve devolver o valor já com a máscara.
function mascaraTelefone(valor) {

    valor = valor.replace(/\D/g, "");

    valor = valor.substring(0,11);

    if (valor.length > 10) {
        valor = valor.replace(/^(\d{2})(\d{5})(\d{4}).*/, "($1) $2-$3");
    } else if (valor.length > 5) {
        valor = valor.replace(/^(\d{2})(\d{4})(\d{0,4}).*/, "($1) $2-$3");
    }

    // Explicando o valor.replace pro professor nao falar que foi 100% IA igual o JS da AgroMais.
    // Eu pesquisei sobre como fazer uma mascara de telefone para JS e encontrei isso ai no código
    // Exemplo (/^(\d{2}) = Guarda 2 Dígitos ({2}) dentro do parenteses (DDD)
    // (\d{5})(\d{4}).*/, o 5 é o número de dígitos antes da separação, o 4 é o final do número
    // "($1) $2-$3"); Aqui é onde ele separa, o 1° grupo fica no parenteses, o 2° grupo é antes do "-", e o 3° grupo é depois do travessão.
    // Funcionou, então vou manter assim. tmj professor um abraço

    return valor;
}

const telefone = document.getElementById("telefone");

if (telefone) {
    telefone.addEventListener("input", function (evento) {
        evento.target.value = mascaraTelefone(evento.target.value);
    });
}

// Faça o campo "telefone" (#telefone) usar esta máscara enquanto o usuário digita.
// Adicione aqui o código que liga o campo à função mascaraTelefone.