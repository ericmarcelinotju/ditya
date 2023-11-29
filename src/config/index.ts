import { Config, ProcessVariables } from './config.type';

export const config = getConfig(process.env as unknown as ProcessVariables);

export function getConfig(processVariables: ProcessVariables): Config {
  return {
    env: processVariables.NODE_ENV === 'prod' ? 'dev' : 'prod',
    appVersion: '0.0.0',
    baseUrl: processVariables.BASE_URL,
    authName: processVariables.AUTH_NAME,
    mediaPath: processVariables.MEDIA_PATH,
  };
}
