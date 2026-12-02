import { useContext, useEffect, useMemo, useState } from 'react';
import {
  Anchor, Box, Button, DataTable, Header, Heading, Main, Meter,
  ResponsiveContext, Select, Text, TextInput,
} from 'grommet';
import {
  Filter, LinkNext, Search, Sidebar, StatusCritical, StatusGood, StatusUnknown,
  StatusWarning, User,
} from '@hpe-design/icons-grommet';
import { hpe } from 'grommet-theme-hpe';
import { NavigationMenu } from './vendor/NavigationMenu';
import { AccountDetail } from './AccountDetail';
import { Accounts } from './Accounts';
import { accountHref, getAccountDetail } from './detailData';
import { PageLayout } from './PageLayout';
import { accounts, actions } from './data';

const navItems = [{ label: 'Overview', url: '#/' }, { label: 'Accounts', url: '#/accounts' }];

const icons = {
  'At risk': StatusCritical,
  Neutral: StatusWarning,
  Healthy: StatusGood,
  'Not scored': StatusUnknown,
};
const colors = {
  'At risk': 'status-critical',
  Neutral: 'status-warning',
  Healthy: 'status-ok',
  'Not scored': 'status-unknown',
};

function Status({ status }) {
  const Icon = icons[status];
  return <Box direction="row" align="center" gap="3xsmall" responsive={false}><Icon color={colors[status]} size="small" /><Text>{status}</Text></Box>;
}

function AccountTable({ rows }) {
  const columns = [
    { property: 'name', header: 'Account', primary: true, render: row => <Anchor href={accountHref(row.name)} label={row.name} /> },
    { property: 'score', header: 'Health score', render: row => <Box direction="row" align="center" gap="xsmall" responsive={false}><Box flex={false}><Meter type="bar" size="5xsmall" thickness="4xsmall" values={[{ value: row.score || 0, color: colors[row.status] }]} /></Box><Text>{row.score == null ? '--' : `${row.score}%`}</Text></Box> },
    { property: 'status', header: 'Account status', render: row => <Status status={row.status} /> },
    { property: 'paid', header: 'Paid subscription', align: 'end' },
    { property: 'renewal', header: 'Renewal' },
    { property: 'devices', header: 'Devices' },
    { property: 'lastLogin', header: 'Last login' },
    { property: 'industry', header: 'Industry' },
    { property: 'adoption', header: 'User adoption status' },
  ];
  return <Box className="accounts-table" overflow={{ horizontal: 'auto' }}><DataTable columns={columns} data={rows} primaryKey="name" verticalAlign="top" /></Box>;
}

function Dashboard() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All');
  const [filterOpen, setFilterOpen] = useState(false);
  const rows = useMemo(() => accounts.filter(account =>
    account.name.toLowerCase().includes(query.toLowerCase()) &&
    (filter === 'All' || account.status === filter)), [query, filter]);

  return (
    <PageLayout title="Overview">
          <Box gap="small">
            <Heading level={2} size="small" margin="none">Summary</Heading>
            <Box as="ul" margin="none" pad={{ left: 'medium' }}>
              <li><Text><Text weight="bold">9 out of 15 workspaces</Text> with no paid subscription; no subscriptions due for renewal in the next 90 days.</Text></li>
              <li><Text>15 workspaces with security gaps (MFA/SSO/IP).</Text></li>
              <li><Text>Start with <Anchor href={accountHref('MERIDIAN BANK')} label="MERIDIAN BANK" /> and <Anchor href={accountHref('Harbor Bank')} label="Harbor Bank today." /></Text></li>
            </Box>
          </Box>
          <Box direction="row" gap="small" wrap style={{ rowGap: hpe.global.edgeSize.small }}>
            <Box className="health-card" background="background-back" round="medium" pad="medium" gap="small">
              <Text weight="bold">Average health score</Text>
              <Box direction="row" align="center" gap="small" wrap responsive={false}>
                <Meter type="semicircle" size="3xsmall" thickness="3xsmall" values={[{ value: 34, color: 'status-critical' }]} aria-label="Average health score 34 out of 100" />
                <Box direction="row" align="center" gap="3xsmall"><Text size="3xl" weight="bold">34</Text><Box><Text size="xsmall" weight="bold">↘ 6% vs last week</Text><Text size="xsmall">of 100</Text></Box></Box>
              </Box>
              <Box border={{ side: 'top', color: 'border-weak' }} pad={{ top: 'xsmall' }}><Text size="small">Based on all <Text weight="bold">15 workspaces</Text></Text></Box>
            </Box>
            <Box background="background-back" round="medium" pad="medium" gap="small">
              <Text weight="bold">Account statuses</Text>
              <Box direction="row" gap="xsmall" wrap style={{ rowGap: hpe.global.edgeSize.xsmall }}>
                {[['3', 'At risk', 'status-critical', 'background-critical'], ['2', 'Neutral', 'status-warning', 'background-warning'], ['2', 'Healthy', 'status-ok', 'background-ok'], ['0', 'Not scored', 'status-unknown', 'background-unknown']].map(([count, status, color, background]) => {
                  const Icon = icons[status];
                  return <Box key={status} className="status-tile" background={background} pad="xsmall" round="xsmall" gap="3xsmall"><Icon color={color} size="small" /><Text size="small">{count} {status === 'At risk' ? 'At-risk' : status === 'Not scored' ? 'Unknown' : status}</Text></Box>;
                })}
              </Box>
            </Box>
          </Box>
          <Box gap="small">
            <Heading level={2} size="small" margin="none">Priority actions</Heading>
            <Box>
              {actions.map(([name, status]) => {
                const Icon = icons[status];
                return <Box key={name} direction="row" align="center" gap="xsmall" pad={{ horizontal: 'xsmall', vertical: 'xsmall' }} border={{ side: 'bottom', color: 'border-weak' }} responsive={false}>
                  <Icon color={colors[status]} size="small" />
                  <Box flex><Text weight="bold">{name}</Text><Text size="small" color="text-weak">No active paid subscription, verify account status</Text></Box>
                  <Button icon={<LinkNext />} a11yTitle={`Open ${name}`} href={accountHref(name)} />
                </Box>;
              })}
            </Box>
          </Box>
          <Box gap="xsmall" id="accounts">
            <Heading level={2} size="small" margin="none">My accounts</Heading>
            <Box direction="row" align="center" gap="xsmall">
              <Box width="medium"><TextInput icon={<Search />} placeholder="Search accounts" aria-label="Search accounts" value={query} onChange={event => setQuery(event.target.value)} /></Box>
              <Button icon={<Filter />} a11yTitle="Filter accounts" onClick={() => setFilterOpen(!filterOpen)} aria-expanded={filterOpen} />
              {filterOpen && <Box width="small"><Select aria-label="Account status" value={filter} options={['All', 'At risk', 'Neutral', 'Healthy', 'Not scored']} onChange={({ option }) => setFilter(option)} /></Box>}
            </Box>
            <Text size="small">{query || filter !== 'All' ? `${rows.length} ${rows.length === 1 ? 'item' : 'items'}` : '16 items'}</Text>
            <AccountTable rows={rows} />
          </Box>
    </PageLayout>
  );
}

