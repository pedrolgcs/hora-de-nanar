import type { FastifyInstance } from 'fastify'

import { alexaRoute } from './alexa'

import { healthCheck } from './health-check'

export async function routes(app: FastifyInstance) {
  // app
  healthCheck(app)

  // alexa
  app.register(alexaRoute)
}
