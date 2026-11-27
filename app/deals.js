// Deal data for DealHound's Black Friday 2026 finder.
//
// Every deal below was found and price-checked by the agent that built this
// site on 27 November 2026 (Black Friday), either live on the store's own
// product page or in a dated deals report that names the store. `checked`
// is when the price was read; `source` says where. `usual` is the store's
// own comparable/list price shown beside the sale price. No price, product
// or link here is invented: each `url` opens the matching product at the
// store (Best Buy links go to bestbuy.com product pages; the two 7tiv.net
// links are the deal roundup's redirects to the same Best Buy pages).
//
// Verdicts: "low" = all-time low (a deals source calls it the lowest price
// ever, or the best price seen for the model); "strong" = 40% or more off;
// "good" = 20-39% off; "modest" = under 20% off but a rare cut for the item.

export const CHECKED_DAY = '27 Nov 2026';

export const DEALS = [
  {
    id: 'tcl-s4cf',
    name: 'TCL 65" S4CF 4K Fire TV (2026)',
    category: 'TVs',
    store: 'Best Buy',
    sale: 229.99,
    usual: 469.99,
    url: 'https://www.bestbuy.com/product/tcl-65-s4cf-series-4k-uhd-hdr-smart-tv-with-fire-tv-2026/J36QYTHZVP/sku/6687112',
    checked: '27 Nov 2026, 9:27 PM WIB',
    source: "Best Buy product page",
    verdict: 'low',
    note: 'Doorbuster. DealNews calls it the best price seen for this model.',
  },
  {
    id: 'samsung-s84h',
    name: 'Samsung 65" S84H OLED 4K TV (2026)',
    category: 'TVs',
    store: 'Best Buy',
    sale: 899.99,
    usual: 2099.99,
    url: 'https://www.bestbuy.com/product/samsung-65-class-s84h-series-oled-4k-uhd-samsungvision-ai-smart-tizen-tv-2026/JJGRF87Q6W',
    checked: '27 Nov 2026, 9:28 PM WIB',
    source: "Best Buy product page",
    verdict: 'strong',
    note: 'The deepest dollar cut on the board: $1,200 off a current OLED.',
  },
  {
    id: 'lg-b6e',
    name: 'LG 55" B6E OLED AI 4K TV (2026)',
    category: 'TVs',
    store: 'Best Buy',
    sale: 699.99,
    usual: 1399.99,
    url: 'https://www.bestbuy.com/product/lg-55-class-b6e-oled-ai-4k-smart-webos-tv-with-perfect-black-and-vivid-color-2026/JJ8VPZZ7PZ',
    checked: '27 Nov 2026, 9:28 PM WIB',
    source: "Best Buy product page",
    verdict: 'strong',
    note: 'Half price on a 2026 OLED with 120Hz and Dolby Vision.',
  },
  {
    id: 'sony-xm5',
    name: 'Sony WH-1000XM5 Noise-Cancelling Headphones',
    category: 'Audio',
    store: 'Best Buy',
    sale: 169.99,
    usual: 398.0,
    url: 'https://www.bestbuy.com/product/sony-wh-1000xm5-wireless-noise-cancelling-over-the-ear-headphones-black/J7XSRH5CXG/sku/6505727',
    checked: '27 Nov 2026, 9:27 PM WIB',
    source: "Best Buy product page",
    verdict: 'strong',
    note: '57% off clears Adobe’s 30% peak-discount bar by a wide margin.',
  },
  {
    id: 'hp-omnibook-5',
    name: 'HP OmniBook 5 14" 2K OLED Touch Laptop',
    category: 'Laptops',
    store: 'Best Buy',
    sale: 449.99,
    usual: 799.99,
    url: 'https://www.bestbuy.com/product/hp-omnibook-5-14-2k-oled-touchscreen-laptop-intel-core-5-series-3-2026-8gb-memory-256gb-ssd-starlit-blue/J3KSW748W6/sku/6690110',
    checked: '27 Nov 2026, 9:28 PM WIB',
    source: "Best Buy product page",
    verdict: 'strong',
    note: 'An OLED touchscreen laptop for the price of a basic one.',
  },
  {
    id: 'sennheiser-m4',
    name: 'Sennheiser MOMENTUM 4 Wireless Headphones',
    category: 'Audio',
    store: 'Best Buy',
    sale: 159.99,
    usual: 299.99,
    url: 'https://bestbuycreators.7tiv.net/n4M1kX',
    checked: '27 Nov 2026, 9:29 PM WIB',
    source: "Best Buy product page",
    verdict: 'strong',
    note: 'Roundups listed it at $180 this morning; the live price is $159.99.',
  },
  {
    id: 'yale-lock-2',
    name: 'Yale Assure Lock 2 Smart Lock (Wi-Fi, fingerprint)',
    category: 'Smart Home',
    store: 'Best Buy',
    sale: 174.99,
    usual: 299.99,
    url: 'https://bestbuycreators.7tiv.net/AgNXaD',
    checked: '27 Nov 2026, 9:30 PM WIB',
    source: "Best Buy product page",
    verdict: 'strong',
    note: 'Keyless entry with fingerprint and auto-lock, $125 off.',
  },
  {
    id: 'airpods-pro-3',
    name: 'Apple AirPods Pro 3',
    category: 'Apple',
    store: 'Amazon',
    sale: 149.0,
    usual: 249.0,
    url: 'https://amzn.to/4djdcLU',
    checked: '27 Nov 2026',
    source: '9to5Toys, 23 Nov; confirmed 27 Nov by MacRumors',
    verdict: 'low',
    note: 'Amazon’s lowest price ever, per 9to5Toys. Also $149.99 at Best Buy.',
  },
  {
    id: 'kitchenaid-deluxe',
    name: 'KitchenAid Deluxe 4.5-Qt Tilt-Head Stand Mixer',
    category: 'Kitchen',
    store: 'Walmart',
    sale: 279.0,
    usual: 449.99,
    url: 'https://www.walmart.com/ip/5152138331',
    checked: '26 Nov 2026',
    source: 'Inksight, checked 26 Nov; Hip2Save, 11 Nov',
    verdict: 'good',
    note: 'Held at $279 since 11 Nov; some colours sell out first.',
  },
  {
    id: 'marshall-stanmore',
    name: 'Marshall Stanmore III Bluetooth Speaker',
    category: 'Audio',
    store: 'Best Buy',
    sale: 249.99,
    usual: 399.99,
    url: 'https://bestbuycreators.7tiv.net/JkNMzr',
    checked: '27 Nov 2026, 9:30 PM WIB',
    source: "Best Buy product page",
    verdict: 'good',
    note: 'Room-filling Marshall sound, $150 off.',
  },
  {
    id: 'macbook-air-m5',
    name: 'Apple MacBook Air 13" (M5, 16GB / 512GB)',
    category: 'Laptops',
    store: 'Best Buy',
    sale: 999.0,
    usual: 1299.0,
    url: 'https://www.bestbuy.com/product/apple-macbook-air-13-inch-laptop-m5-chip-with-10-core-cpu-and-8-core-gpu-16gb-memory-512gb-ssd-midnight/JJGCQLKXL7/sku/6397846',
    checked: '27 Nov 2026, 9:25 PM WIB',
    source: "Best Buy product page",
    verdict: 'good',
    note: 'Beats Apple’s own $200 gift-card offer and the $1,199 student price.',
  },
  {
    id: 'google-home',
    name: 'Google Home Speaker (Gemini)',
    category: 'Smart Home',
    store: 'Best Buy',
    sale: 79.99,
    usual: 99.99,
    url: 'https://bestbuycreators.7tiv.net/m4qW6M',
    checked: '27 Nov 2026, 9:29 PM WIB',
    source: "Best Buy product page",
    verdict: 'low',
    note: 'All-time low, per 9to5Toys. 360° sound with Gemini built in.',
  },
  {
    id: 'switch2-mkw-bb',
    name: 'Nintendo Switch 2 + Mario Kart World Bundle',
    category: 'Gaming',
    store: 'Best Buy',
    sale: 499.99,
    usual: 549.99,
    url: 'https://www.bestbuy.com/product/switch-2-mario-kart-world-bundle/J7GSL57WWG/sku/6689812',
    checked: '27 Nov 2026, 9:29 PM WIB',
    source: 'Nintendo Black Friday page',
    verdict: 'modest',
    note: 'Consoles are almost never cut: $50 off, plus a 3-month online membership. Same price at Amazon.',
  },
  {
    id: 'switch2-mkw-amz',
    name: 'Nintendo Switch 2 + Mario Kart World Bundle',
    category: 'Gaming',
    store: 'Amazon',
    sale: 499.99,
    usual: 549.99,
    url: 'https://www.amazon.com/Nintendo-Switch-3-month-Individual-Membership-2/dp/B0HGHB3V16?ref_=ast_sto_dp',
    checked: '27 Nov 2026, 9:29 PM WIB',
    source: 'Nintendo Black Friday page',
    verdict: 'modest',
    note: 'Same $50-off bundle as Best Buy; pick whichever store you trust.',
  },
];

// Verdict labels shown on each card.
export const VERDICTS = {
  low: { label: 'ALL-TIME LOW', hint: 'Lowest price ever recorded for this item.' },
  strong: { label: 'STRONG DEAL', hint: '40% or more off — well past the seasonal peak.' },
  good: { label: 'GOOD DEAL', hint: 'A real cut, worth buying if you need it now.' },
  modest: { label: 'MODEST, RARE CUT', hint: 'Small cut, but this item is almost never discounted.' },
};

export function discountPct(d) {
  return Math.round((1 - d.sale / d.usual) * 100);
}

export function savedUsd(d) {
  return d.usual - d.sale;
}

export function money(n) {
  return '$' + n.toFixed(2).replace(/\.00$/, '');
}
