export function tagHref(kind: string, value: string) {
  const key = kind === 'stage' ? 'stage' : kind;
  return `/search/?${key}=${encodeURIComponent(value)}`;
}
export const plain = (md: string) =>
  md.replace(/<[^>]+>/g, ' ').replace(/[#>*_|`\-\[\]()]/g, ' ').replace(/\s+/g, ' ').trim();
