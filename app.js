//let titulo = document.querySelector("h1");//seleccionar lineas de codigo especificas de html para java
//titulo.innerHTML = "Juego del número secreto";//cambiar el titulo del html
//let parrafo = document.querySelector("p");
//parrafo.innerHTML= "Elige un número del 1 al 10";

let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados= [];
let numeroMaximo = 10;
console.log (numeroSecreto);

function asignarTextoElemento(elemento, texto) {
     let elementoHTML = document.querySelector(elemento);
     elementoHTML.innerHTML = texto;
     return;
}
function verificarIntento() {
     //funcion es un encapsulamiento que hace una accion
     let numeroDeUsuario = parseInt(document.getElementById("valorUsuario").value); //input es etiqueta de html
     console.log(intentos);
     if (numeroDeUsuario === numeroSecreto){
          asignarTextoElemento("p",`¡Acertaste el número en ${intentos} ${(intentos==1) ? 'vez' : 'veces'}!`);
          document.getElementById("reiniciar").removeAttribute("disabled");//"remove" para quitar atributos
     } else {
          if (numeroDeUsuario > numeroSecreto){
               asignarTextoElemento("p","El número secreto es menor");
          } else {
               asignarTextoElemento("p","El número secreto es mayor");
          }
          intentos++;
          limpiarCaja();
         }
     return;
}

function limpiarCaja(){
     document.querySelector("#valorUsuario").value = " ";//el numeral es similar a "getElementById"
    
}
//HOISTING= hace el movimiento de las variables o funciones al inicio, no 
//importa donde coloque la funcion, igual sirve

function generarNumeroSecreto() {
     let numeroGenerado = Math.floor(Math.random()*10) + 1;
     //si el num generado está incluido en la lista
     console.log(numeroGenerado);
     console.log(listaNumerosSorteados);
     if (listaNumerosSorteados.length == numeroMaximo){
          asignarTextoElemento("p", "Ya se sortearon todos los números posibles");

          } else {
          if (listaNumerosSorteados.includes(numeroGenerado)){
               return generarNumeroSecreto();

          } else {
               listaNumerosSorteados.push(numeroGenerado);
               return numeroGenerado;
          }
          
          } 
}
function condicionesIniciales() {
     asignarTextoElemento("h1", "Juego del número secreto ");
     asignarTextoElemento("p","Elige un número del 1 al 10");
     numeroSecreto = generarNumeroSecreto();
     intentos=1;
}
function reiniciarJuego() {
     limpiarCaja(); //limpiar caja
     condicionesIniciales();//hace todo el trabajo de la funcion de arriba 
     document.querySelector("#reiniciar").setAttribute("disabled","true");//agregar atributos ese "set" y lleva un valor el parametro
     
}
condicionesIniciales();