import { createContext, useContext, useEffect, useRef, useState } from 'react';
import {
  Anchor, Box, Button, Chart, DataChart, DataTable, Grid, Heading, List, Menu, Meter,
  Notification, ResponsiveContext, Select, Tab, Tabs, Tag, Text, ToggleGroup,
} from 'grommet';
import {
  ChartLine, Down, Info, Left, LinkBottom, LinkNext, StatusCritical, StatusGood,
  StatusUnknown, StatusWarning, Table as TableIcon,
} from '@hpe-design/icons-grommet';
import { PageLayout } from './PageLayout';
import { Card, Legend, SectionHeader, edge } from './shared';
import { getAccountDetail, loginNote, ranges, tabs } from './detailData';
import { tierMonths } from './data';

const statuses = {
  critical: { icon: StatusCritical, color: 'status-critical' },
  warning: { icon: StatusWarning, color: 'status-warning' },
  ok: { icon: StatusGood, color: 'status-ok' },
  unknown: { icon: StatusUnknown, color: 'status-unknown' },
};
const accountStatuses = {
  'At risk': { background: 'background-critical', color: 'foreground-critical' },
  Neutral: { background: 'background-warning', color: 'foreground-warning' },
  Healthy: { background: 'background-ok', color: 'foreground-ok' },
  'Not scored': { background: 'background-unknown', color: 'foreground-unknown' },
};
const DetailContext = createContext();
const useDetail = () => useContext(DetailContext);
const formatAxis = value => (value && value % 1000 === 0 ? `${value / 1000}k` : value.toLocaleString());
const strong = { weight: 500, color: 'text-strong' };

function useNarrow() {
  return ['xsmall', 'small'].includes(useContext(ResponsiveContext));
}

function TabBody(props) {
  return <Box gap="xlarge" pad={{ top: 'small' }} flex={false} {...props} />;
}

// A bar Meter that fills its container. grommet stretches a "full" size meter from a fixed
// 288px drawing, which distorts rounded ends, so the measured width is passed instead.
function WideMeter({ thickness, ...rest }) {
  const ref = useRef();
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(Math.round(entry.contentRect.width)));
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <Box ref={ref} fill="horizontal" height={edge[thickness]} flex={false}>
      {width > 0 && <Meter type="bar" size={`${width}px`} thickness={thickness} {...rest} />}
    </Box>
  );
}

function StatusBadge({ status }) {
  return (
    <Box background={accountStatuses[status].background} round="xxsmall" pad={{ horizontal: 'xxsmall', vertical: '4xsmall' }} flex={false}>
      <Text size="xsmall" {...strong}>{status}</Text>
    </Box>
  );
}

// Design explorations for showing health status below the page header and above the tabs.
const healthVariants = [
  { value: 'banner-compact', label: 'A: Compact banner' },
  { value: 'indicator', label: 'B: Status line' },
  { value: 'current', label: 'C: Badge' },
];
const healthLevels = { 'At risk': 'critical', Neutral: 'warning', Healthy: 'ok', 'Not scored': 'unknown' };
function HealthScore({ size = 'xlarge' }) {
  const { health } = useDetail();
  return (
    <Box direction="row" align="baseline" gap="4xsmall" responsive={false} flex={false}>
      <Text size={size} {...strong}>{health.score ?? '--'}</Text>
      <Text size="small">of 100</Text>
    </Box>
  );
}

function HealthStatus({ variant, slug }) {
  const { account, health } = useDetail();
  const { status, score } = health;
  const level = healthLevels[status];

  if (variant === 'indicator') {
    return (
      <Box direction="row" align="center" gap="medium" wrap style={{ rowGap: edge.xxsmall }}>
        <Box direction="row" align="center" gap="small" responsive={false}>
          <StatusLabel status={level} label={<Text {...strong}>{status}</Text>} />
          <Box width="1px" height={edge.medium} background="border-weak" flex={false} />
          <Box direction="row" align="baseline" gap="xxsmall" responsive={false}>
            <Text>Health score</Text>
            <HealthScore size="medium" />
          </Box>
        </Box>
      </Box>
    );
  }

  if (variant === 'banner-compact') {
    const reason = health.notes[0].map(([text]) => text).join('');
    return (
      <Box
        direction="row" align="center" gap="large" wrap round="xsmall" alignSelf="start"
        background={accountStatuses[status].background} pad="small" style={{ rowGap: edge.xxsmall }}
      >
        <Box gap="4xsmall">
          <StatusLabel status={level} label={<Text size="large" {...strong}>{status}</Text>} />
          <Text size="small">
            {score == null
              ? 'No health score yet'
              : <>Health score <Text size="small" {...strong}>{score}</Text> of 100 · {reason}</>}
          </Text>
        </Box>
        <Anchor size="small" href={`#/accounts/${slug}/summary`} label="View health details" />
      </Box>
    );
  }

  return (
    <Box direction="row" align="center" gap="xsmall" wrap>
      <StatusBadge status={account.status} />
      <Text>{account.meta}</Text>
    </Box>
  );
}

