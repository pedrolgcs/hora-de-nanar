import type { ErrorHandler } from 'ask-sdk-core'

export const GenericErrorHandler: ErrorHandler = {
  canHandle: () => true,

  handle: ({ requestEnvelope, responseBuilder }, error) => {
    console.error('Erro ao processar a requisição:', error)

    const { type } = requestEnvelope.request

    if (type === 'LaunchRequest' || type === 'IntentRequest') {
      responseBuilder.speak('Desculpe, algo deu errado. Tente novamente.')
    }

    return responseBuilder.getResponse()
  },
}
