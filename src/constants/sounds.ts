import { env } from '@/env'

const sound = (name: string, file: string) => ({
  name,
  url: `${env.AUDIO_BASE_URL}/${file}`,
})

export const SOUNDS = {
  brown_noise: sound('ruído marrom', 'brown-noise.mp3'),
  womb: sound('útero materno', 'womb.mp3'),
  // white_noise: sound('ruído branco', 'white-noise.mp3'),
  // rain: sound('chuva', 'rain.mp3'),
  // fan: sound('ventilador', 'fan.mp3'),
  // hair_dryer: sound('secador', 'hair-dryer.mp3'),
  // heartbeat: sound('batimentos cardíacos', 'heartbeat.mp3'),
  // ocean: sound('oceano', 'ocean.mp3'),
  // forest: sound('floresta', 'forest.mp3'),
  // waterfall: sound('cachoeira', 'waterfall.mp3'),
  // storm: sound('tempestade', 'storm.mp3'),
} as const
