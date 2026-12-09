export const addImageVersion = (url: string, version = '2'): string => {
  if (!url) return url;

  try {
    const origin = typeof window !== 'undefined'
      ? window.location.origin
      : 'https://dinqethiopiatourandevent.com';
    const parsed = new URL(url, origin);
    parsed.searchParams.set('v', version);
    return parsed.href;
  } catch {
    const separator = url.includes('?') ? '&' : '?';
    return `${url}${separator}v=${encodeURIComponent(version)}`;
  }
};
