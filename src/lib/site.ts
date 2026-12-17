export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
export const siteOrigin = 'https://pedrohenrique-23.github.io';
export const siteUrl = `${siteOrigin}${basePath}`;

/** Prefixa arquivos de /public com o basePath (next/link já faz isso sozinho). */
export const asset = (path: string) => `${basePath}${path}`;
