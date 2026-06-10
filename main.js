//referencia para o campo de tela 

const tela = document.getElementById("tela")
function adicionarValor(valor){
    tela.value += valor
}

//limpar a tela 

function limparTela(){

    tela.value = ""
}

function apagarUltimo(){
    tela.value = tela.value.slice(0, -1)
}
//calcular resultado
function calcularResultado(){

    try {
        tela.value = eval (tela.value)
    }
    catch(erro){
        tela.value = "erro 🚨"
    }
}

//evento 
//permite executar 
//teclado 

document.addEventListener("keydown",
function(evento){
    //evento key quarda a tela que foi pressionada 
    const tecla = evento.key

    if("0123456789/*+-".includes(tecla)){
        adicionarValor(tecla)

    }
    if (tecla == "Enter" || tecla === "-" ){
        caucularResultado()
    }
    
    if (tecla === "Backspace"){
        apagarUltimo()
    }
    
    if (tecla == "Escape"){
        limparTela()
    }
})

