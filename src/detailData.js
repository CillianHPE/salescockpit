import { accounts as overviewAccounts } from './data';

// Values transcribed from the 5 "Details" Figma frames (Summary, User engagement,
// Adoption, Configuration, Subscriptions) for the Northwind Telecom record.
const account = {
  name: 'Northwind Telecom',
  subtitle: 'Telecommunications · Athens, Greece',
  status: 'Neutral',
  meta: 'Created 2023-07-10 · 59047709f1a4422a9bfd7e9d3c4cf5b6',
};

export const tabs = [
  { slug: 'summary', title: 'Summary' },
  { slug: 'user-engagement', title: 'User engagement' },
  { slug: 'adoption', title: 'Adoption' },
  { slug: 'configuration', title: 'Configuration' },
  { slug: 'subscriptions', title: 'Subscriptions' },
];

export const ranges = ['30 days', '3 months', '6 months', '12 months'];

// Each note is a list of [text, bold] parts.
const healthNotes = [
  [['Only ', false], ['6 of 38', true], [' users active in the last ', false], ['30 days', true]],
  [['Only ', false], ['1 of 9', true], [' devices active', false]],
  [['Workspace configuration incomplete ', false], ['(33/100)', true]],
];

const health = { score: 45, status: 'Neutral', notes: healthNotes };

const snapshot = {
  stats: [
    { label: 'Paid subscriptions', value: '2', suffix: 'Paid' },
    { label: 'Devices active', value: '1', suffix: 'of 9' },
    { label: 'Last login', value: '1', suffix: 'day ago' },
  ],
  notes: [
    [['8', true], [' inactive devices', false]],
    [['Last login ', false], ['27 Oct 2026', true]],
    [['Workspace configuration incomplete ', false], ['(33/100)', true]],
  ],
};

const nextSteps = [
  { title: 'Verify/enforce MFA with the workspace admin', detail: 'Ask your admin to require two-step sign-in.' },
  { title: 'Review IP access rule configuration', detail: 'Check which IP addresses have access.' },
];

const securityGaps = ['MFA not configured', 'No IP access rules configured'];

const permissionAnomalies = 'No unusual admin grants, bulk role grants or bulk role removals detected (Sep 15 – Oct 14).';

const loginAnomalies = {
  flagged: 2,
  scored: 37,
  flags: [{ title: 'Excessive logins', users: 1 }, { title: 'High login frequency', users: 1 }],
};

const userKpis = [
  { title: 'Users', value: '37', active: '5', rest: ' · 32 dormant' },
  { title: 'Administrators', value: '19', active: '5', rest: ' · 14 dormant' },
];

const logins = { period: 'Last 30 days', value: '145', delta: '24% vs Aug' };

// Meter widths are the Figma segment widths in px (of a 1003px track); shares are its legend text.
const tierMeter = {
  max: 1003,
  tiers: [
    { label: 'Inactive', color: 'foreground-critical', value: 40, share: '32%' },
    { label: 'At-risk', color: 'foreground-warning', value: 58, share: '55%' },
    { label: 'Power user', color: 'foreground-ok', value: 56, share: '0%' },
    { label: 'Active', color: 'foreground-unknown', value: 24, share: '14%' },
  ],
};

// [days ago, share %] read from the vertices of the Figma chart line, then resampled per day.
const loginPoints = [
  [30, 0], [27.6, 6.2], [26.9, 31.7], [25, 17.7], [23, 37.9], [21.8, 60.3], [18.6, 31.4],
  [14.1, 61.7], [11.2, 87.8], [9, 48.8], [4, 81.9], [1, 89.2], [0, 43.8],
];
const loginActivity = Array.from({ length: 31 }, (_, index) => {
  const daysAgo = 30 - index;
  const next = loginPoints.findIndex(([day]) => day <= daysAgo);
  const [x1, y1] = loginPoints[Math.max(next - 1, 0)];
  const [x2, y2] = loginPoints[next];
  const share = x1 === x2 ? y2 : y1 + ((y2 - y1) * (x1 - daysAgo)) / (x1 - x2);
  return { daysAgo, label: daysAgo ? `${daysAgo} days ago` : 'Today', share: Math.round(share) };
});
export const loginNote = 'Counts are platform access events from customerusers history and may not correspond one-to-one with authentication sign-ins.';

