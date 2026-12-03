# design-to-code
Design to Code: turning HPE Figma designs into working prototypes built on the HPE Design System.

## Sales Cockpit

Run `npm install` and `npm run dev`. Pushes to `main` deploy the built site to GitHub Pages through `.github/workflows/pages.yml`. The overview is based on [Dashboard - Overview](https://www.figma.com/design/mNCeAPPHJ2E8NtLaJlqSpM/Sales-Cockpit?node-id=247-11347). Data is a static transcription of the Figma example, not a live service. Account links filter the overview table; detail pages are not yet implemented. The Figma frame displays a count of 16 items but contains 15 account rows; the prototype preserves that discrepancy.

The Accounts page (`#/accounts`) is based on [Data Collection - Accounts](https://www.figma.com/design/mNCeAPPHJ2E8NtLaJlqSpM/Sales-Cockpit?node-id=251-18899). Its chart has no numeric values in Figma, so bar values are approximated from the segment heights on the 4k axis and repeat each month; legend shares are the Figma text. The range toggle shows the last 1, 3 or 6 of the 6 scored months, the engagement score toggles re-sort or average the 10 Figma rows. Both pages share the page header and footer in `src/PageLayout.jsx`.

The record detail page (`#/accounts/<account>`, opened from any account name on the Overview or Accounts page) is based on the 5 Details frames in the same [Figma section](https://www.figma.com/design/mNCeAPPHJ2E8NtLaJlqSpM/Sales-Cockpit?node-id=251-17825), one per tab: Summary, User engagement, Adoption, Configuration and Subscriptions. Only Northwind Telecom has detail content in Figma. Every other account shows generated sample data from `sampleDetail` in `src/detailData.js`: it is seeded by the account name, so it stays the same between reloads, and reuses the account's Overview row (status, score, devices, paid subscriptions, last login, industry) where one exists. Customer names, user emails, flagged-by names and the workspace ID in this repository are fictional replacements for the values in the Figma example. Notes on what Figma does not define:

- Chart and meter values are approximated from the drawn geometry (login line, engagement tier meter, service launches bars); legend text is transcribed as is.
- Role cells are flattened vectors in Figma, so roles are read from the render and stay truncated. "Show more", the Actions menu, the arrow buttons, the check links and the time range toggles have no defined behaviour or content yet.
- The footer and Actions menu appear on every tab for consistency, although Figma omits them on some frames.

The app uses the current published Grommet, HPE theme, token and icon packages. The upstream `NavigationMenu` is not published as a standalone package, so its source is vendored unmodified from [HPE Design System](https://github.com/grommet/hpe-design-system/tree/1876d0cad214f04657764db7b48730b5f207efff/shared/aries-core/src/js/components/core/NavigationMenu), commit `1876d0cad214f04657764db7b48730b5f207efff` (Apache-2.0; license in `src/vendor/LICENSE`). Review that source and the pinned dependencies when updating the design. Changes in Figma or upstream do not automatically synchronize.
