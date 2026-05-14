//arrays em node js
//Aula 01

let frutas = ['Maçã', 'Banana', 'Laranja'];

console.log(frutas);

//Mostrando o meu Array
console.log('O tamanho do array é', frutas.length);

//exibindo o elemento da posição 0
console.log(frutas[0], frutas[1], frutas[2]);

//adicionando a uva
console.log(frutas.push('Uva'));
console.log(frutas);
console.log('o novo tamanho do array é', frutas.length);
//iterando o array com For

for (let i = 0; i < frutas.length; i++) {
  console.log('na posição ' + i + ' temos ' + frutas[i]);
}
