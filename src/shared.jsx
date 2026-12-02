import { Box, Heading, Text } from 'grommet';
import { hpe } from 'grommet-theme-hpe';

export const edge = hpe.global.edgeSize;

export function Card(props) {
  return <Box background="background-back" round="medium" pad="medium" {...props} />;
}

export function SectionHeader({ title, subtitle, level = 2, children }) {
  return (
    <Box direction="row" align="center" justify="between" gap="xsmall" wrap style={{ rowGap: edge.xsmall }}>
      <Box>
        <Heading level={level} margin="none">{title}</Heading>
        {subtitle && <Text>{subtitle}</Text>}
      </Box>
      {children}
    </Box>
  );
}

export function Legend({ items }) {
  return (
    <Box direction="row" gap="large" wrap style={{ rowGap: edge.xxsmall }}>
      {items.map(({ label, color, share }) => (
        <Box key={label} direction="row" align="center" gap="small" responsive={false}>
          <Box direction="row" align="center" gap="3xsmall">
            <Box width="14px" height="14px" round="xxsmall" background={color} flex={false} />
            <Text size="small">{label}</Text>
          </Box>
          <Text size="small" weight={500}>{share}</Text>
        </Box>
      ))}
    </Box>
  );
}
