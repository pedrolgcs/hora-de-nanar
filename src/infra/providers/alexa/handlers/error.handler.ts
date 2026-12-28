import type { ErrorHandler } from 'ask-sdk-core';

export const GenericErrorHandler: ErrorHandler = {
  canHandle: () => true,

  handle: ({ responseBuilder }, error) => {
    console.error('Erro ao processar a requisição:', error);
  
    return responseBuilder
      .speak('Desculpe, algo deu errado. Tente novamente.')
      .getResponse();
  },
};