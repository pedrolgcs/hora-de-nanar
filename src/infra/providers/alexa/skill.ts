import Alexa from 'ask-sdk-core'

import { env } from '@/env'

import {
  AudioPlayerEventHandler,
  SystemExceptionHandler,
} from './handlers/audio-player.handler'
import { GenericErrorHandler } from './handlers/error.handler'
import { LaunchRequestHandler } from './handlers/launch.handler'
import { ListSoundsIntentHandler } from './handlers/list-sounds.handler'
import { PlaySoundIntentHandler } from './handlers/play-sound.handler'
import {
  PauseIntentHandler,
  ResumeIntentHandler,
  StopIntentHandler,
} from './handlers/playback-control.handler'
import { SessionEndedRequestHandler } from './handlers/session-ended.handler'

export const skill = Alexa.SkillBuilders.custom()
  .withSkillId(env.ALEXA_SKILL_ID)
  .addRequestHandlers(
    LaunchRequestHandler,
    ListSoundsIntentHandler,
    PlaySoundIntentHandler,
    StopIntentHandler,
    PauseIntentHandler,
    ResumeIntentHandler,
    AudioPlayerEventHandler,
    SystemExceptionHandler,
    SessionEndedRequestHandler,
  )
  .addErrorHandlers(GenericErrorHandler)
  .create()
