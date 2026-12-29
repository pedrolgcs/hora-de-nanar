import Alexa, { type RequestHandler } from 'ask-sdk-core';

import { SOUNDS } from '@/constants/sounds';

const formatter = new Intl.ListFormat('pt-BR', { type: 'conjunction' });

export const ListSoundsIntentHandler: RequestHandler = {
  canHandle: ({ requestEnvelope }) =>
    Alexa.getRequestType(requestEnvelope) === 'IntentRequest' &&
    Alexa.getIntentName(requestEnvelope) === 'ListSoundsIntent',

  handle: ({ responseBuilder }) => {
    const names = formatter.format(Object.values(SOUNDS).map((s) => s.name));

    return responseBuilder
      .speak(`Temos ${names}. Qual você gostaria de ouvir?`)
      .reprompt('Qual som você gostaria de ouvir?')
      .getResponse();
  },
};