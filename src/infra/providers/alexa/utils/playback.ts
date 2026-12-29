import type { HandlerInput } from 'ask-sdk-core'

import { SOUNDS } from '@/constants/sounds'

export type SoundId = keyof typeof SOUNDS

export const isSoundId = (value: string): value is SoundId =>
  Object.hasOwn(SOUNDS, value)

const normalize = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim()

export function findSoundId(value: string): SoundId | undefined {
  return Object.keys(SOUNDS)
    .filter(isSoundId)
    .find(
      (id) => id === value || normalize(SOUNDS[id].name) === normalize(value),
    )
}

export const buildToken = (id: SoundId, count: number) => `${id}|${count}`

export function parseToken(token = '') {
  const [id = '', count] = token.split('|')
  return isSoundId(id) ? { id, count: Number(count) || 1 } : undefined
}

export function play(
  { responseBuilder }: HandlerInput,
  id: SoundId,
  token = buildToken(id, 1),
  offset = 0,
) {
  return responseBuilder
    .addAudioPlayerPlayDirective('REPLACE_ALL', SOUNDS[id].url, token, offset)
    .withShouldEndSession(true)
}
