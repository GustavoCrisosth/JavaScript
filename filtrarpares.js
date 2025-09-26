function filtrarPares(array) {
    const pares = [];

    for(let i = 0; i < array.length; i++) {
        if (array[i] % 2 === 0) {
            pares.push(array[i]);
        };
    };
    
    return pares;
};

console.log(filtrarPares([1, 2, 3, 4, 5, 6]));  
console.log(filtrarPares([10, 13, 15, 20]));     
console.log(filtrarPares([1, 3, 5]));  