function Notes({ notes }) {
  return (
    <Box as="ul" margin="none" pad={{ left: 'medium' }}>
      {notes.map(parts => (
        <li key={parts.map(([text]) => text).join('')}>
          <Text size="small">
            {parts.map(([text, bold]) => (bold ? <Text key={text} size="small" {...strong}>{text}</Text> : text))}
          </Text>
        </li>
      ))}
    </Box>
  );
}

function CardHeader({ title, subtitle, info }) {
  return (
    <Box>
      <Box direction="row" align="center" gap="xsmall">
        <Heading level={3} margin="none">{title}</Heading>
        {info && <Info size="small" a11yTitle={`About ${title}`} />}
      </Box>
      {subtitle && <Text size="small">{subtitle}</Text>}
    </Box>
  );
}

function RangeToggle({ label, initial }) {
  const [range, setRange] = useState(initial);
  return (
    <ToggleGroup a11yTitle={label} options={ranges} value={range} onToggle={event => event.value && setRange(event.value)} />
  );
}

function ScoreCard({ title }) {
  const { health } = useDetail();
  return (
    <Card gap="medium">
      <CardHeader title={title} subtitle="Score out of 100 · updated daily" info />
      <Box gap="xsmall">
        <Box direction="row" align="center" gap="xxsmall" responsive={false}>
          <Text size="3xl" {...strong}>{health.score ?? '--'}</Text>
          <Box align="start">
            <StatusBadge status={health.status} />
            <Text size="xsmall">of 100</Text>
          </Box>
        </Box>
        <Box gap="xxsmall">
          <WideMeter
            thickness="3xsmall" round
            values={[{ value: health.score || 0, color: accountStatuses[health.status].color }]}
            aria-label={`${title} score ${health.score ?? 'not available'} of 100`}
          />
          <Box direction="row" justify="between"><Text size="small">0</Text><Text size="small">100</Text></Box>
        </Box>
        <Notes notes={health.notes} />
      </Box>
    </Card>
  );
}

function ActionRows({ items, leading, action }) {
  return (
    <List data={items} border="bottom" pad={{ horizontal: 'xsmall', vertical: 'xsmall' }}>
      {(item, index) => (
        <Box direction="row" align="center" gap="xsmall" responsive={false}>
          {leading(item, index)}
          <Box flex>
            <Text {...strong}>{item.title || item.name}</Text>
            <Text size="small" color="text-weak">{item.detail}</Text>
          </Box>
          {action && <Button icon={<LinkNext />} a11yTitle={`Open ${item.title || item.name}`} />}
        </Box>
      )}
    </List>
  );
}

