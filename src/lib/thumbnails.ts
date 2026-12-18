import type { ImageMetadata } from 'astro';

// Chart image thumbnails for post cards.
// Existing posts use the explicit map below. New posts (including Teardowns)
// need no map entry: save the image as src/assets/images/<post-slug>.png.
const images = import.meta.glob<{ default: ImageMetadata }>('../assets/images/*.png', { eager: true });

const legacyMap: Record<string, string> = {
  'probability-theory-foundations':      'a0-probability',
  'central-limit-theorem':               'a1-clt',
  'probability-distributions-explained': 'a2-distributions',
  'sampling-and-bias':                   'a3-sampling',
  'variance-and-standard-deviation':     'a4-variance',
  'confidence-intervals-explained':      'a5-confidence-intervals',
  'bias-variance-tradeoff':              'a6-bias-variance',
  't-test-explained':                    'b1-ttest',
  'decision-trees-explained':            'c1-decision-trees',
  'b0-hypothesis-testing-logic':         'b0-hypothesis-testing',
  'pvalues-explained':                   'b5-pvalues',
  'anova-explained':                     'b2-anova',
  'statistical-power-explained':         'b4-power',
  'chisquare-explained':                 'b3-chisquare',
  'ab-testing-explained':                'b8-abtesting',
  'survival-curves-saas':                'd4-survival-curves',
  'bayesian-ab-testing':                 'd9-bayesian-ab',
  'measuring-program-impact':            'd10-program-impact',
};

export function getThumbnail(slug: string): ImageMetadata | undefined {
  const name = legacyMap[slug] ?? slug;
  return images[`../assets/images/${name}.png`]?.default;
}
