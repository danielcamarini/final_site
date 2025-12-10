let resposta = document.getElementById('resposta')



function principal(){
 
    let volts = Number(document.getElementById(`volts`).value)
    let placas = Number(document.getElementById(`placas`).value)
  
    let nec = (volts / placas) * 0.12 * 4.6 * 0.75

    console.log(nec)


    resposta.innerHTML = ``
    resposta.innerHTML += `A energia gasta em cada placa é: ${nec.toFixed(2)} kwh`

}