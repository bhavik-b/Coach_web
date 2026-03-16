const ENV_KEYS = {
  VITE_CALENDLY_URL: 'VITE_CALENDLY_URL',
  VITE_PRODUCTION_URL: 'VITE_PRODUCTION_URL',
  VITE_STAGING_URL: 'VITE_STAGING_URL',
  VITE_DEVELOPMENT_URL: 'VITE_DEVELOPMENT_URL',
  VITE_ENV: 'VITE_ENV',
  VITE_API_BASE_URL: 'VITE_API_BASE_URL',
  VITE_GOOGLE_WEB_CLIENT_ID: 'VITE_GOOGLE_WEB_CLIENT_ID',
} as const

type EnvKey = keyof typeof ENV_KEYS

function getEnvFromImport(key: EnvKey): string | undefined {
  // import.meta.env access is kept centralized here
  return (import.meta.env as Record<string, string | undefined>)[key]
}

export function getEnv(key: EnvKey): string | undefined {
  const override = typeof window !== 'undefined' ? window.localStorage.getItem(key) : null
  if (override && override.trim() !== '') {
    return override
  }

  return getEnvFromImport(key)
}

export function getRequiredEnv(key: EnvKey): string {
  const value = getEnv(key)
  if (!value) {
    throw new Error(`Missing required env key: ${key}`)
  }
  return value
}