const activeUsersNote = '3 of 37 account users are Power User or Active · Feature export: 2026-10-19.';
const activeUsers = [
  ['T6ggNdXQ@meridian.example', 'Private Cloud AI Administrator:…', 3, 'Yes', 'Excessive login attempts', '10:42 AM', 7],
  ['FGzTTdYa@lakeside.example', 'Private Cloud AI Cloud Administrator:…', 7, 'Yes', 'Excessive login attempts', '10:35 AM', 10],
  ['s7fT5SfK@lakeside.example', 'Workspace Administrator:…', 1, 'Yes', '--', '10:21 AM', 4],
  ['USKP3EcC@crestline.example', 'Private Cloud AI Administrator:…', 9, 'Yes', '--', '10:08 AM', 11],
  ['Mxany62H@bluewater.example', 'Private Cloud AI Cloud Administrator:…', 4, 'No', '--', '9:54 AM', 2],
  ['HEnWLnpE@crestline.example', 'Workspace Administrator:…', 10, 'No', '--', '9:40 AM', 9],
  ['2ueq7RQw@polaris.example', 'Private Cloud AI Administrator:…', 6, 'No', '--', '9:26 AM', 6],
  ['bXF7Jdue@polaris.example', 'Private Cloud AI Cloud Administrator:…', 2, 'Yes', '--', '9:12 AM', 1],
  ['MmNcWEat@crestline.example', 'Workspace Administrator:…', 8, 'Yes', '--', '8:58 AM', 7],
  ['9cwbkEHq@crestline.example', 'Private Cloud AI Administrator:…', 5, 'Yes', '--', '8:44 AM', 12],
].map(([user, role, more, mfa, anomaly, time, accessDays]) => ({
  user, roles: ['Administrator:', role], more, mfa, tier: 'Active', anomaly,
  lastAccess: `Nov 9, 2026, ${time}`, accessDays,
  // The same 3-point sparkline is drawn on every row in Figma.
  monthlyLogins: [[0, 0], [42, 5.5], [64, 15]],
}));

const adoptionChecks = [
  { check: 'Seats assigned to devices', result: '1 of 2', status: 'critical', statusLabel: '1 gap' },
  { check: 'Claimed devices fully active', result: '1 of 9', status: 'critical', statusLabel: '8 gaps' },
  { check: 'New devices activated (last 90 days)', result: '--', status: 'unknown', statusLabel: 'Not applicable' },
];

const provisionedApps = [
  { name: 'Data services', detail: 'Manage and protect data' },
  { name: 'Opsramp', detail: 'Monitor IT operations' },
  { name: 'Consumption Analytics', detail: 'Track usage and costs' },
  { name: 'PCAI', detail: 'Build and deploy AI' },
];

// The Figma chart has no numeric values. Bar values are approximated from its segment
// heights (38, 38 and 24px of a 192px track) on the 4k axis; shares are its legend text.
const serviceLaunches = [
  { property: 'pcai', label: 'PCAI', color: 'dataVis-categorical-10', value: 790, share: '20% (20 TiB)' },
  { property: 'opsramp', label: 'OPSRAMP', color: 'dataVis-categorical-20', value: 790, share: '20% (20 TiB)' },
  { property: 'dataServices', label: 'Data Services', color: 'dataVis-categorical-30', value: 500, share: '20% (20 TiB)' },
  { label: 'Consumption Analytics', color: 'dataVis-categorical-40', share: '20% (20 TiB)' },
  { label: 'Other', color: 'icon-unknown', share: '20% (20 TiB)' },
];

const appEngagement = [
  ['2ueq7RQw@polaris.example', 10, 10],
  ['bXF7Jdue@polaris.example', 10, 10],
  ['geLBGQg6@polaris.example', 4, 4],
  ['WcMdTVbk@polaris.example', 11, 11],
  ['PAq7Ttu2@polaris.example', 2, 2],
].map(([user, clicks, days]) => ({ user, app: 'OpsRamp', clicks, days }));

const configuration = [
  ['MFA enabled', 'Add an extra layer of sign-in security.', 'Not configured', 'critical'],
  ['Custom roles in use', 'Tailor permissions with custom roles.', 'No custom roles assigned', 'critical'],
  ['Device location coverage', 'Assign locations to organize your devices.', 'Warning', 'warning'],
  ['Device tag coverage', 'Tag devices for easy grouping and filtering.', 'Configured', 'ok'],
  ['Default region set', 'Choose a default region for your services.', 'Not configured', 'warning'],
  ['Quick links configured', 'Set up shortcuts to frequently used pages.', 'Not configured', 'warning'],
  ['SSO / SAML', 'Sign in with your identity provider.', 'Not configured', 'warning'],
  ['IP access rules', 'Control access by IP address.', 'Not configured', 'warning'],
].map(([title, detail, statusLabel, status]) => ({ title, detail, statusLabel, status }));