function Summary({ slug }) {
  const { snapshot, nextSteps, securityGaps, permissionAnomalies, loginAnomalies } = useDetail();
  const narrow = useNarrow();
  return (
    <TabBody>
      {securityGaps.length > 0 && (
        <Notification
          status="warning"
          message={`${securityGaps.length} security configuration ${securityGaps.length === 1 ? 'gap' : 'gaps'}: ${securityGaps.join(', ')}`}
        />
      )}
      <Grid columns={narrow ? '100%' : ['1/3', 'flex']} gap="small">
        <ScoreCard title="Health" />
        <Card gap="medium">
          <CardHeader title="Account snapshot" subtitle="Plans, devices and activity" />
          <Grid columns={{ count: 'fit', size: 'xxsmall' }} gap="small">
            {snapshot.stats.map(({ label, value, suffix }) => (
              <Box key={label}>
                <Text size="small" {...strong}>{label}</Text>
                <Box direction="row" align="end" gap="xxsmall" responsive={false}>
                  <Text size="3xl" {...strong}>{value}</Text>
                  <Box pad={{ bottom: '3xsmall' }}><Text size="small">{suffix}</Text></Box>
                </Box>
              </Box>
            ))}
          </Grid>
          <Notes notes={snapshot.notes} />
        </Card>
      </Grid>
      <Box gap="small">
        <SectionHeader title="What this account should be next" />
        <ActionRows items={nextSteps} action leading={(_, index) => <Text>{index + 1}</Text>} />
      </Box>
      <Box gap="small">
        <SectionHeader title="Permission anomalies">
          <RangeToggle label="Permission anomalies time range" initial="30 days" />
        </SectionHeader>
        <Text>{permissionAnomalies}</Text>
      </Box>
      <Box gap="small">
        <SectionHeader
          title="Login anomalies"
          subtitle={`${loginAnomalies.flagged} of ${loginAnomalies.scored} scored users flagged`}
          actions={<Anchor href={`#/accounts/${slug}/user-engagement`} label="View users" />}
        />
        <ActionRows
          items={loginAnomalies.flags.map(({ title, users }) => ({ title, detail: `${users} ${users === 1 ? 'user' : 'users'}` }))}
          leading={() => <StatusCritical color="status-critical" size="small" />}
        />
      </Box>
      <ScoreCard title="Industry peer benchmarking" />
    </TabBody>
  );
}

function UserKpi({ title, value, active, rest }) {
  return (
    <Card gap="xsmall">
      <Text size="large" {...strong}>{title}</Text>
      <Box>
        <Text size="3xl" {...strong}>{value}</Text>
        <Text size="small">
          {active} <Text size="small" style={{ textDecoration: 'underline dotted' }}>active</Text>{rest}
        </Text>
      </Box>
    </Card>
  );
}

function LoginActivity() {
  const { loginActivity } = useDetail();
  const [view, setView] = useState('chart');
  return (
    <Card gap="small">
      <SectionHeader level={3} title="Monthly login activity">
        <ToggleGroup
          a11yTitle="Monthly login activity view"
          options={[
            { icon: <TableIcon />, value: 'table', tip: 'Table' },
            { icon: <ChartLine />, value: 'chart', tip: 'Chart' },
          ]}
          value={view}
          onToggle={event => event.value && setView(event.value)}
        />
      </SectionHeader>
      {view === 'chart' ? (
        <Box>
          <DataChart
            a11yTitle="Share of logins per day over the last 30 days"
            data={loginActivity}
            series={[{ property: 'label', label: 'Day' }, { property: 'share', label: 'Logins', suffix: '%' }]}
            chart={[{ property: 'share', type: 'line', thickness: '5xsmall', color: 'dataVis-categorical-10' }]}
            axis={{ y: { property: 'share', granularity: 'fine' } }}
            guide={{ y: { granularity: 'fine' } }}
            size={{ width: 'fill', height: 'xsmall' }}
            detail
          />
          <Box direction="row" justify="between" pad={{ left: 'large' }}>
            {['30 days ago', '14 days ago', 'Today'].map(label => <Text key={label} size="xsmall">{label}</Text>)}
          </Box>
        </Box>
      ) : (
        <Box height={{ max: 'small' }} overflow="auto">
          <DataTable
            columns={[
              { property: 'label', header: 'Day', primary: true },
              { property: 'share', header: 'Logins', align: 'end', render: row => `${row.share}%` },
            ]}
            data={loginActivity}
            pin
          />
        </Box>
      )}
      <Text size="small">{loginNote}</Text>
    </Card>
  );
}

