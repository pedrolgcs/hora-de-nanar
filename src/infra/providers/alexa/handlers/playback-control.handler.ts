import Alexa, { type HandlerInput, type RequestHandler } from 'ask-sdk-core'

import { parseToken, play } from '../utils/playback'

const isIntent = ({ requestEnvelope }: HandlerInput, ...names: string[]) =>
  Alexa.getRequestType(requestEnvelope) === 'IntentRequest' &&
  names.includes(Alexa.getIntentName(requestEnvelope))

export const StopIntentHandler: RequestHandler = {
  canHandle: (input) =>
    isIntent(input, 'AMAZON.StopIntent', 'AMAZON.CancelIntent'),

  handle: ({ responseBuilder }) =>
    responseBuilder
      .speak('Tudo bem! Até a próxima.')
      .addAudioPlayerStopDirective()
      .withShouldEndSession(true)
      .getResponse(),
}

export const PauseIntentHandler: RequestHandler = {
  canHandle: (input) => isIntent(input, 'AMAZON.PauseIntent'),

  handle: ({ responseBuilder }) =>
    responseBuilder
      .addAudioPlayerStopDirective()
      .withShouldEndSession(true)
      .getResponse(),
}

export const ResumeIntentHandler: RequestHandler = {
  canHandle: (input) => isIntent(input, 'AMAZON.ResumeIntent'),

  handle: (input) => {
    const player = input.requestEnvelope.context.AudioPlayer
    const current = parseToken(player?.token)

    if (!current) {
      return input.responseBuilder
        .speak('Não há nenhum som para continuar. Qual você quer ouvir?')
        .reprompt('Qual som você quer ouvir?')
        .getResponse()
    }

    return play(
      input,
      current.id,
      player?.token,
      player?.offsetInMilliseconds,
    ).getResponse()
  },
}
