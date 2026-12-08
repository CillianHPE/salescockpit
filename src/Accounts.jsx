import {
  Anchor, Box, Data, DataFilters, DataSearch, DataSummary, DataTable, Meter, Text, Toolbar,
} from 'grommet';
import {
  StatusCritical, StatusGood, StatusUnknown, StatusWarning,
} from '@hpe-design/icons-grommet';
import { PageLayout } from './PageLayout';
import { accountHref } from './detailData';
import { accounts } from './data';

export const statusIcons = {
  'At risk': StatusCritical,
  Neutral: StatusWarning,
  Healthy: StatusGood,
  'Not scored': StatusUnknown,
};
export const statusColors = {
  'At risk': 'status-critical',
  Neutral: 'status-warning',
  Healthy: 'status-ok',
  'Not scored': 'status-unknown',
};

function Status({ status }) {
  const Icon = statusIcons[status];
  return (
    <Box direction="row" align="center" gap="3xsmall" responsive={false}>
      <Icon color={statusColors[status]} size="small" /><Text>{status}</Text>
    </Box>
  );
}

const columns = [
  { property: 'name', header: 'Account', primary: true, render: row => <Anchor href={accountHref(row.name)} label={row.name} /> },
  {
    property: 'score', header: 'Health score',
    render: row => (
      <Box direction="row" align="center" gap="xsmall" responsive={false}>
        <Box flex={false}>
          <Meter type="bar" size="5xsmall" thickness="4xsmall" values={[{ value: row.score || 0, color: statusColors[row.status] }]} />
        </Box>
        <Text>{row.score == null ? '--' : `${row.score}%`}</Text>
      </Box>
    ),
  },
  { property: 'status', header: 'Account status', render: row => <Status status={row.status} /> },
  { property: 'paid', header: 'Paid subscription', align: 'end' },
  { property: 'renewal', header: 'Renewal' },
  { property: 'devices', header: 'Devices' },
  { property: 'lastLogin', header: 'Last login' },
  { property: 'industry', header: 'Industry' },
  { property: 'adoption', header: 'User adoption status' },
];

// The hub of the hub and spoke navigation: pick an account here to open its details page.
export function Accounts() {
  return (
    <PageLayout title="Accounts">
      <Data
        data={accounts}
        properties={{
          name: { label: 'Account', filter: false },
          status: { label: 'Account status', options: Object.keys(statusIcons) },
          industry: { label: 'Industry' },
          adoption: { label: 'User adoption status' },
        }}
      >
        <Toolbar>
          <DataSearch placeholder="Search accounts" />
          <DataFilters layer />
        </Toolbar>
        <DataSummary />
        <Box className="accounts-table" overflow={{ horizontal: 'auto' }}>
          <DataTable columns={columns} primaryKey="name" verticalAlign="top" />
        </Box>
      </Data>
    </PageLayout>
  );
}
