class Hero{
  constructor(nome, idade, tipo){
    this.nome = nome
    this.idade = idade
    this.tipo = tipo
  }
  atacar(){
    if (this.tipo === "Guerreiro"){
      ataque = "espada"
    } else if (this.tipo === "Mago"){
      ataque = "magia"
    } else if (this.tipo === "Monge"){
      ataque = "artes maciais"
    } else if (this.tipo === "Ninja"){
      ataque = "shuriken"
    }
    console.log(`O ${this.tipo} atacou usando ${ataque}`)
  }
}

let hero = new Hero ("Steve", 20, "Guerreiro")
let hero2 = new Hero ("Bah", 23, "Mago")
let ataque
hero.atacar()
hero2.atacar()
