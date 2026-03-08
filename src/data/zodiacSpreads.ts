// Mapping from zodiac sign ID to spread_id in custom_spreads table

const zodiacSpreadMap: Record<string, string> = {
  aries: 'zodiac_aries',
  taurus: 'zodiac_taurus',
  gemini: 'zodiac_gemini',
  cancer: 'zodiac_cancer',
  leo: 'zodiac_leo',
  virgo: 'zodiac_virgo',
  libra: 'zodiac_libra',
  scorpio: 'zodiac_scorpio',
  sagittarius: 'zodiac_sagittarius',
  capricorn: 'zodiac_capricorn',
  aquarius: 'zodiac_aquarius',
  pisces: 'zodiac_pisces',
};

export function getZodiacSpreadId(signId: string): string {
  return zodiacSpreadMap[signId] || 'zodiac_aries';
}