const currentRoute = () => {
  const [, section, record, tab] = window.location.hash.split('/');
  if (section !== 'accounts') return { page: 'Overview' };
  return record && getAccountDetail(record) ? { page: 'Detail', slug: record, tab } : { page: 'Accounts' };
};

export function App() {
  const breakpoint = useContext(ResponsiveContext);
  const [{ page, slug, tab }, setRoute] = useState(currentRoute);
  useEffect(() => {
    const onHashChange = () => setRoute(currentRoute());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);
  const [navigationOpen, setNavigationOpen] = useState(true);
  useEffect(() => setNavigationOpen(breakpoint !== 'xsmall'), [breakpoint]);
  return (
    <Box fill>
      <Header className="global-header" border={{ side: 'bottom', color: 'border-weak' }} pad={{ horizontal: 'xlarge', vertical: 'xsmall' }} flex={false}>
        <Box direction="row" align="center" gap="medium"><img src={`${import.meta.env.BASE_URL}assets/hpe-logo.svg`} alt="HPE" width="48" height="24" /><Text><Text weight="bold">HPE</Text> Sales Cockpit</Text></Box>
        <User size="small" aria-label="User" />
      </Header>
      <Box direction={breakpoint === 'xsmall' ? 'column' : 'row'} gap="xsmall" pad="xsmall" align="stretch" flex style={{ position: 'relative' }}>
        <NavigationMenu
          background="background-back"
          round="small"
          flex={false}
          title="HPE"
          open={navigationOpen}
          elevation={breakpoint === 'xsmall' && navigationOpen ? 'medium' : undefined}
          style={breakpoint === 'xsmall' && navigationOpen ? {
            position: 'absolute',
            top: hpe.global.edgeSize.xsmall,
            bottom: hpe.global.edgeSize.xsmall,
            left: hpe.global.edgeSize.xsmall,
            zIndex: 1,
          } : undefined}
          onSelect={() => { if (breakpoint === 'xsmall') setNavigationOpen(false); }}
          header={<Box direction="row" align="center" justify="between" pad={{ horizontal: 'xsmall', top: 'xsmall' }} gap="small">
            {navigationOpen && <img src={`${import.meta.env.BASE_URL}assets/hpe-wordmark.svg`} alt="HPE" width="64" height="18.2857" />}
            <Button icon={<Sidebar />} a11yTitle={navigationOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={navigationOpen} onClick={() => setNavigationOpen(!navigationOpen)} />
          </Box>}
          activeItem={page === 'Overview' ? 'Overview' : 'Accounts'}
          items={navItems}
        />
        <Main key={`${page}/${slug}`} flex>
          {page === 'Detail' && <AccountDetail slug={slug} tab={tab} />}
          {page === 'Accounts' && <Accounts />}
          {page === 'Overview' && <Dashboard />}
        </Main>
      </Box>
    </Box>
  );
}
