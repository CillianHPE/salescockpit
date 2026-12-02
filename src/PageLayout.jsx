import { Box, Button, Footer, Page, PageContent, PageHeader, Text } from 'grommet';

export function PageLayout({ children, ...header }) {
  return (
    <Page kind="wide" fill="horizontal" flex={false}>
      <PageContent>
        <PageHeader {...header} />
        <Box gap="xlarge">
          {children}
          <Footer pad={{ vertical: 'xsmall' }}>
            <Text size="small">© 2026 Hewlett Packard Enterprise Development LP</Text>
            <Button size="small" label="Data information" />
          </Footer>
        </Box>
      </PageContent>
    </Page>
  );
}
