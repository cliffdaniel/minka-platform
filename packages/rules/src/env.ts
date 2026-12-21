/**
 * Every `RUNKAY_*` variable is read through `readEnv`, the one entry point for the platform's own
 * settings in the API, the web and the scripts. Only the `RUNKAY_*` name is read: the one-release
 * fallback to the previous names ended on December 20, 2026. No `process` here: mobile imports this
 * package too.
 */

export type Env = Record<string, string | undefined>;

export const ENV_PREFIX = 'RUNKAY_';

/** The raw value of `name`, exactly as the environment has it. */
export const readEnv = (env: Env, name: string): string | undefined => env[name];
