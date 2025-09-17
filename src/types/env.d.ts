declare namespace NodeJS {
  interface ProcessEnv {
    NODE_ENV: "development" | "production";
    APP_NAME?: string;
    BASE_URL: string;
    EMAIL_HOST: string;
    EMAIL_PASSWORD: string;
    EMAIL_USER: string;
    PORT: string;
  }
}