const subscriptions = [
  ['CENTRAL_STORAGE — FOUNDATION_STORAGE', 'Device', 'Paid', 1, '2115-06-03', 'Started'],
  ['OPSRAMP — ET', 'Service', 'Paid', 1, '2115-08-25', 'Started'],
  ['CENTRAL_GW — ADVANCE_72XX', 'Device', 'Evaluation', 2, '2023-10-08', 'Ended'],
  ['CENTRAL_GW — ADVANCE_72XX', 'Device', 'Evaluation', 2, '2023-10-08', 'Ended'],
  ['CENTRAL_AP — ADVANCED_AP', 'Device', 'Evaluation', 10, '2023-10-08', 'Ended'],
  ['CENTRAL_GW — ADVANCE_70XX', 'Device', 'Evaluation', 2, '2023-10-08', 'Ended'],
  ['CENTRAL_GW — ADVANCED_92XX_SEC', 'Device', 'Evaluation', 2, '2023-10-08', 'Ended'],
  ['CENTRAL_SWITCH — ADVANCED_SWITCH_6300', 'Device', 'Evaluation', 5, '2023-10-08', 'Ended'],
  ['CENTRAL_GW — ADVANCED_91XX', 'Device', 'Evaluation', 2, '2023-10-08', 'Ended'],
  ['CENTRAL_GW — ADVANCE_90XX_SEC', 'Device', 'Evaluation', 2, '2023-10-08', 'Ended'],
].map(([subscription, productType, evaluation, quantity, endDate, status], id) => ({
  id, subscription, productType, evaluation, quantity, endDate, status,
}));

export const accountSlug = name => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// The Northwind Telecom record as designed in Figma.
const figmaRecord = {
  account, health, snapshot, nextSteps, securityGaps, permissionAnomalies, loginAnomalies, userKpis, logins, tierMeter, loginActivity,
  activeUsersNote, activeUsers, adoptionChecks, provisionedApps, serviceLaunches, appEngagement,
  configuration, subscriptions,
  adoptionBanner: { status: 'critical', message: 'Low adoption score' },
};

// ---------------------------------------------------------------------------
// Sample data. Every account other than Northwind Telecom has no detail design in Figma, so
// its record is generated here: seeded by the account name (stable between
// reloads) and anchored to the account's Overview row where one exists.
// ---------------------------------------------------------------------------

// Accounts that appear on the Accounts page but not in the Overview table.
const extraAccounts = [{
  name: 'Polaris Telecom (GR)', score: 27, status: 'At risk', paid: 4, devices: '12 / 40', lastLogin: '3 days ago',
  industry: 'Telecommunications',
}];

// Accounts page names that refer to an Overview account under a longer name.
const aliases = { 'lakeside-college': 'lakeside-college-hpe-greenlake' };

const cities = ['Athens, Greece', 'Thessaloniki, Greece', 'Piraeus, Greece', 'Heraklion, Greece', 'Patras, Greece'];
const anomalyTitles = ['Excessive logins', 'High login frequency', 'Unusual sign-in location', 'Multiple failed sign-ins'];
const roleNames = ['Private Cloud AI Administrator:…', 'Private Cloud AI Cloud Administrator:…', 'Workspace Administrator:…'];
const appNames = ['OpsRamp', 'PCAI', 'Data Services'];
const gapCopy = {
  'MFA enabled': 'MFA not configured',
  'IP access rules': 'No IP access rules configured',
};
const nextStepCopy = {
  'MFA enabled': nextSteps[0],
  'IP access rules': nextSteps[1],
};

