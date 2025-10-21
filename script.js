document.getElementById("iniciarQuiz").addEventListener("click", () => {
 const inputNome = document.getElementById("nomeUsuario");
 const nome = inputNome.value.trim(); 

  if (!nome) {
    alert("Por favor, digite seu nome antes de iniciar o quiz!");
    inputNome.focus();
    return; 
  }
  iniciarQuiz(nome);
});

function iniciarQuiz(nome){
  // Respostas corretas na ordem das perguntas 
  const respostasCorretas = [
    "CPU",
    "Controlar o fluxo de instruções e sinais",
    "Memória de acesso rápido e temporário",
    "Arithmetic and Logic Unit",
    "Um identificador único de um dispositivo na rede",
    "Roteador",
    "Traduzir nomes de domínio em endereços IP",
    "Conecta computadores e gerencia o tráfego entre eles",
    "Um espaço para armazenar valores que podem mudar",
    "Um conjunto de instruções para resolver um problema",
    "Executa ações com base em uma condição",
    "Um comando que executa ações repetidamente",
    "Define o conteúdo e a estrutura",
    "Para aplicar estilos e design à página",
    "Interatividade e dinamismo",
    "Hyper Text Transfer Protocol"
  ];

  // Pega todos os elementos .quiz, mas filtra só os que têm .btn, pegando somente blocos de perguntas
  const todosQuiz = Array.from(document.querySelectorAll(".quiz"));
  const blocosPergunta = todosQuiz.filter(q => q.querySelectorAll(".btn").length > 0);

  let pontuacao = 0; // contador de acertos

  // desabilita todos os botões exceto os do primeiro bloco, para que seja feito na ordem correta
  blocosPergunta.forEach((bloco, i) => {
    const botoes = Array.from(bloco.querySelectorAll(".btn"));
    if (i === 0) {
      botoes.forEach(b => { b.disabled = false; b.style.pointerEvents = "auto"; });
    } else {
      botoes.forEach(b => {
        b.disabled = true;
        b.style.pointerEvents = "none";
        b.style.opacity = "0.95";
      });
    }

    // Para cada botão do bloco adiciona o listener
    botoes.forEach(botao => {
      botao.addEventListener("click", () => {
        // Se por algum motivo o botão já estiver disabled, sai
        if (botao.disabled) return;

        // trava os botões deste bloco para evitar mais de um clique 
        botoes.forEach(b => {
          b.disabled = true;
          b.style.pointerEvents = "none";
        });

        const textoClicado = botao.innerText.trim();
        const correta = respostasCorretas[i];

        // Função que aplica estilo inline para alternativa errada ou certa
        const aplicarCorCorreta = (element) => {
          element.style.backgroundColor = "#A4E8A4"; // verde claro
          element.style.borderColor = "#5EB85E";
          element.style.color = "#1C381C";
          element.style.boxShadow = "0 4px 8px rgba(0,0,0,0.04)";
        };
        const aplicarCorErrada = (element) => {
          element.style.backgroundColor = "#F8A4A4"; // vermelho claro
          element.style.borderColor = "#D35D5D";
          element.style.color = "#4A1C1C";
          element.style.boxShadow = "0 4px 8px rgba(0,0,0,0.04)";
        };

        if (textoClicado === correta) { // lógica das cores certo/errado ao selecionar o botão
          aplicarCorCorreta(botao);
          pontuacao++; // soma 1 se acertar
        } else {
          aplicarCorErrada(botao);
          // marca visualmente qual era a certa
          botoes.forEach(b => {
            if (b.innerText.trim() === correta) {
              aplicarCorCorreta(b);
            }
          });
        }

        // Ativa o próximo bloco
        if (i + 1 < blocosPergunta.length) {
          const proximo = blocosPergunta[i + 1];
          const botoesProx = Array.from(proximo.querySelectorAll(".btn"));
          botoesProx.forEach(b => {
            b.disabled = false;
            b.style.pointerEvents = "auto";
            // destaque leve para mostrar que ficou ativo
            b.style.transition = "all 0.18s ease";
            b.style.transform = "translateY(0)";
          });
          // rola a página para a próxima questão
          proximo.scrollIntoView({ behavior: "smooth", block: "center" });
        } else {
          // Na última questão respondida, a função mostra o gráfico de acertos e erros
          const total = respostasCorretas.length;
          const erros = total - pontuacao;
          const percentual = ((pontuacao / total) * 100).toFixed(1);

          // onde aparece o grafico com a porcentagem de acertos e erros:
          let mensagemDesempenho = "";
           if (percentual >= 80) {
             mensagemDesempenho = "Excelente! 🏆";
            } else if (percentual >= 50) {
              mensagemDesempenho = "Bom desempenho 👍";
               } else {
                mensagemDesempenho = "Precisa melhorar 😕";
              }

               const containerResultado = document.getElementById("resultado");
               containerResultado.style.display = "block";
               containerResultado.scrollIntoView({ behavior: "smooth", block: "center" });
               
                   containerResultado.innerHTML = `
                   <canvas id="grafico" width="300" height="300"></canvas>
                   <p style="font-size: 1.2em; margin-top: 15px; text-align: center;">
                   <strong>${mensagemDesempenho}</strong>
                   </p>
                   `;
          const ctx = document.getElementById('grafico').getContext('2d');
          new Chart(ctx, {
            type: 'pie',
            data: {
              labels: ['Acertos', 'Erros'],
              datasets: [{
                label: 'Resultado',
                data: [pontuacao, erros],
                backgroundColor: ['#4CAF50', '#F44336'],
                borderColor: ['#388E3C', '#D32F2F'],
                borderWidth: 1
              }]
            },
            options: {
              responsive: true,
              plugins: {
                legend: {
                  position: 'bottom'
                },
                title: {
                  display: true,
                  text: `${nome}, você acertou ${pontuacao} de ${total} perguntas (${percentual}% de aproveitamento)`
                  
                }
                
              }
            }
          });
        }
      });
    });
  });
}              