function UserEngagement() {
  const { userKpis, logins, tierMeter, activeUsersNote, activeUsers } = useDetail();
  const narrow = useNarrow();
  return (
    <TabBody>
      <Grid columns={narrow ? '100%' : { count: 3, size: 'auto' }} gap="small">
        {userKpis.map(kpi => <UserKpi key={kpi.title} {...kpi} />)}
        <Card gap="xsmall">
          <Text size="large" {...strong}>Logins</Text>
          <Box width="xsmall">
            <Select a11yTitle="Logins period" size="small" options={[logins.period]} value={logins.period} />
          </Box>
          <Box direction="row" align="center" gap="xxsmall" responsive={false}>
            <Text size="3xl" {...strong}>{logins.value}</Text>
            <Box direction="row" align="center" gap="4xsmall">
              <LinkBottom size="12px" color="text-strong" />
              <Text size="xsmall" {...strong}>{logins.delta}</Text>
            </Box>
          </Box>
        </Card>
      </Grid>
      <Card gap="small">
        <SectionHeader level={3} title="Engagement tier distribution">
          <RangeToggle label="Engagement tier time range" initial="6 months" />
        </SectionHeader>
        <WideMeter
          thickness="xsmall" round max={tierMeter.max}
          values={tierMeter.tiers.map(({ value, color, label }) => ({ value, color, label }))}
          aria-label="Engagement tier distribution"
        />
        <Legend items={tierMeter.tiers} />
      </Card>
      <LoginActivity />
      <Box gap="small">
        <SectionHeader title="Most active users" subtitle={activeUsersNote} />
        <Box className="accounts-table" overflow={{ horizontal: 'auto' }}>
          <DataTable
            primaryKey="user"
            verticalAlign="top"
            data={activeUsers}
            columns={[
              { property: 'user', header: 'Users (masked)', primary: true },
              {
                property: 'roles', header: 'Role',
                render: row => (
                  <Box align="start">
                    {row.roles.map(role => <Text key={role}>{role}</Text>)}
                    <Button size="xsmall" icon={<Down />} label={`Show more (${row.more})`} />
                  </Box>
                ),
              },
              { property: 'mfa', header: 'MFA' },
              { property: 'tier', header: 'Engagement tier', render: row => <Box align="start"><Tag size="xsmall" value={row.tier} /></Box> },
              { property: 'anomaly', header: 'Login anomalies' },
              { property: 'lastAccess', header: 'Last access' },
              { property: 'accessDays', header: 'Access days (30d)', align: 'end' },
              {
                property: 'monthlyLogins', header: 'Monthly login (6m)',
                render: row => (
                  <Chart
                    type="line" values={row.monthlyLogins} color="dataVis-categorical-10" thickness="5xsmall" round
                    size={{ width: '4xsmall', height: edge.medium }}
                    aria-label={`Monthly logins trend for ${row.user}`}
                  />
                ),
              },
            ]}
          />
        </Box>
      </Box>
    </TabBody>
  );
}

function StatusLabel({ status, label, reverse }) {
  const { icon: Icon, color } = statuses[status];
  return (
    <Box direction={reverse ? 'row-reverse' : 'row'} align="center" gap="3xsmall" responsive={false}>
      <Icon color={color} size="small" />
      {typeof label === 'string' ? <Text>{label}</Text> : label}
    </Box>
  );
}

function Adoption() {
  const { adoptionBanner, adoptionChecks, provisionedApps, serviceLaunches, appEngagement } = useDetail();
  const narrow = useNarrow();
  const launches = serviceLaunches.filter(({ property }) => property);
  const total = launches.reduce((sum, { value }) => sum + value, 0);
  return (
    <TabBody>
      <Grid columns={narrow ? '100%' : ['flex', 'medium']} gap="small">
        <Card gap="small">
          <CardHeader title="Adoption checks" />
          <Notification status={adoptionBanner.status} message={adoptionBanner.message} />
          <DataTable
            primaryKey="check"
            verticalAlign="top"
            data={adoptionChecks}
            columns={[
              { property: 'check', header: 'Check', render: row => <Anchor href={window.location.hash} label={row.check} /> },
              { property: 'result', header: 'Result' },
              { property: 'status', header: 'Status', render: row => <StatusLabel status={row.status} label={row.statusLabel} /> },
            ]}
          />
        </Card>
        <Card gap="small">
          <CardHeader title="Provisioned apps" />
          <ActionRows items={provisionedApps} action leading={() => null} />
        </Card>
      </Grid>
      <Box gap="small">
        <SectionHeader title="Service launches" subtitle="Scored monthly · May – Oct 2026">
          <RangeToggle label="Service launches time range" initial="6 months" />
        </SectionHeader>
        <DataChart
          a11yTitle="Service launches by month"
          data={tierMonths.map(({ label }) => ({
            month: label,
            ...Object.fromEntries(launches.map(({ property, value }) => [property, value])),
            // Unfilled track, as drawn in Figma, up to the 4k axis.
            track: 3985 - total,
          }))}
          series={[
            { property: 'month', label: 'Month' },
            ...launches.map(({ property, label }) => ({ property, label, render: formatAxis })),
            { property: 'track', label: 'Remaining', render: formatAxis },
          ]}
          chart={[{
            type: 'bars',
            thickness: 'xxlarge',
            property: [
              ...launches.map(({ property, color }) => ({ property, color })),
              { property: 'track', color: 'background-contrast' },
            ],
          }]}
          axis={{ x: { property: 'month', granularity: 'fine' }, y: { property: launches[0].property, granularity: 'fine' } }}
          guide={{ y: { granularity: 'fine' } }}
          size={{ width: 'fill', height: 'xsmall' }}
        />
        <Legend items={serviceLaunches} />
      </Box>
      <Box gap="small">
        <SectionHeader title="Amplitude app engagement" />
        <Box width={{ max: 'xlarge' }} overflow={{ horizontal: 'auto' }}>
          <DataTable
            primaryKey="user"
            data={appEngagement}
            columns={[
              { property: 'user', header: 'Users (masked)', primary: true },
              { property: 'app', header: 'App' },
              { property: 'clicks', header: 'Clicks', align: 'end' },
              { property: 'days', header: 'Days clicked / 30', align: 'end' },
            ]}
          />
        </Box>
      </Box>
    </TabBody>
  );
}

