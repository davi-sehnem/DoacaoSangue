let form = document.getElementById('formulario');

form.addEventListener('submit', function(e){

    e.preventDefault();

    let valido = true;

    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let telefone = document.getElementById("telefone").value;
    let idade = document.getElementById("idade").value;
    let peso = document.getElementById("peso").value;
    let cidade = document.getElementById("cidade").value;
    let estado = document.getElementById("estado").value;
    let tipoSangue = document.getElementById("tipoSangue").value;

    let listaDados = [];
    let dados = {
        nome, email, telefone, idade, peso, cidade, estado, tipoSangue;
    }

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
    if (!tipoSangue) {
    return ("Por favor, selecione um tipo sanguíneo.");
    }

    if (valido) {
        listaDados.push(dados);

        console.log(listaDados);

        alert("Formulário enviado com sucesso!");

        document.getElementById('nome').value = "";
        document.getElementById('email').value = "";
        document.getElementById('telefone').value = "";
        document.getElementById('idade').value = "";
        document.getElementById('peso').value = "";
        document.getElementById('cidade').value = "";
        document.getElementById('estado').value = "";
        document.getElementById('tipoSangue').value = "";
    }
    
}
)