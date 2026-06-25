import './contact.css';

const formulario = document.getElementById("formContato");
const resultado = document.getElementById("resultado");

formulario.addEventListener("submit", function(event){
    event.preventDefault();

    const nome = document.getElementById("nome").value;

    resultado.textContent = `Obrigado pelo contato, ${nome}! Em breve nossa equipe retornará.`;

    formulario.reset();
});