function adicionarSensor(){

    let local = document.getElementById("local").value
    let nivel = document.getElementById("nivel").value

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

    sensor.innerHTML = `
<h3>${local}</h3>
<p>Nível da água: ${nivel} cm</p>
<p>Status: ${status}</p>
<p>Horário: ${new Date().toLocaleTimeString()}</p>
`

    document.getElementById("listaSensores").appendChild(sensor)

}