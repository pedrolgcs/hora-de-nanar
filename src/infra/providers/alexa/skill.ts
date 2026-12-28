import Alexa from 'ask-sdk-core';
import { env } from '@/env';
import { LaunchRequestHandler } from './handlers/launch.handler';
import { SessionEndedRequestHandler } from './handlers/session-ended.handler';
import { GenericErrorHandler } from './handlers/error.handler';

export const skill = Alexa.SkillBuilders.custom()
  .withSkillId(env.ALEXA_SKILL_ID)
  .addRequestHandlers(LaunchRequestHandler, SessionEndedRequestHandler)
  .addErrorHandlers(GenericErrorHandler)
  .create();