const seeded = text => {
  let state = 2166136261;
  [...text].forEach(char => { state = Math.imul(state ^ char.charCodeAt(0), 16777619); });
  return () => {
    state += 0x6D2B79F5;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
};

function sampleDetail(base) {
  const rand = seeded(base.name);
  const int = (min, max) => min + Math.floor(rand() * (max - min + 1));
  const pick = list => list[int(0, list.length - 1)];
  const shuffle = list => list.map(item => [rand(), item]).sort((a, b) => a[0] - b[0]).map(([, item]) => item);
  const code = (length, chars) => Array.from({ length }, () => chars[int(0, chars.length - 1)]).join('');
  const two = value => String(value).padStart(2, '0');
  const gaps = count => (count
    ? { status: 'critical', statusLabel: `${count} ${count === 1 ? 'gap' : 'gaps'}` }
    : { status: 'ok', statusLabel: 'No gaps' });

  const ratio = (base.score ?? 30) / 100;
  const [devicesActive, devicesTotal] = base.devices.split(' / ').map(Number);
  const users = int(12, 60);
  const usersActive = Math.max(1, Math.round(users * ratio * 0.6));
  const admins = int(3, Math.max(4, Math.round(users / 2)));
  const adminsActive = Math.min(admins, Math.max(1, Math.round(admins * ratio * 0.6)));

  const sampleConfiguration = configuration.map(({ title, detail }) => {
    const status = rand() < ratio ? 'ok' : pick(['warning', 'warning', 'critical']);
    return { title, detail, status, statusLabel: status === 'ok' ? 'Configured' : 'Not configured' };
  });
  const open = sampleConfiguration.filter(({ status }) => status !== 'ok');
  const configScore = Math.round(((sampleConfiguration.length - open.length) / sampleConfiguration.length) * 100);
  const configNote = [
    [`Workspace configuration ${open.length ? 'incomplete' : 'complete'} `, false], [`(${configScore}/100)`, true],
  ];

  const lastLogin = base.lastLogin.match(/^(\d+) (.+)$/);
  const domain = `${accountSlug(base.name).split('-')[0]}.example`;
  const sampleUsers = Array.from({ length: int(5, 10) }, (_, index) => ({
    user: `${code(8, 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghkmnpqrstuvwxyz23456789')}@${domain}`,
    roles: ['Administrator:', pick(roleNames)],
    more: int(1, 10),
    mfa: rand() < 0.7 ? 'Yes' : 'No',
    tier: 'Active',
    anomaly: rand() < 0.2 ? 'Excessive login attempts' : '--',
    lastAccess: `Nov 9, 2026, ${10 - Math.floor(index / 4)}:${two(54 - (index % 4) * 13)} AM`,
    accessDays: int(1, 12),
    monthlyLogins: [[0, int(0, 6)], [42, int(3, 11)], [64, int(6, 16)]],
  }));

  const seats = int(2, 20);
  const seatsAssigned = int(0, seats);
  const newDevices = int(1, 6);
  const sampleChecks = [
    { check: 'Seats assigned to devices', result: `${seatsAssigned} of ${seats}`, ...gaps(seats - seatsAssigned) },
    { check: 'Claimed devices fully active', result: `${devicesActive} of ${devicesTotal}`, ...gaps(devicesTotal - devicesActive) },
    rand() < 0.5
      ? { check: 'New devices activated (last 90 days)', result: '--', status: 'unknown', statusLabel: 'Not applicable' }
      : { check: 'New devices activated (last 90 days)', result: `${newDevices} of ${newDevices}`, ...gaps(0) },
  ];
  const lowAdoption = sampleChecks.some(({ status }) => status === 'critical');

  const launchValues = serviceLaunches.slice(0, 4).map(() => int(20, 90) * 10);
  const launchTotal = launchValues.reduce((sum, value) => sum + value, 0);
  const powerShare = Math.round(ratio * 20);
  const activeShare = Math.round(ratio * 40);
  const inactiveShare = Math.round((100 - powerShare - activeShare) * 0.4);
  const tierShares = [inactiveShare, 100 - powerShare - activeShare - inactiveShare, powerShare, activeShare];

  const flags = shuffle(anomalyTitles).slice(0, int(1, 2)).map(title => ({ title, users: int(1, 3) }));

  let share = int(5, 30);
  const paidCount = Math.min(base.paid, 6);

  return {
    account: {
      name: base.name,
      subtitle: [base.industry !== '--' && base.industry, pick(cities)].filter(Boolean).join(' · '),
      status: base.status,
      meta: `Created ${int(2021, 2024)}-${two(int(1, 12))}-${two(int(1, 28))} · ${code(32, '0123456789abcdef')}`,
    },
    health: {
      score: base.score,
      status: base.status,
      notes: [
        [['Only ', false], [`${usersActive} of ${users}`, true], [' users active in the last ', false], ['30 days', true]],
        [['Only ', false], [`${devicesActive} of ${devicesTotal}`, true], [' devices active', false]],
        configNote,
      ],
    },
    snapshot: {
      stats: [
        { label: 'Paid subscriptions', value: String(base.paid), suffix: 'Paid' },
        { label: 'Devices active', value: String(devicesActive), suffix: `of ${devicesTotal}` },
        { label: 'Last login', value: lastLogin ? lastLogin[1] : base.lastLogin, suffix: lastLogin ? lastLogin[2] : '' },
      ],
      notes: [
        [[String(devicesTotal - devicesActive), true], [' inactive devices', false]],
        [['Last login ', false], [base.lastLogin, true]],
        configNote,
      ],
    },
    nextSteps: (open.length ? open : sampleConfiguration).slice(0, 2).map(({ title, detail }) => (
      nextStepCopy[title] || { title: `Review ${title.toLowerCase()}`, detail }
    )),
    securityGaps: open.map(({ title }) => gapCopy[title] || `${title} not configured`),
    permissionAnomalies,
    loginAnomalies: { flagged: flags.reduce((sum, flag) => sum + flag.users, 0), scored: users, flags },
    userKpis: [
      { title: 'Users', value: String(users), active: String(usersActive), rest: ` · ${users - usersActive} dormant` },
      { title: 'Administrators', value: String(admins), active: String(adminsActive), rest: ` · ${admins - adminsActive} dormant` },
    ],
    logins: { period: 'Last 30 days', value: String(int(20, 400)), delta: `${int(2, 40)}% vs Aug` },
    tierMeter: {
      max: 100,
      tiers: tierMeter.tiers.map(({ label, color }, index) => ({
        label, color, value: tierShares[index], share: `${tierShares[index]}%`,
      })),
    },
    loginActivity: loginActivity.map(({ daysAgo, label }) => {
      share = Math.min(100, Math.max(0, share + int(-12, 14)));
      return { daysAgo, label, share };
    }),
    activeUsersNote: `${usersActive} of ${users} account users are Power User or Active · Feature export: 2026-10-19.`,
    activeUsers: sampleUsers,
    adoptionBanner: lowAdoption
      ? { status: 'critical', message: 'Low adoption score' }
      : { status: 'normal', message: 'Adoption on track' },
    adoptionChecks: sampleChecks,
    provisionedApps: shuffle(provisionedApps).slice(0, int(2, 4)),
    serviceLaunches: serviceLaunches.slice(0, 4).map(({ label, color }, index) => ({
      property: `app${index}`, label, color, value: launchValues[index],
      share: `${Math.round((launchValues[index] / launchTotal) * 100)}% (${int(5, 60)} TiB)`,
    })),
    appEngagement: sampleUsers.slice(0, 5).map(({ user }) => {
      const clicks = int(1, 24);
      return { user, app: pick(appNames), clicks, days: Math.min(clicks, int(1, 30)) };
    }),
    configuration: sampleConfiguration,
    subscriptions: [
      ...Array.from({ length: paidCount }, () => ['Paid', `21${int(10, 20)}-${two(int(1, 12))}-${two(int(1, 28))}`, 'Started']),
      ...Array.from({ length: int(1, 5) }, () => ['Evaluation', `${int(2022, 2025)}-${two(int(1, 12))}-${two(int(1, 28))}`, 'Ended']),
    ].map(([evaluation, endDate, status], id) => {
      const { subscription, productType } = pick(subscriptions);
      return { id, subscription, productType, evaluation, quantity: int(1, 12), endDate, status };
    }),
  };
}

const records = new Map([['northwind-telecom', figmaRecord]]);
const bases = new Map(
  [...overviewAccounts, ...extraAccounts].map(base => [accountSlug(base.name), base]),
);

const resolveSlug = slug => aliases[slug] || slug;

// The record for an account slug, or undefined when the account is unknown.
export function getAccountDetail(slug) {
  const key = resolveSlug(slug);
  if (!records.has(key) && bases.has(key)) records.set(key, sampleDetail(bases.get(key)));
  return records.get(key);
}

// Link to an account's detail page, or undefined when the account is unknown.
export function accountHref(name) {
  const key = resolveSlug(accountSlug(name));
  return records.has(key) || bases.has(key) ? `#/accounts/${key}` : undefined;
}
