document.getElementById("formulario").addEventListener("submit", function(e) {

    e.preventDefault();

    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let telefone = document.getElementById("telefone").value;
    let idade = document.getElementById("idade").value;
    let peso = document.getElementById("peso").value;
    let cidade = document.getElementById("cidade").value;
    let estado = document.getElementById("estado").value;
    let tipoSangue = document.getElementById("tipoSangue").value;

    if(nome.split(" ").length < 2){
        return alert("Informe o nome e sobrenome");
    }
    if(!email.includes("@")) {
        return alert("E-mail Inválido");
    }
    if(idade < 16){
        return alert("Idade Inválida");
    }
    if(peso < 50) {
        return alert("Peso Inválido");
    }
    if (tipoSangue === "vazio" || tipoSangue === "") {
    return ("Por favor, selecione um tipo sanguíneo.");
    }
    
}
)