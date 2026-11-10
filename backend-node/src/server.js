import 'dotenv/config';
import pool from './config/database.js';
import { criarAplicacao } from './app.js';

// Carrega as variáveis locais do arquivo .env antes de abrir o pool MySQL.
const porta = Number(process.env.PORTA ?? 3001);
const aplicacao = await criarAplicacao({ pool });

// Inicia o servidor HTTP que disponibiliza os recursos dos casos de uso implementados.
// O callback sem parâmetros confirma que o servidor começou a escutar na porta configurada.
const servidor = aplicacao.listen(porta, () => {
  console.log(`API Central da Estampa disponível na porta ${porta}.`);
});

/**
 * Encerra o servidor HTTP e libera as conexões do pool MySQL ao receber um sinal do sistema.
 * @param {string} sinal Nome do sinal de encerramento, como SIGINT ou SIGTERM.
 * @returns {Promise<void>} A rotina aguarda o encerramento do servidor HTTP e finaliza o pool.
 * Requisitos: manutenção operacional, sem correspondência funcional direta com RF ou UC.
 */
async function encerrarServidor(sinal) {
  console.log(`Sinal ${sinal} recebido; encerrando a API.`);
  // Só fecha o pool depois que o servidor terminar de atender as conexões HTTP abertas.
  // @param {Error|undefined} erro Erro ocorrido ao fechar o servidor HTTP.
  servidor.close(async (erro) => {
    if (erro) {
      console.error('Falha ao encerrar as conexões HTTP:', erro);
      process.exitCode = 1;
    }

    await pool.end();
  });
}

// Registra encerramento gracioso para interrupção via teclado no desenvolvimento local.
// O callback encaminha o identificador do sinal recebido para a rotina de encerramento.
process.once('SIGINT', () => encerrarServidor('SIGINT'));
// Registra encerramento gracioso quando o ambiente operacional pede a parada do processo.
// O callback encaminha o identificador do sinal recebido para a mesma rotina de encerramento.
process.once('SIGTERM', () => encerrarServidor('SIGTERM'));
