function verificarIdade(numero){
    if (numero < 0) {
    console.log("Idade inválida");
    } else if(numero >= 18){
        console.log("é maior de idade");
    } else{
        console.log("é menor de idade");
    };

};

verificarIdade(15);
verificarIdade(25);
verificarIdade(-5);