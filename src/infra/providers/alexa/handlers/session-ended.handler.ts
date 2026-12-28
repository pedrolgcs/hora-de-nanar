import Alexa, { type RequestHandler } from 'ask-sdk-core';

export const SessionEndedRequestHandler: RequestHandler = {
  canHandle: ({ requestEnvelope }) =>
    Alexa.getRequestType(requestEnvelope) === 'SessionEndedRequest',

  // A Alexa não aceita fala em resposta a este request.
  handle: ({ responseBuilder }) => responseBuilder.getResponse(),
};