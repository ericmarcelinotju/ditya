export interface Config {
  baseUrl: string;
  appVersion: string;
  authName: string;
  mediaPath: string;
}

export interface ProcessVariables {
  BASE_URL?: string;
  AUTH_NAME?: string;
  MEDIA_PATH?: string;
}
