import { join } from 'node:path';

import Fastify from 'fastify';

import fastifyStatic from '@fastify/static';

import { routes } from './routes';
import { errorhandler } from './error-handler';

export function buildApp() {
  const app = Fastify();

  app.register(fastifyStatic, {
    root: join(process.cwd(), 'public', 'audio'),
    prefix: '/audio/',
  });

  app.register(routes);

  app.setErrorHandler(errorhandler)

  return app;
}