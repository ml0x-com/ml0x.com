(function (global) {
  'use strict';

  var SUPPORT_EMAIL = 'support@zovo.one';
  var SUBMIT_ENDPOINT = 'https://fleet-lead-capture.lipmichal.workers.dev/api/submit-listing';
  var SITE_DOMAIN = 'ml0x.com';

  var CATEGORIES = [
    'GPU cloud providers',
    'Inference APIs',
    'Fine-tuning platforms',
    'Evaluation and observability',
    'AI coding tools',
    'Vector and data infra'
  ];

  function buildMailto(tier) {
    var subject = '[' + SITE_DOMAIN + ' Listing - ' + tier.label + '] Request Stripe checkout link';
    var body = [
      'Hi Michael,',
      '',
      'I would like to purchase the ' + tier.label + ' (' + tier.priceText + ') on ' + SITE_DOMAIN + '.',
      '',
      'Tool name - ',
      'Live URL - ',
      'Category - ',
      '',
      'Please send the Stripe checkout link or confirm placement.'
    ].join('\n');
    return 'mailto:' + SUPPORT_EMAIL +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);
  }

  var TIERS = {
    listing: {
      id: 'listing',
      label: 'Standard listing',
      price: 15,
      billing: 'One-time',
      priceText: '$15 once',
      placement: 'Directory listing with description, category tag, and direct outbound link',
      stripeUrl: 'https://buy.stripe.com/14AbJ20g2a3S2BD8QR43T2c',
      ctaLabel: 'Pay $15 once via Stripe'
    },
    featured: {
      id: 'featured',
      label: 'Featured slot',
      price: 49,
      billing: 'Monthly',
      priceText: '$49/mo',
      placement: 'Dedicated Featured slot at the top of your category page (1 slot per category)',
      stripeUrl: 'https://buy.stripe.com/aFaeVe0g2focccdgjj43T2d',
      ctaLabel: 'Claim Featured, $49/mo'
    },
    spotlight: {
      id: 'spotlight',
      label: 'Spotlight',
      price: 149,
      billing: 'Monthly',
      priceText: '$149/mo',
      placement: 'Top Spotlight placement on the main tools hub (capped at 3 active slots)',
      stripeUrl: 'https://buy.stripe.com/28E5kE8My3Fugst6IJ43T2e',
      ctaLabel: 'Reserve Spotlight, $149/mo'
    }
  };

  function getCheckoutHref(tierId) {
    var tier = TIERS[tierId] || TIERS.listing;
    if (tier.stripeUrl && /^https:\/\/buy\.stripe\.com\//.test(tier.stripeUrl)) {
      return tier.stripeUrl;
    }
    return buildMailto(tier);
  }

  global.ML0X_LISTING_OFFERS = {
    site: SITE_DOMAIN,
    supportEmail: SUPPORT_EMAIL,
    endpoint: SUBMIT_ENDPOINT,
    categories: CATEGORIES,
    tiers: TIERS,
    getCheckoutHref: getCheckoutHref
  };
})(window);
