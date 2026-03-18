function mostrarTaula() {
    let num = document.getElementById("numero").value;
    let resultat = document.getElementById("resultat");

    resultat.innerHTML = "";

    for (let i = 1; i <= 10; i++) {
        resultat.innerHTML += `${num} x ${i} = ${num * i} <br>`;
    }
}