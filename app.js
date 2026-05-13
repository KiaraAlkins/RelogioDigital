
function atualizarTempo() {
    const display = document.querySelector('.display')
    
    const agora = new Date();
    const horario = corrigirHorario(agora.getHours()) + ':' + corrigirHorario(agora.getMinutes()) + ":" + corrigirHorario(agora.getSeconds());
    
    display.textContent = horario
    
}

function corrigirHorario(number) {
    if (number < 10) {
        number = '0' + number
    }
    return number
}

setInterval(atualizarTempo, 1000)