function Configuration() {
  const { configuration } = useDetail();
  return (
    <TabBody width={{ max: 'xlarge' }}>
      <List data={configuration} border="bottom" pad={{ horizontal: 'xsmall', vertical: 'xsmall' }}>
        {item => (
          <Box direction="row" align="center" justify="between" gap="small" responsive={false}>
            <Box>
              <Text {...strong}>{item.title}</Text>
              <Text size="small" color="text-weak">{item.detail}</Text>
            </Box>
            <Box flex={false}><StatusLabel status={item.status} label={item.statusLabel} reverse /></Box>
          </Box>
        )}
      </List>
    </TabBody>
  );
}

function Subscriptions() {
  const { subscriptions } = useDetail();
  return (
    <TabBody className="accounts-table" overflow={{ horizontal: 'auto' }}>
      <DataTable
        primaryKey="id"
        data={subscriptions}
        columns={[
          { property: 'subscription', header: 'Subscription', primary: true, render: row => <Text {...strong}>{row.subscription}</Text> },
          { property: 'productType', header: 'Product type' },
          { property: 'evaluation', header: 'Evaluation' },
          { property: 'quantity', header: 'Quantity', align: 'end' },
          { property: 'endDate', header: 'End date' },
          { property: 'status', header: 'Status' },
        ]}
      />
    </TabBody>
  );
}

const content = {
  summary: Summary,
  'user-engagement': UserEngagement,
  adoption: Adoption,
  configuration: Configuration,
  subscriptions: Subscriptions,
};

export function AccountDetail({ slug, tab }) {
  const detail = getAccountDetail(slug);
  const { account } = detail;
  const [variant, setVariant] = useState(() => {
    const saved = new URLSearchParams(window.location.search).get('health')
      || window.sessionStorage.getItem('healthVariant');
    return healthVariants.some(({ value }) => value === saved) ? saved : healthVariants[0].value;
  });
  const chooseVariant = value => { window.sessionStorage.setItem('healthVariant', value); setVariant(value); };
  const activeIndex = Math.max(tabs.findIndex(({ slug }) => slug === tab), 0);
  return (
    <DetailContext.Provider value={detail}>
    <PageLayout
      title={account.name}
      subtitle={account.subtitle}
      parent={<Anchor href="#/accounts" icon={<Left />} label="Accounts" />}
      actions={<Menu label="Actions" items={[]} />}
    >
      <Box gap="medium" flex={false}>
        <HealthStatus variant={variant} slug={slug} />
        <Tabs
          justify="start"
          activeIndex={activeIndex}
          onActive={index => { window.location.hash = `#/accounts/${slug}/${tabs[index].slug}`; }}
        >
          {tabs.map(({ slug: tabSlug, title }) => {
            const Content = content[tabSlug];
            return (
              <Tab key={tabSlug} title={title}>
                <Content slug={slug} />
              </Tab>
            );
          })}
        </Tabs>
      </Box>
    </PageLayout>
    <Box
      style={{ position: 'fixed', right: edge.medium, bottom: edge.medium, zIndex: 2 }}
      background="background-front" elevation="medium" round="small" pad="small" gap="3xsmall" width="small"
    >
      <Text size="small" {...strong}>Health status exploration</Text>
      <Select
        a11yTitle="Health status exploration" size="small"
        options={healthVariants} labelKey="label" valueKey={{ key: 'value', reduce: true }}
        value={variant} onChange={({ value }) => chooseVariant(value)}
      />
    </Box>
    </DetailContext.Provider>
  );
}
