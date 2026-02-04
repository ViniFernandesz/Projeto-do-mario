let formulario = document.querySelector(".formulario_cliente")
let botao = document.querySelector(".bot_contato")
let modal = document.querySelector(".fundo_modal")
let sair_modal=document.querySelector(".fundo_modal")




botao.addEventListener("click", aparecer_formulario)
function aparecer_formulario(){
    formulario.style.transform="translate(-50%)"
    formulario.style.left="50%"
    modal.style.visibility="visible"
     
}
sair_modal.addEventListener("click",sair)
function sair(){
   formulario.style.transform="translate(none)"
    formulario.style.left="-145px"
    modal.style.visibility="hidden"
}
function cliquei (){
    formulario.style.transform="translate(-50%)"
    formulario.style.left="50%"
    modal.style.display="block"
}
