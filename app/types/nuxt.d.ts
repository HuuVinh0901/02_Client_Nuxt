declare module '#app' {
  interface RuntimeNuxtHooks {
    'runtimeConfig': {
      public: {
        apiBase: string;
        appSecretKey?: string;
        imageStorage?: string;
      };
      sanctum: {
        baseUrl: string;
        mode: string;
        token: {
          name: string;
          type: string;
        };
        redirects: boolean;
        endpoints: {
          login: string;
          logout: string;
          user: string;
        };
      };
    };
  }
}