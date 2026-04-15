function adicionarSensor(){

    let localInput = document.getElementById("local")
    let nivelInput = document.getElementById("nivel")

    let local = localInput.value.trim()
    let nivel = parseFloat(nivelInput.value)

    if(!local){
        alert("Por favor, informe o local do sensor.")
        return
    }

    if(isNaN(nivel) || nivel < 0 || nivel > 1000){
        alert("Por favor, informe um nível válido (0 a 1000 cm).")
        return
    }

    let status = ""
    let classe = ""

    if(nivel < 50){

        status = "Normal"
        classe = "normal"

    }
    else if(nivel < 80){

        status = "Atenção"
        classe = "alerta"

    }
    else{

        status = "Risco de Enchente"
        classe = "perigo"

    }

    let sensor = document.createElement("div")

    sensor.className = "sensor " + classe

    let h3 = document.createElement("h3")
    h3.textContent = local

    let pNivel = document.createElement("p")
    pNivel.textContent = "Nível da água: " + nivel + " cm"

    let pStatus = document.createElement("p")
    pStatus.textContent = "Status: " + status

    let pHorario = document.createElement("p")
    pHorario.textContent = "Horário: " + new Date().toLocaleTimeString()

    sensor.appendChild(h3)
    sensor.appendChild(pNivel)
    sensor.appendChild(pStatus)
    sensor.appendChild(pHorario)

    document.getElementById("listaSensores").appendChild(sensor)

    localInput.value = ""
    nivelInput.value = ""

}
