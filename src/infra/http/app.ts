import { join } from 'node:path'

import fastifyStatic from '@fastify/static'
import Fastify from 'fastify'

import { errorhandler } from './error-handler'
import { routes } from './routes'

export function buildApp() {
  const app = Fastify()

  app.register(fastifyStatic, {
    root: join(process.cwd(), 'public', 'audio'),
    prefix: '/audio/',
  })

  app.register(routes)

  app.setErrorHandler(errorhandler)

  return app
}
