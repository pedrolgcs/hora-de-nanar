import Alexa, { type RequestHandler } from 'ask-sdk-core'
import type { Slot } from 'ask-sdk-model'

import { SOUNDS } from '@/constants/sounds'

import { findSoundId, play } from '../utils/playback'

function resolveSlot(slot: Slot) {
  const match = slot.resolutions?.resolutionsPerAuthority?.find(
    (r) => r.status.code === 'ER_SUCCESS_MATCH',
  )?.values[0]?.value

  return (
    findSoundId(match?.id ?? '') ?? findSoundId(match?.name ?? slot.value ?? '')
  )
}

const HANDLER_NAME = 'PlaySoundIntent' as const

export const PlaySoundIntentHandler: RequestHandler = {
  canHandle: ({ requestEnvelope }) =>
    Alexa.getRequestType(requestEnvelope) === 'IntentRequest' &&
    Alexa.getIntentName(requestEnvelope) === HANDLER_NAME,

  handle: (input) => {
    const slot = Alexa.getSlot(input.requestEnvelope, 'sound')

    if (!slot?.value) {
      return input.responseBuilder
        .speak('Qual som você quer ouvir?')
        .reprompt('Você pode dizer: tocar útero materno.')
        .getResponse()
    }

    const id = resolveSlot(slot)

    if (!id) {
      const options = Object.values(SOUNDS)
        .slice(0, 3)
        .map((s) => s.name)
        .join(', ')
      return input.responseBuilder
        .speak(
          `Ainda não tenho esse som. Você pode escolher, por exemplo: ${options}. Qual prefere?`,
        )
        .reprompt('Qual som você quer ouvir?')
        .getResponse()
    }

    return play(input, id)
      .speak(`Claro! Vamos ouvir ${SOUNDS[id].name}.`)
      .getResponse()
  },
}
