const inputJabuticaba = document.getElementById("jabuticaba")


async function buscar() {
    const response = await fetch(`https:viacep.com.br/ws/${55103000}/json/`)
    let endereco = await response.json()
    console.log(inputJabuticaba.value)
}