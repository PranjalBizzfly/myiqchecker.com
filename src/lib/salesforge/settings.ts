/**
 * The one Salesforge settings reader. This site has no admin area or settings store, so every
 * value comes from env vars. Nothing else reads SALESFORGE_* env vars directly.
 */
export type ListenerSettings = { url?: string; secret?: string; token?: string };
export type SalesforgeSettings = {
  listeners: Record<string, ListenerSettings>; // "default" plus one key per route
  defaultCountryCode?: string;
  disabledForms?: string[];
  routeOverrides?: Record<string, string>;
};

const val = (env: Record<string, string | undefined>, k: string) => env[k]?.trim() || undefined;

export function getSalesforgeSettings(env: Record<string, string | undefined> = process.env, routes: string[] = []): SalesforgeSettings {
  const listener = (suffix: string): ListenerSettings => ({
    url: val(env, `SALESFORGE_INBOUND_URL${suffix}`),
    secret: val(env, `SALESFORGE_INBOUND_SECRET${suffix}`),
    token: val(env, `SALESFORGE_INBOUND_TOKEN${suffix}`),
  });
  const listeners: Record<string, ListenerSettings> = { default: listener("") };
  for (const r of routes) listeners[r] = listener(`_${r}`);
  return { listeners, defaultCountryCode: val(env, "SALESFORGE_DEFAULT_COUNTRY_CODE") };
}
