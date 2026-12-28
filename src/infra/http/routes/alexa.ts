import { skill } from '@/infra/providers/alexa/skill';
import adapter from 'ask-sdk-express-adapter';

import type { FastifyPluginAsync } from 'fastify';

const signatureVerifier = new adapter.SkillRequestSignatureVerifier();

const timestampVerifier = new adapter.TimestampVerifier();

export const alexaRoute: FastifyPluginAsync = async (app) => {
  app.removeContentTypeParser('application/json');

  app.addContentTypeParser('application/json', { parseAs: 'string' }, (_req, body, done) =>
    done(null, body),
  );

  app.post<{ Body: string }>('/alexa', async (request, reply) => {
    try {
      await signatureVerifier.verify(request.body, request.headers);

      await timestampVerifier.verify(request.body);
    } catch (error) {
      request.log.warn({ err: error }, 'Requisição rejeitada na verificação');
      return reply.code(400).send({ error: 'Requisição inválida' });
    }

    const envelope = JSON.parse(request.body);
  
    request.log.info(
      { type: envelope.request?.type, intent: envelope.request?.intent?.name },
      'Requisição da Alexa',
    );

    return skill.invoke(envelope);
  });
};