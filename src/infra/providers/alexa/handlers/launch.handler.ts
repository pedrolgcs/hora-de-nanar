import Alexa, { type RequestHandler } from 'ask-sdk-core'

export const LaunchRequestHandler: RequestHandler = {
  canHandle: ({ requestEnvelope }) =>
    Alexa.getRequestType(requestEnvelope) === 'LaunchRequest',

  handle: ({ responseBuilder }) =>
    responseBuilder
      .speak(
        'Olá! Bem-vindo ao Hora de Nanar. Qual som você gostaria de ouvir? Posso listar os sons disponíveis.',
      )
      .reprompt('Você pode dizer: quais sons estão disponíveis.')
      .getResponse(),
}
