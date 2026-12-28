import type { FastifyInstance } from 'fastify'

type FastifyErrorhandler = FastifyInstance['errorHandler']

export const errorhandler: FastifyErrorhandler = (rawError, _, reply) => {
  console.error(rawError)
  return reply.status(500).send(({rawError}))
}
