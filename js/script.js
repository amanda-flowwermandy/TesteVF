var mat = 0;
var ling = 0;
var nat = 0;
var hum = 0;
var tec = 0;

function alternativa() {
    mat = 0;
    ling = 0;
    nat = 0;
    hum = 0;
    tec = 0;

    document.querySelectorAll('input[type="radio"]:checked').forEach((radio) => {
        if (radio.value == "um") {
            mat++;
        }
        if (radio.value == "dois") {
            ling++;
        }
        if (radio.value == "tres") {
            nat++;
        }
        if (radio.value == "quatro") {
            hum++;
        }
        if (radio.value == "cinco") {
            tec++;
        }
    });
}
function resultado() {

    let maior = mat;
    let areaMaior = 'Matemática';

    if (ling > maior) {
        maior = ling;
        areaMaior = 'Linguagens';
    }
    if (nat > maior) {
        maior = nat;
        areaMaior = 'Ciências da Natureza';
    }
    if (hum > maior) {
        maior = hum;
        areaMaior = 'Ciências Humanas';
    }
    if (tec > maior) {
        maior = tec;
        areaMaior = 'Tecnologia';
    }
    return areaMaior;
}
function salvarERedirecionar() {
    alternativa(); localStorage.setItem('areaMaior', resultado()); 
    window.location.href = 'resultado.html';
}
if (window.location.pathname.includes('resultado.html')){
     document.addEventListener('DOMContentLoaded', function() {
         document.querySelector('.btn-resultado').innerHTML =  localStorage.getItem('areaMaior');
     });
    }
document.querySelectorAll('input[type="radio"]').forEach(r => r.onchange = alternativa);

function corFundo(){
    document.body.style.backgroundColor = 'lightblue';
    document.getElementById('subN').style.color = '#314B6E'
}

function mostrarnome() {
    var nome = document.getElementById('nome').value;
    document.getElementById('subN').textContent = 'Olá, ' + nome + '!';
}

function estoque(event) {
    event.preventDefault();
    
    var nome = document.getElementById('nome').value;
    var idade = document.getElementById('idade').value;
    var grau = document.getElementById('grau').value;
    
    localStorage.setItem('nomeUsuario', nome);
    localStorage.setItem('idadeUsuario', idade);
    localStorage.setItem('grauUsuario', grau);
    
    window.location.href = 'teste.html';
}

function nomeT() {
    var nome = localStorage.getItem('nomeUsuario');
    document.getElementById('subN').textContent = 'Olá, ' + nome + '!';
}

function InputF(event) {
    var input = event.target;
    input.style.backgroundColor = '#E5E9EB';
    input.style.color = '#314B6E';
}
