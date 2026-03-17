//Criar um programa com uma condicional composta para avaliar o desenpenho escolar entre 'Excelente' , 'Òtimo' , 'Bom' , 'Regular' ou 'ruim'.Dependendo da nota
let nota = 30
if (nota >=90){
    console.log('excelente')
} else if (nota < 90 && nota >=75){
    console.log('otimo')
} else if (nota < 75 && nota >=65){
    console.log('bom')
} else if ( nota < 65 && nota >=50){
    console.log('regular')
} else {
    console.log ('ruim')
}