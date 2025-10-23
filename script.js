//EXEMPLOS 
let lista = [1,2,3,4,5,6,7,8,9,10];
console.log(lista)

listaDobrada = lista.map(elemento => elemento * 2);
console.log(listaDobrada)

listatriplicada = lista.map(elemento => elemento * 3);
console.log(listatriplicada)

let listapar = lista.filter(elemento => elemento % 2 == 0);
console.log(listapar)

let listaimpar = lista.filter(elemento => elemento % 2 == 1);
console.log(listaimpar)

let listamaior = lista.filter(elemento => elemento > 5);
console.log(listamaior)


/*QUANDO USO O MAP(), EU ESTOU MAPEANDO/TRANSFORMANDO A MINHA LISTA , POR EXEMPLO, UMA LISTA DE NUMEROS COM[1,2,3] CASOEU QUEIRA MULTIPLICAR ELES, EU USO .MAP(ELEMENTO => ELEMENTO * 2)*/

/*QUANDO USO O .FILTER(), EU ESTOU FILTRANDO A MINHA LISTA, POR EXEMPLO, UMA LISTA DE NUMEROS COM [1,2,3,4,5,6] CASO EU QUEIRA SOMENRE OS PARES, EU USO, FILTER(ELEMENTO => ELEMENTO % 2 == 0)*/

//find so aparece o primeiro maior que 1 em vez do filter que mostra todos maior que 1
let listaencontrada = lista.find(elemento => elemento > 1);
console.log(listaencontrada)        


if(lista[0]>1){
    console.log('é maior')
}else{
     console.log('falso')
}

let listamapeamento = lista.map(elemento => elemento)
lista.forEach(elemento => {
     console.log(elemento)
})


let usuarios = [
    {
        nome : "jhenifer lima",
        idade : 19
    },
    {
        nome : "dadá lima",
        idade : 19
    },
    {  
         nome : "lucas castro",
        idade : 22
    },
    { 
        nome : "julia silva",
        idade : 50
    }
] 
let nomes = usuarios.map(elemento => elemento.nome)   
let idades = usuarios.map(elemento => elemento.idade) 
console.log(`Nomes: ${nomes}`);
console.log(`idades: ${idades}`);

usuarios.forEach(elemento => {
    console.log(`Nomes: ${elemento.nome}`);
console.log(`idades: ${elemento.idade}`);
    
})

// ATIVIDADE 1
let usuarios2 = [
    {
        nome : "jhenifer lima",
        idade : 19,
        genero : 'feminina'
    },
    {
        nome : "dadá lima",
        idade : 19,
        genero : 'feminina'
    },
    {  
        nome : "lucas castro",
        idade : 22,
        genero : 'masculino'
    },
    { 
        nome : "jó silva",
        idade : 50,
        genero : 'masculino'
    },
     { 
        nome : "ZÉ GOIAS",
        idade : 50,
        genero : 'masculino'
    },
     { 
        nome : "fernanda",
        idade : 17,
        genero : 'feminina'
    },
     { 
        nome :  "julia mel",
        idade : 34,
        genero : 'feminina'
    },
     { 
        nome : "merlinda almeida",
        idade : 5,
        genero : 'feminina'
    },
     { 
        nome : "osmar silva",
        idade : 29,
        genero : 'masculino'
    },
     { 
        nome : "lima limão",
        idade : 86,
        genero : 'masculino'
    },
] 

let usuarios2masculino = usuarios2.filter(elemento => elemento.genero == 'masculino')   
let usuarios2feminina = usuarios2.filter(elemento => elemento.genero == 'feminina')  
console.log(usuarios2masculino)
console.log(usuarios2feminina)
