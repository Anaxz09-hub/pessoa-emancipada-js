let idade = prompt("Digite a idade da pessoa: ");
let sexo = prompt("Digite o sexo da pessoa (M/F): ");

if ((sexo == "M" && idade >= 18) || (sexo == "F" && idade >= 21)) {
    alert("Pessoa emancipada!");
} else {
    alert("Pessoa não emancipada!");
}