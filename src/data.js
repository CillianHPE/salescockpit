// Values transcribed from the Dashboard - Overview Figma frame.
export const accounts = [
  ['Northwind Telecom', 46, 'Neutral', 2, '4 days', '1 / 2', '3 min ago', 'Technology & Digital', 'On track'],
  ['MERIDIAN BANK', 13, 'At risk', 5, '> 1 year', '14 / 48', '2 days ago', 'Financial Services', 'On track'],
  ['Harbor Bank', 13, 'At risk', 2, '--', '239 / 277', '5 days ago', 'Financial Services', 'Ahead of peers'],
  ['Vertex Systems', 76, 'Healthy', 13, '339 days', '2 / 7', '2 hr ago', 'Technology and Digital', 'Ahead of peers'],
  ['Crestline Bank LTD', 52, 'Neutral', 20, '209 days', '17 / 72', 'yesterday', 'Financial Services', '--'],
  ['Sunfield Brands', 47, 'Neutral', 9, '224 days', '183 / 754', 'Oct 28, 2026', 'Retail and Consumer', '--'],
  ['Nimbus Cloudworks', 68, 'Healthy', 19, '23 days', '3 / 8', '8 hr ago', 'Technology and Digital', 'Ahead of peers'],
  ['Bluewater Tankers Management Inc', 71, 'Healthy', 18, '--', '65 / 73', 'a min ago', 'Transportation and Logistics', 'On track'],
  ['Kestrel Information Systems', 58, 'Neutral', 18, '> 1 year', '113 / 139', 'Sep 3, 2026', 'Technology and Digital', 'On track'],
  ['Crestline Equities', 39, 'At risk', 14, '73 days', '3 / 6', '12 min ago', 'Financial Services', 'Ahead of peers'],
  ['Greenvale Farm S.A.', 64, 'Healthy', 8, '> 1 year', '50 / 81', '45 min ago', 'Retail and Consumer', 'Ahead of peers'],
  ['Healthgrid', 55, 'Neutral', 14, '86 days', '325 / 693', 'Just now', 'Healthcare and Life Sciences', '--'],
  ['Seabright Marine Inc', 62, 'Healthy', 3, '--', '8 / 8', '45 min ago', 'Transportation and Logistics', 'On track'],
  ['Lakeside College HPE GreenLake', 44, 'Neutral', 7, '325 days', '22 / 47', '5 days ago', '--', 'On track'],
  ['Vertex Systems (Partner Workspace)', null, 'Not scored', 8, '> 1 year', '310 / 509', 'Sep 3, 2026', '--', '--'],
].map(([name, score, status, paid, renewal, devices, lastLogin, industry, adoption]) => ({
  name, score, status, paid, renewal, devices, lastLogin, industry, adoption,
}));

export const actions = [
  ['MERIDIAN BANK', 'At risk'],
  ['Harbor Bank', 'At risk'],
  ['Sunfield Brands', 'At risk'],
  ['Kestrel Information Systems', 'Neutral'],
  ['Greenvale Farm S.A.', 'Neutral'],
];

// Values transcribed from the Data Collection - Accounts Figma frame.
export const kpis = [
  { title: 'User scored', value: '114', detail: 'Across 15 workspaces' },
  { title: 'Power users', value: '0', detail: '0.0% of users' },
  { title: 'At-risk or inactive', value: '100', suffix: '%', detail: '87.7% of users' },
  { title: 'Users with Amplitude', value: '10', suffix: 'of 114', detail: 'vs ~28% platform-wide' },
];

// The Figma chart has no numeric values. Bar values are approximated from its segment
// heights (46, 38, 77 and 24px of 185px) on the 4k axis; shares are its legend text.
export const engagementTiers = [
  { property: 'inactive', label: 'Inactive', color: 'foreground-critical', value: 990, share: '32%' },
  { property: 'atRisk', label: 'At-risk', color: 'foreground-warning', value: 820, share: '55%' },
  { property: 'powerUser', label: 'Power user', color: 'foreground-ok', value: 1660, share: '0%' },
  { property: 'active', label: 'Active', color: 'foreground-unknown', value: 515, share: '14%' },
];

export const tierMonths = [
  ['May', 'May'], ['June', 'Jun'], ['July', 'Jul'], ['August', 'Aug'], ['September', 'Sep'], ['October', 'Oct'],
].map(([label, short]) => ({ label, short }));

// Tiers follow the score: 50 and above is Active, 25 and above is At-risk, below is Inactive.
// No user is a Power user, matching the "Power users 0" KPI. Last access dates are sample values.
const tierFor = score => (score >= 50 ? 'Active' : score >= 25 ? 'At-risk' : 'Inactive');

export const engagementScores = [
  ['MERIDIAN BANK', 'T6ggNdXQ@meridian.example', 'Admin', 62.4, '2026-10-26'],
  ['Lakeside College', 'FGzTTdYa@lakeside.example', 'Admin', 87.1, '2026-10-27'],
  ['Lakeside College', 's7fT5SfK@lakeside.example', 'User', 34.8, '2026-07-16'],
  ['Crestline Bank LTD', 'Tf6AbNfV@crestline.example', 'Admin', 95.6, '2026-10-28'],
  ['BLUEWATER TANKERS MANAGEMENT INC.', 'Mxany62H@bluewater.example', 'Admin', 18.3, 'Never'],
  ['Crestline Bank LTD', 'HEnWLnpE@crestline.example', 'User', 73.9, '2026-10-19'],
  ['Polaris Telecom (GR)', '2ueq7RQw@polaris.example', 'Admin', 46.2, '2026-08-11'],
  ['Polaris Telecom (GR)', 'bXF7Jdue@polaris.example', 'Admin', 8.7, 'Never'],
  ['Crestline Bank LTD', 'MmNcWEat@crestline.example', 'Admin', 59.5, '2026-10-12'],
  ['Crestline Bank LTD', '9cwbkEHq@crestline.example', 'Admin', 100, '2026-10-28'],
].map(([account, user, role, score, lastAccess]) => ({
  id: user, account, role, user, score, tier: tierFor(score), lastAccess,
}));
