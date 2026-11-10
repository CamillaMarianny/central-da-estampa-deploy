/**
 * Representa um erro esperado da API com código HTTP e mensagem apropriados ao cliente.
 * @param {number} status Código HTTP a ser devolvido pelo middleware de erros.
 * @param {string} mensagem Descrição em português da validação ou recurso que falhou.
 * @returns {ErroHttp} Instância de erro lançada por validadores e controllers.
 * Utilizado transversalmente pelos UC implementados; não representa um RF/UC isolado.
 */
export class ErroHttp extends Error {
  /**
   * Inicializa o erro de API preservando a mensagem nativa de Error.
   * @param {number} status Código HTTP associado à falha.
   * @param {string} mensagem Explicação da falha para a resposta JSON.
   * @returns {void} O construtor configura a instância e não retorna valor.
   * Requisito: infraestrutura compartilhada, sem associação funcional direta a RF ou UC.
   */
  constructor(status, mensagem) {
    super(mensagem);
    this.name = 'ErroHttp';
    this.status = status;
  }
}

/**
 * Adapta um controller assíncrono ao encaminhamento de erros do Express.
 * @param {Function} funcao Controller que recebe req, res e next.
 * @returns {Function} Handler que encaminha rejeições assíncronas para next.
 * Requisitos: infraestrutura compartilhada pelos controllers de UC-01 a UC-06 e UC-08 a UC-10.
 */
export function tratarAssincrono(funcao) {
  /**
   * Executa o controller e transfere falhas de Promise à cadeia de middlewares.
   * @param {import('express').Request} req Requisição HTTP recebida.
   * @param {import('express').Response} res Resposta HTTP a ser preenchida pelo controller.
   * @param {import('express').NextFunction} next Próximo middleware, usado para propagar erros.
   * @returns {Promise<unknown>} Promise retornada pelo controller já conectada ao tratamento de erros.
   * Requisitos: infraestrutura compartilhada pelos casos de uso servidos pela API.
   */
  return function executarController(req, res, next) {
    return Promise.resolve(funcao(req, res, next)).catch(next);
  };
}

/**
 * Converte exceções e erros de upload em respostas JSON com status HTTP apropriado.
 * @param {Error & {status?: number, code?: string}} erro Erro gerado por validação, Multer ou serviço.
 * @param {import('express').Request} req Requisição que originou o erro.
 * @param {import('express').Response} res Resposta HTTP a enviar ao cliente.
 * @param {import('express').NextFunction} next Próximo middleware, para erros após o envio da resposta.
 * @returns {import('express').Response|void} Resposta JSON, ou delegação quando cabeçalhos já foram enviados.
 * Aplicado transversalmente aos endpoints; uploads correspondem ao UC-10 (RF.10).
 */
export function tratarErroApi(erro, req, res, next) {
  // Delega erros ao Express quando uma resposta já começou e não pode ser substituída.
  if (res.headersSent) {
    return next(erro);
  }

  // Traduz limites do Multer em status de tamanho excedido ou formulário inválido.
  const erroUpload = erro.name === 'MulterError';
  const status = erroUpload
    ? erro.code === 'LIMIT_FILE_SIZE'
      ? 413
      : 400
    : Number.isInteger(erro.status)
      ? erro.status
      : 500;
  const mensagem = erroUpload
    ? erro.code === 'LIMIT_FILE_SIZE'
      ? 'A imagem excede o tamanho máximo permitido.'
      : 'Os anexos excedem os limites permitidos para o orçamento.'
    : status >= 500
      ? 'Não foi possível concluir a operação.'
      : erro.message;

  // Registra detalhes internos somente no servidor e evita expor exceções ao consumidor.
  if (status >= 500) {
    console.error('Falha na API da Central da Estampa:', erro);
  }

  return res.status(status).json({ erro: mensagem });
}
