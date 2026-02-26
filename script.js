// 1. Definição da Classe
class Voo {
    constructor(codigo, origem, destino, horario) {
        // Atributos: usam o 'this' para guardar os valores dentro do objeto
        this.codigo = codigo;
        this.origem = origem;
        this.destino = destino;
        this.horario = horario;
        this.status = "No Pátio"; // Status inicial padrão
    }

    // Método para atualizar o que o usuário vê na tela (DOM)
    atualizarStatus() {
        document.getElementById("display-codigo").innerText = this.codigo;
        document.getElementById("display-rota").innerText = `${this.origem} -> ${this.destino}`;
        document.getElementById("display-horario").innerText = this.horario;
        
        const spanStatus = document.getElementById("display-status");
        spanStatus.innerText = this.status;

        // Muda a cor do texto dependendo do status
        spanStatus.style.color = (this.status === "Em Voo") ? "green" : "red";
    }

    decolar() {
        if (this.status === "No Pátio") {
            this.status = "Em Voo";
            document.getElementById("aviao").classList.add("voando"); // Move o avião para cima
            this.atualizarStatus(); // Chama o método para atualizar a tela
        } else {
            alert("O avião já está voando!");
        }
    }

    pousar() {
        if (this.status === "Em Voo") {
            this.status = "No Pátio";
            document.getElementById("aviao").classList.remove("voando"); // Traz o avião para baixo
            this.atualizarStatus();
        } else {
            alert("O avião já está no chão!");
        }
    }
}

// 2. Instanciando (criando) o objeto real
const meuVoo = new Voo("AD123", "São Paulo", "Rio de Janeiro", "14:30");

// 3. Exibir os dados iniciais assim que a página carregar
meuVoo.atualizarStatus();

