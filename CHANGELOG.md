# Changelog

## 1.5.1-rc.7 (release candidate)

### Fixes

- Select focuses the address bar again after the plugin was installed or updated from Decky's settings. The address bar is set up again when the browser opens if that failed while the plugin loaded.
- The Browser and Steamcord menu entries come back on their own if the shared menu gave up looking for Steam's menu, which could happen when Decky reloaded every plugin while its settings were open.
- A on a website's text box opens the keyboard again after B closed it, also when R5 / L5 reached the text box from the tab bar.
- R5 / L5 move to the next / previous link again. The keys now go straight to the page, not to whatever part of Steam has focus.

### Changed

- Tabs look like browser tabs: lined up from the left next to the LB icon, rounded at the top, with the selected tab lighter and a blue line on the focused one, and clear of the L1 / R1 icons.
- The Steam menu entry now uses Steamcord's shared menu module, so Browser sits next to Steamcord and the two plugins don't patch the menu separately. It still shows the tab count and glows while the browser is open. Its position follows Steamcord's menu position setting, so the browser's own Menu Position setting and the menu entry's Kill Browser button are gone (Kill Browser is still in Quick Access).

## 1.5.0

First version of the Web Browser Plus fork, based on Lexodeus's 1.4.3-4.

### Added

- An **Open Browser** button in Quick Access that shows how many tabs are open.
- An **Update** button in Quick Access when there's a new release.
- **Add to Default Tabs** asks first, and won't add a page twice.
- The address bar follows links and tab switches.

### Fixes

- The browser opens even if Steam loaded the plugin before its own window was ready.
- The first-run warning and QR code windows are no longer blank (by GeorgeElRaed).
- L4 no longer fails on a tab with nothing to go back to.
- The footer names the right buttons for L4, R4, L5 and R5.

## 1.4.3-4 (2026-12-21)

### Fixes

- The browser opens again on the new Steam client (SteamOS 3.9.8, Decky 4), where it crashed with an error page.
- The on-screen keyboard no longer opens hidden behind the page with the Transparent Keyboard theme.
- Browser tabs stay connected on Decky 4 instead of dropping and reconnecting every 5 seconds.

## 1.4.3-3 (2026-10-18)

- The Menu Position numbers now match where Browser appears in the Steam menu, counting other plugins' entries and skipping entries a theme hides.

### Fixes

- The browser works again on Decky Loader 3.3.0, where its settings, favourites and history stopped loading.
- The Browser entry lands in the right place alongside Spotify and Discord with themes that hide menu entries, wherever it's placed.
- When Spotify or Discord is set to the same menu position as Browser, Browser keeps its spot and theirs goes right below it.
- After Web Browser reloads or updates, the Browser entry goes straight to your chosen menu position instead of starting in the default one.

## 1.4.3-2 (2026-10-16)

### Fixes

- The Browser, Spotify and Discord entries in the Steam menu now always appear in the same order, so CSS Loader themes that hide menu entries (like Main Menu Hide Tabs) hide the right one.
- Reloading the Web Browser plugin no longer removes other plugins' entries from the Steam menu.

## 1.4.3-1 (2026-10-16)

### Fixes

- The Browser entry in the Steam menu now stays in the position you chose, even when games are running.
- The top of the screen no longer turns into a black bar of error text after opening the browser on the latest SteamOS, and the browser's address bar works again.
- Tapping a text box that a page has already selected, like Google's search box, now brings up the on-screen keyboard.
- The on-screen keyboard is no longer hidden behind web pages when using a keyboard theme such as CSS Loader's Transparent Keyboard.
