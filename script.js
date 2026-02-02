// Classe herói
class Heroi {
  constructor(nome, idade, tipo) {
    this.nome = nome;
    this.idade = idade;
    this.tipo = tipo.toLowerCase();
  }

  // Método atacar com os quatro tipos de heróis sugeridos
  atacar() {
    let ataque;

    switch (this.tipo) {
      case "mago":
        ataque = "magia";
        break;
      case "guerreiro":
        ataque = "espada";
        break;
      case "monge":
        ataque = "artes marciais";
        break;
      case "ninja":
        ataque = "shuriken";
        break;
      default:
        ataque = "um ataque desconhecido";
    }

    return `O ${this.tipo} atacou usando ${ataque}`;
  }
}

// Estrutura de repetição para executar o código em loop
while (true) {

  // Entrada do nome do herói
  let nome = prompt("Digite o nome do herói (ou digite 'sair' para encerrar):");
  if (nome === null || nome.toLowerCase() === "sair") {
    alert("Programa encerrado.");
    break;
  }

  // Entrada da idade do herói
  let idade = prompt("Digite a idade do herói (ou digite 'sair' para encerrar):");
  if (idade === null || idade.toLowerCase() === "sair") {
    alert("Programa encerrado.");
    break;
  }

  // Entrada do tipo (classe) do herói
  let tipo = prompt("Digite o tipo do herói (mago, guerreiro, monge ou ninja):");
  if (tipo === null || tipo.toLowerCase() === "sair") {
    alert("Programa encerrado.");
    break;
  }

  // Criação do herói
  const heroi = new Heroi(nome, idade, tipo);

  // Saídas
  console.log(heroi.atacar());
  alert(heroi.atacar());
}