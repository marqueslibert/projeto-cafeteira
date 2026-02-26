let s1 = 0;
let s2 = 0;

function toggleSensor(sensor) {
    if (sensor === 'S1') {
        s1 = s1 === 0 ? 1 : 0;
        document.getElementById('btnS1').innerText = s1;
        document.getElementById('btnS1').classList.toggle('active');
    } else {
        s2 = s2 === 0 ? 1 : 0;
        document.getElementById('btnS2').innerText = s2;
        document.getElementById('btnS2').classList.toggle('active');
    }
    atualizarSistema();
}

function atualizarSistema() {
    const lampada = document.getElementById('lampada');
    const statusTexto = document.getElementById('status-texto');
    
    // 1. Lógica da Lâmpada
    if (s1 === 1 || s2 === 1) {
        lampada.className = 'lampada-on';
        statusTexto.innerText = "ALERTA: PROBLEMA DETECTADO!";
        statusTexto.style.color = "red";
    } else {
        lampada.className = 'lampada-off';
        statusTexto.innerText = "Sistema Normal";
        statusTexto.style.color = "green";
    }

    // 2. Lógica da Tabela Dinâmica
    // Primeiro, removemos o destaque de todas as linhas
    const linhas = document.querySelectorAll('tbody tr');
    linhas.forEach(linha => linha.classList.remove('linha-ativa'));

    // Agora, destacamos a linha baseada nos valores atuais de s1 e s2
    const idLinha = `row-${s1}-${s2}`;
    document.getElementById(idLinha).classList.add('linha-ativa');
}

// Inicia o sistema para destacar a linha 0-0 logo no carregamento
window.onload = atualizarSistema;