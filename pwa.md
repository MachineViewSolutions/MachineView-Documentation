# Runtime app (PWA)

The browser runtime can be installed on a PC, tablet or phone as an app (a *progressive web app*, PWA). The app is
the same runtime as `/run`, in its own window:

- No address bar or browser tabs: the screens use the whole window, and operators cannot wander off to other sites.
- Its own icon on the desktop, in the Start menu or taskbar, or on the home screen.
- A quick start: the browser keeps the runtime's program files, so they are not downloaded again on every start.
- Opens the startup project, signs in and out without reloading (**Login** / **Logout**), and updates the screens when a
  diagram, tag, image, recipe or alarm is changed on the server, like the browser runtime.

**Design**, sign-in and Help open inside the same app window as well (for users allowed to design).

It still needs the server for every value. If the server cannot be reached when the app opens (or a page is loaded),
the app shows its own **Cannot reach the MachineView server** page instead of the browser's error, with the server's
address. It tries again by itself (every 5 to 30 seconds, or at once with **Try now**) and opens the page as soon as
the server answers - useful for panel PCs that start before the server. While a runtime screen is open, a lost
connection shows **Server not connected** on the screen and reconnects by itself.

## Browsers

| Browser | Install |
|---|---|
| **Google Chrome**, **Microsoft Edge** (Windows, macOS, Linux, ChromeOS, Android) | **Preferred.** **Install** next to the user, or the browser's own install icon in the address bar |
| **Safari** on iPhone and iPad | **Share → Add to Home Screen** (the runtime's **Install** button shows these steps) |
| **Mozilla Firefox** (desktop) | Firefox does not install web apps by itself. Install the add-on [PWAs for Firefox](https://addons.mozilla.org/en-US/firefox/addon/pwas-for-firefox/) and the small native program it asks for, then install MachineView from the add-on's toolbar button |
| Other browsers | Use the runtime in the browser, or install Chrome or Edge |

Google Chrome and Microsoft Edge are the preferred browsers for the runtime app: they install it directly, keep it up
to date, and are the browsers MachineView is tested with. *PWAs for Firefox* is a third-party add-on, not part of
MachineView; on Linux it does not work with the Flatpak version of Firefox.

## The certificate comes first

Browsers install apps only from a server whose **HTTPS certificate they trust**. Clicking through the certificate
warning ("Advanced → Proceed") is not enough: the browser then refuses the app's background worker, and offers no
install. So before installing, the device must trust the server's certificate. Which steps that takes depends on
where the certificate comes from (**Tools → Certificates → HTTPS Server**, see
[Certificates](certificates.html#https-server-certificate)):

| Server certificate | What the device needs |
|---|---|
| A **public** certificate (for example Let's Encrypt, renewed into a file by an ACME client) | Nothing. Open the server by its name, for example `https://mv.plant.example.com`. |
| A certificate from your **company's certificate authority** | Nothing on PCs that already trust it (domain-joined PCs, through Group Policy). Other devices: your IT department's root certificate. |
| The **MachineView certificate authority** | Trust MachineView's root certificate **once**, from the trust page. Every renewal of the server's certificate is then trusted too. |
| The installer's **self-signed** certificate | Trust that certificate from the trust page. Better: switch to the MachineView certificate authority, which is renewed by itself and covers every name and address of the server. |

When the device does not trust the certificate, the runtime shows **Trust this server** instead of **Install**. It opens
the trust page, `https://<server>/trust`: the certificate to trust, its SHA-256 fingerprint, and the steps for Windows,
macOS, iPhone and iPad, Android, Linux / ChromeOS and Firefox. Compare the fingerprint with the one in **Tools →
Certificates → HTTPS Server** (or ask your administrator) before trusting it. On the way to the trust page the browser
shows its certificate warning once.

!!! warning "Browsers that clear site data on close"
    The app keeps a small background script in the browser (it shows the *Cannot reach the MachineView server* page
    and starts the app quickly). Edge or Chrome set to **clear cookies and site data when the browser closes** - a
    setting, or a company policy - delete it every time the app is closed: the app then shows the browser's own
    *can't reach this page* error instead, and may sign users out. Add an exception for the MachineView server:

    - **Edge**: `edge://settings/content/cookies` → **Allow** → **Add** `[*.]scada01` (the server's name or IP address,
      for example `[*.]localhost` on the server itself). Check `edge://settings/clearBrowsingDataOnClose` too.
    - **Chrome**: `chrome://settings/cookies` → **Sites that can always use cookies** → **Add**, with
      **Including third-party cookies on this site** off.
    - **Company PCs**: ask IT to add the server to the `CookiesAllowedForUrls` policy (Edge and Chrome), so
      `ClearBrowsingDataOnExit` / `DefaultCookiesSetting` do not apply to it.

    To check: with the server stopped, open `edge://serviceworker-internals` (or `chrome://serviceworker-internals`)
    after closing and reopening the browser; the MachineView server's address must still be listed.

!!! note
    The certificate must also cover the address the device uses. The MachineView certificate authority covers every
    name and IPv4 address of the server, plus the names added in **More names / IPs**. A public certificate covers
    only its domain name, so devices must use that name, not the IP address.

On the server PC itself, a runtime opened as `https://localhost` while developing usually needs nothing: Visual
Studio's development certificate is already trusted there.

## Installing

1. Open the runtime in Chrome or Edge: `https://<server>/run`.
2. If **Trust this server** is shown, follow the trust page, then reload the runtime.
3. Select **Install** (next to the user) and confirm the browser's prompt.

The app appears as **MachineView - <server name>** (for example *MachineView - SCADA01*; **MachineView** under home-screen icons) with the MachineView icon. Windows: in the Start menu and, if chosen, on the desktop
and taskbar. Android: on the home screen and in the app drawer. To start it with Windows, Edge offers *Start
automatically on device login* in the app's settings (`edge://apps`).

For many PCs, push the root certificate with Group Policy, and install the app with the browser's policies
(Chrome / Edge `WebAppInstallForceList`) so operators do not have to.

## Updates and removal

- **Updates**: when the server is upgraded, the app loads the new version by itself the next time it starts (or reloads
  once if it is open). There is nothing to install on the devices.
- **Several servers**: each server is a separate app; install the runtime from each.
- **Remove**: in the app's window menu (⋮) select **Uninstall MachineView**, or remove it like any app (Windows
  Settings → Apps; Android: long-press the icon). Chrome: `chrome://apps`, Edge: `edge://apps`.

## No Install button?

| Cause | What to do |
|---|---|
| **Trust this server** is shown | The device does not trust the certificate: follow the trust page |
| The page opened with `http://` | Use `https://` |
| Already installed | Open it from its icon; the browser's menu shows **Open in MachineView** |
| Firefox without the add-on, or another browser | Use Chrome or Edge (or the Firefox add-on above) |
| iPhone / iPad | Use Safari's **Share → Add to Home Screen** |
| The browser recently declined the prompt | Use the install icon in the address bar, or the browser menu → **Install MachineView** |
| The server runs the server runtime (`/run-server`) | Only the browser runtime (`/run`, the default) can be installed |

## The app shows the browser's error instead of its own page

When the server cannot be reached, the app should show **Cannot reach the MachineView server**. If it shows the
browser's *can't reach this page* (`ERR_CONNECTION_REFUSED`) instead, the browser lost the app's background script:

| Cause | What to do |
|---|---|
| The browser clears cookies and site data when it closes (setting or company policy) | Add the exception described under [The certificate comes first](#the-certificate-comes-first) |
| The app was installed from the browser Visual Studio opens for debugging | That browser has its own temporary profile. Install the app from a normal browser window, or turn off *Enable JavaScript debugging for ASP.NET* in Visual Studio |
| The app was not opened since the server was upgraded | Open it once while the server runs |
