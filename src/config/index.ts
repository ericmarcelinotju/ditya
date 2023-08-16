import { Config, ProcessVariables } from './config.type';

export const config = getConfig(process.env as unknown as ProcessVariables);

export function getConfig(processVariables: ProcessVariables): Config {
  return {
    baseUrl: processVariables.BASE_URL,
    appVersion: processVariables.npm_package_version,
  };
}
