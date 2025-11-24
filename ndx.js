// MUDE AQUI O NOME DO PROFESSOR
    const nomeProfessor = "Felipe";

    document.addEventListener("DOMContentLoaded", () => {
      document.body.innerHTML = document.body.innerHTML.replace(/\[NOME\]/g, nomeProfessor);
    });

    function aceitar() {
      document.getElementById("inicio").classList.add("hidden");
      document.getElementById("convite").classList.remove("hidden");
    }

    function recusar() {
      document.getElementById("inicio").classList.add("hidden");
      document.getElementById("falha").classList.remove("hidden");

      let tempo = 3;
      const timerEl = document.getElementById("timer");
      const intervalo = setInterval(() => {
        tempo--;
        timerEl.textContent = tempo;
        if (tempo <= 0) {
          clearInterval(intervalo);
          document.getElementById("falha").classList.add("hidden");
          document.getElementById("convite").classList.remove("hidden");
        }
      }, 1000);
    }

    function trollar() {
      alert("😂 NÃO TEM COMO RECUSAR, TROUXA! Aceitando por você...");
      aceitoFinal();
    }

    function aceitoFinal() {
      document.getElementById("convite").classList.add("hidden");
      document.getElementById("aceito").classList.remove("hidden");
    }
