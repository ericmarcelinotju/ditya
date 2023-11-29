export interface Config {
  env: 'dev' | 'prod';
  baseUrl: string;
  appVersion: string;
  authName: string;
  mediaPath: string;
}

export interface ProcessVariables {
  NODE_ENV?: string;
  BASE_URL?: string;
  AUTH_NAME?: string;
  MEDIA_PATH?: string;
}
