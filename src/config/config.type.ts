export interface Config {
  baseUrl: string;
  appVersion: string;
}

export interface ProcessVariables {
  BASE_URL?: string;
  npm_package_version?: string;
}
