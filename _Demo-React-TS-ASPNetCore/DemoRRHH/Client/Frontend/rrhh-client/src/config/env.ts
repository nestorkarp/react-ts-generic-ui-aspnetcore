
const getRequiredEnvVar = (key: keyof ImportMetaEnv): string => {
  const value = import.meta.env[key];
  if (!value) {
    throw new Error(`Falta la variable de entorno obligatoria: ${key}`);
  }
  return value;
};


export const ENV = {
  API_BASE_URL: getRequiredEnvVar('VITE_API_BASE_URL'),
  API_TIMEOUT: Number(import.meta.env.VITE_API_TIMEOUT),
} as const;