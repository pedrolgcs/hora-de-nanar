import Alexa, { type RequestHandler } from 'ask-sdk-core'
import type { interfaces } from 'ask-sdk-model'

import { SOUNDS } from '@/constants/sounds'

import { buildToken, parseToken } from '../utils/playback'

export const AudioPlayerEventHandler: RequestHandler = {
  canHandle: ({ requestEnvelope }) =>
    Alexa.getRequestType(requestEnvelope).startsWith('AudioPlayer.'),

  handle: ({ requestEnvelope, responseBuilder }) => {
    const type = Alexa.getRequestType(requestEnvelope)

    if (type === 'AudioPlayer.PlaybackFailed') {
      const { error, token } =
        requestEnvelope.request as interfaces.audioplayer.PlaybackFailedRequest
      console.error('Falha na reprodução:', token, error)
    }

    if (type === 'AudioPlayer.PlaybackNearlyFinished') {
      const { token } =
        requestEnvelope.request as interfaces.audioplayer.PlaybackNearlyFinishedRequest
      const current = parseToken(token)

      if (current) {
        responseBuilder.addAudioPlayerPlayDirective(
          'ENQUEUE',
          SOUNDS[current.id].url,
          buildToken(current.id, current.count + 1),
          0,
          token,
        )
      }
    }

    return responseBuilder.getResponse()
  },
}

export const SystemExceptionHandler: RequestHandler = {
  canHandle: ({ requestEnvelope }) =>
    Alexa.getRequestType(requestEnvelope) === 'System.ExceptionEncountered',

  handle: ({ requestEnvelope, responseBuilder }) => {
    console.error(
      'Erro reportado pela Alexa:',
      JSON.stringify(requestEnvelope.request),
    )
    return responseBuilder.getResponse()
  },
}
