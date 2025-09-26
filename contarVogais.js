function contarVogais(palavra) {
    const vogais = "aeiou";
    let contador = 0;
    const textoMinusculo = palavra.toLowerCase();

    for (let i = 0; i < textoMinusculo.length; i++) {
        if (vogais.includes(textoMinusculo[i])) {
        contador++;
        }
    }

    return contador;
}

console.log(contarVogais("JavaScript")); 
console.log(contarVogais("HELLO"));      
console.log(contarVogais("xyz"));       