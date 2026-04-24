export const siteConfig = {
  name: 'Mirai Design Studio',
  shortName: 'Mirai',
  description:
    'Mirai Design Studio designs and builds premium marketing websites for service businesses, startups, and agencies that need a sharper, more credible online presence.',
  defaultUrl: 'https://miraidesign.studio',
}

export function getSiteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL || siteConfig.defaultUrl
}
