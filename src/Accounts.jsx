import { useMemo, useState } from 'react';
import {
  Anchor, Box, DataChart, DataTable, Grid, Text, ToggleGroup,
} from 'grommet';
import { PageLayout } from './PageLayout';
import { Card, Legend, SectionHeader } from './shared';
import { accountHref } from './detailData';
import { engagementScores, engagementTiers, kpis, tierMonths } from './data';

const ranges = { '30 days': 1, '3 months': 3, '6 months': 6, '12 months': 12 };
const scoreViews = ['Most engaged users', 'Least engaged admins', 'Average engagement score'];
const accountColumn = {
  property: 'account', header: 'Account', primary: true,
  render: row => <Anchor href={accountHref(row.account)} label={row.account} />,
};
const formatScore = value => value.toFixed(1);
const formatAxis = value => (value && value % 1000 === 0 ? `${value / 1000}k` : value.toLocaleString());

export function Kpi({ title, value, suffix, detail }) {
  return (
    <Card gap="xsmall">
      <Text size="large" weight={500} color="text-strong">{title}</Text>
      <Box gap="xxsmall">
        <Box direction="row" align="end" gap="xxsmall" responsive={false}>
          <Text size="3xl" weight={500} color="text-strong">{value}</Text>
          {suffix && <Box pad={{ bottom: '3xsmall' }}><Text size="small">{suffix}</Text></Box>}
        </Box>
        <Text>{detail}</Text>
      </Box>
    </Card>
  );
}

function TierDistribution() {
  const [range, setRange] = useState('6 months');
  const months = tierMonths.slice(-ranges[range]);
  const data = months.map(month => ({
    month: month.label,
    ...Object.fromEntries(engagementTiers.map(tier => [tier.property, tier.value])),
  }));
  const period = months.length > 1
    ? `${months[0].short} – ${months[months.length - 1].short} 2026`
    : `${months[0].short} 2026`;

  return (
    <Box gap="small">
      <SectionHeader title="Engagement tier distribution" subtitle={`Scored monthly · ${period}`}>
        <ToggleGroup
          a11yTitle="Time range"
          options={Object.keys(ranges)}
          value={range}
          onToggle={event => event.value && setRange(event.value)}
        />
      </SectionHeader>
      <DataChart
        a11yTitle="Engagement tier distribution by month"
        data={data}
        series={[
          { property: 'month', label: 'Month' },
          ...engagementTiers.map(({ property, label }) => ({ property, label, render: formatAxis })),
        ]}
        chart={[{
          type: 'bars',
          thickness: 'xlarge',
          property: engagementTiers.map(({ property, color }) => ({ property, color })),
        }]}
        axis={{ x: { property: 'month', granularity: 'fine' }, y: { property: engagementTiers[0].property, granularity: 'fine' } }}
        guide={{ y: { granularity: 'fine' } }}
        size={{ width: 'fill', height: 'xsmall' }}
        detail
      />
      <Legend items={engagementTiers} />
    </Box>
  );
}

function EngagementScore() {
  const [view, setView] = useState(scoreViews[0]);
  const averages = useMemo(() => Object.values(engagementScores.reduce((groups, { account, score }) => {
    const group = groups[account] || { account, users: 0, total: 0 };
    return { ...groups, [account]: { ...group, users: group.users + 1, total: group.total + score } };
  }, {})).map(group => ({ ...group, score: group.total / group.users })), []);

  const average = view === scoreViews[2];
  const rows = average
    ? averages
    : view === scoreViews[1]
      ? engagementScores.filter(row => row.role === 'Admin').sort((a, b) => a.score - b.score)
      : engagementScores;
  const columns = average
    ? [
      accountColumn,
      { property: 'users', header: 'Users', align: 'end' },
      { property: 'score', header: 'Average score', align: 'end', render: row => formatScore(row.score) },
    ]
    : [
      accountColumn,
      { property: 'role', header: 'Role' },
      { property: 'user', header: 'Users (masked)' },
      { property: 'score', header: 'Score', align: 'end', render: row => formatScore(row.score) },
    ];

  return (
    <Box gap="small">
      <SectionHeader title="Engagement score">
        <ToggleGroup
          a11yTitle="Engagement score view"
          options={scoreViews}
          value={view}
          onToggle={event => event.value && setView(event.value)}
        />
      </SectionHeader>
      <Box overflow={{ horizontal: 'auto' }}>
        <DataTable
          key={average ? 'average' : 'users'}
          columns={columns}
          data={rows}
          primaryKey={average ? 'account' : 'id'}
          verticalAlign="top"
        />
      </Box>
    </Box>
  );
}

export function Accounts() {
  return (
    <PageLayout title="Accounts">
      <Grid columns={{ count: 'fit', size: 'xsmall' }} gap="small">
        {kpis.map(kpi => <Kpi key={kpi.title} {...kpi} />)}
      </Grid>
      <TierDistribution />
      <EngagementScore />
    </PageLayout>
  );
}
