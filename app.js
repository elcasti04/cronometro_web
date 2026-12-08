const timer = document.getElementById('timer')
const tempoSelect = document.getElementById('tempoSelect')
const horaBtn = document.getElementById('hora')
const cronoBtn = document.getElementById('crono')
const tempoBtn = document.getElementById('tempo')
const iniciar = document.getElementById('iniciar')
const reiniciar = document.getElementById('reiniciar')
const pausar = document.getElementById('pausar')

let intervalo = null
let hora = false
let crono = false
let tempo = false


timer.innerText = '00:00:00'

function verHora () {
    if(hora){
    const hora = new Date()

    let h = hora.getHours()
    let m = hora.getMinutes()
    let s = hora.getSeconds()

    timer.innerText = `${h}: ${m}: ${s}`

    
    }
    if(!hora){
        timer.innerText = '00:00:00'
    }
}

horaBtn.addEventListener('click', () => {
    clearInterval(intervalo)
    intervalo = null
    hora = true
    crono = false
    tempo = false
    verHora()
    intervalo = setInterval(verHora, 1000)
    tempoSelect.innerHTML = ''
})


cronoBtn.addEventListener('click', () => {
    clearInterval(intervalo)
    intervalo = null
    hora = false    
    crono = true
    tempo = false
    
    timer.innerText = '00:00:00'

    tempoSelect.innerHTML = ''
})

    let h = 0
    let m = 0
    let s = 0

let inputMins
let inputHours
let inputSec

tempoBtn.addEventListener('click', () => {
    clearInterval(intervalo)
    intervalo = null
    tempo = true
    crono = false
    hora = false
    timer.innerText = '00:00:00'
    iniciar.disabled = false

    inputHours = document.createElement('input')
        inputHours.type = 'number'
        inputHours.placeholder = '00'
        inputHours.max = 23
        inputHours.min = 0
        inputHours.value = 0
        tempoSelect.appendChild(inputHours)

    inputMins = document.createElement('input')
        inputMins.type = 'number'
        inputMins.placeholder = '00'
        inputMins.max = 59
        inputMins.min = 0
        inputMins.value = 0
        tempoSelect.appendChild(inputMins)

    inputSec = document.createElement('input')
        inputSec.type = 'number'
        inputSec.placeholder = '00'
        inputSec.max = 60
        inputSec.min = 0
        inputSec.value = 0
        tempoSelect.appendChild(inputSec)
    
})

function iniciarCrono () {
    crono = true
    if(crono){
        s+=1
        if(s == 60){
            m+=1
            s = 0
        }
        if(m == 60){
            h+= 1
            m = 0
        }
    }

    timer.innerText = `${h}: ${m}: ${s}`
    
}

function iniciarTempo () {
    if(h === 0 && m === 0 && s === 0){
        timer.innerText = '00:00:00'
        clearInterval(intervalo)
        intervalo = null
        iniciar.disabled = false
        return
    }

    s--

    if(s < 0){
        m--
        s = 59
    }

    if(m < 0){
        h--
        m = 59
    }

    timer.innerText = `${h}: ${m}: ${s}`
}

// iniciarTempo(inputHours.value, inputMins.value, inputSec.value)


iniciar.addEventListener('click', () => {
    if(crono && intervalo === null) {
        intervalo = setInterval(iniciarCrono, 1000)
        iniciar.disabled = true
    }
    if(tempo && intervalo === null){
        h = Number(inputHours.value)
        m = Number(inputMins.value)
        s = Number(inputSec.value)
        intervalo = setInterval(iniciarTempo, 1000)
        iniciar.disabled = true
    }
})

pausar.addEventListener('click', () => {
        clearInterval(intervalo)
        intervalo = null
        iniciar.disabled = false
})

reiniciar.addEventListener('click', () => {
    clearInterval(intervalo)
    intervalo = null
    h = 0
    m = 0
    s = 0
    timer.innerText = '00:00:00'
    iniciar.disabled = false

})


