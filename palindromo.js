function ehPalindromo(palavra) {
    const invertida = palavra.split("") .reverse() .join("");
    return palavra === invertida;
};

console.log(ehPalindromo("arara"));
console.log(ehPalindromo("banana")); 