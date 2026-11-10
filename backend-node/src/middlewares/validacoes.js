import { ErroHttp } from './erros.js';

/**
 * Converte e valida um identificador recebido pela API como inteiro positivo seguro.
 * @param {string|number} valor Valor recebido em parâmetro de rota, consulta ou formulário.
 * @param {string} campo Nome do campo usado para explicar erros de entrada.
 * @returns {number} Identificador convertido para número inteiro seguro.
 * Requisitos: UC-01, UC-02, UC-03, UC-04, UC-05 e UC-08, conforme o identificador validado.
 */
export function converterIdPositivo(valor, campo) {
  const texto = typeof valor === 'number' ? String(valor) : valor;

  // Recusa valores vazios, decimais, negativos e com formato diferente de inteiro positivo.
  if (typeof texto !== 'string' || !/^[1-9]\d*$/.test(texto)) {
    throw new ErroHttp(400, `O campo ${campo} deve ser um número inteiro positivo.`);
  }

  const numero = Number(texto);

  // Impede perda de precisão antes de usar o identificador em consulta parametrizada MySQL.
  if (!Number.isSafeInteger(numero)) {
    throw new ErroHttp(400, `O campo ${campo} está fora do intervalo permitido.`);
  }

  return numero;
}

/**
 * Valida e normaliza texto de entrada conforme obrigatoriedade e tamanho da coluna VARCHAR.
 * @param {unknown} valor Valor recebido no corpo ou na consulta HTTP.
 * @param {string} campo Nome lógico do campo para a mensagem de validação.
 * @param {number} limite Número máximo de caracteres aceito pela coluna física.
 * @param {boolean} obrigatorio Indica se ausência ou texto vazio deve ser rejeitado.
 * @returns {string|null} Texto sem espaços externos, ou null para valor opcional vazio.
 * Requisitos: RF.05/UC-05 para orçamento, UC-08/RF.08 para filtros e UC-03/RF.03 para contato.
 */
export function validarTexto(valor, campo, limite, obrigatorio = false) {
  // Mantém a distinção entre campo opcional ausente e campo obrigatório ausente.
  if (valor === undefined || valor === null) {
    if (obrigatorio) {
      throw new ErroHttp(400, `O campo ${campo} é obrigatório.`);
    }

    return null;
  }

  // Garante que não se grave no MySQL um valor com tipo ou comprimento incompatível.
  if (typeof valor !== 'string') {
    throw new ErroHttp(400, `O campo ${campo} deve ser um texto.`);
  }

  const texto = valor.trim();

  if (obrigatorio && texto.length === 0) {
    throw new ErroHttp(400, `O campo ${campo} é obrigatório.`);
  }

  if (texto.length > limite) {
    throw new ErroHttp(400, `O campo ${campo} aceita no máximo ${limite} caracteres.`);
  }

  return texto || null;
}

/**
 * Valida texto opcional destinado às colunas TEXT de solicitação e personalização.
 * @param {unknown} valor Conteúdo enviado pelo cliente, ou campo ausente.
 * @param {string} campo Nome lógico do campo para a mensagem de validação.
 * @returns {string|null} Texto sem espaços externos ou null quando vazio.
 * Requisito: RF.05/UC-05, tabelas solicitacoes_orcamento e itens_orcamento.
 */
export function validarObservacao(valor, campo) {
  if (valor === undefined || valor === null || valor === '') {
    return null;
  }

  if (typeof valor !== 'string') {
    throw new ErroHttp(400, `O campo ${campo} deve ser um texto.`);
  }

  return valor.trim() || null;
}
