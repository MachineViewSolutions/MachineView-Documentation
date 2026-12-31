# System architecture and installation

This topic explains how MachineView is built and where it keeps its files. It also covers the settings an
administrator or system integrator may need to change.

## The programs

MachineView runs as five programs on the server computer. They start together and find each other by themselves.

| Program | What it does |
|---|---|
| **MachineView.Server** | The web server. It serves the designer (`/design`), the browser runtime (`/run`), sign-in, the help (`/help`) and the runtime API. |
| **MachineView.HubService** | The data hub. It runs every driver and reads each device tag once for everybody. It also evaluates expressions, checks e-mail alerts, runs scheduled reports, and hosts the per-project MQTT brokers and OPC UA servers. |
| **MachineView.AlarmService** | Evaluates every alarm on each new value and records alarm events and acknowledgements in the project's alarm database. |
| **MachineView.HistoricalService** | Logs the tags set up in Historical into monthly databases, compresses older data and deletes data past its retention. |
| **MachineView.AIService** | Optional. Runs the Diagnostic Assistant's offline AI model (a `.gguf` file in `AI\Models`) on `http://localhost:5110`, local only. Needed only when the assistant is set to answer with AI. |

```
 Browsers (designer, operator screens)
            │  HTTPS
            ▼
 ┌──────────────────────┐   SignalR (localhost:5100, access key)   ┌────────────────────────┐
 │  MachineView.Server  │◄────────────────────────────────────────►│ MachineView.HubService │──► PLCs / devices
 └──────────────────────┘                     ▲      ▲             │  drivers, MQTT broker, │◄── MQTT devices
                                              │      │             │  OPC UA server         │◄── OPC UA clients
                        MachineView.AlarmService  MachineView.HistoricalService
```

### How the hub works

- **One read for everybody.** Each program tells the hub which tags it needs: the Server needs the tags of the
  screens that are open, the AlarmService the tags of every alarm, and the HistoricalService every logged tag. The
  hub reads each tag once, at the fastest rate anyone asked for, and sends each program only the values it asked for,
  when they change.
- **Scan classes.** The rates are rounded down to fixed scan classes (100, 250, 500, 1000, 2000, 5000 ms ...). A tag
  is never read faster than its driver's **Poll rate**.
- **Batch reads.** Tags of one driver are read together with as few requests as the protocol allows. Some protocols
  read many tags in one request: Logix and Omron CIP multi-service packets, TwinCAT sum reads, OPC UA multi-node
  reads, S7 Plus multi-variable reads. Others read neighbouring addresses as blocks: Modbus, Melsec, Keyence, FINS,
  GE SRTP, LS XGT, Toyopuc, PCCC and S7.
- **Connections.** By default a driver uses one connection for up to 1000 tags. When a connection cannot keep up,
  it opens a second one (most PLCs accept only a few connections). A lost connection is reopened with a growing
  delay of 1 to 30 seconds. Meanwhile its tags show bad quality.
- **Writes** from screens, recipes and expressions go to the connection that reads the tag. They are done between
  reads, and the tag is read back at once.
- **Reload.** When you save drivers, tags, alarms, expressions or e-mail alerts in the designer, the hub and the
  services reload them within a moment. Only the drivers that changed restart. As a safety net they also reload
  every 30 seconds.

### Startup order and reconnects

The programs can start in any order. Each one keeps trying to reach the hub every 1–10 seconds until it is there. It
reconnects by itself whenever the connection drops and sends its subscriptions again. The status bar of the designer
shows **Hub connected (n)**, where *n* is the number of connected programs.

The hub accepts connections from the local computer only (`http://localhost:5100`). On its first start it creates an
access key, `Hub.key`, in the data folder, and the other programs send this key when they connect. To issue a new key,
delete `Hub.key` and restart all MachineView programs.

## The data folder

All configuration and data live in one folder, by default **`C:\MachineView`**:

| Path | Contents |
|---|---|
| `Users.json` | Users (password and PIN hashes), access levels and their descriptions |
| `Startup.json` | The startup project |
| `Events.db` | The event (audit) log: sign-ins, changes, writes, acknowledgements |
| `Hub.key` | The hub access key |
| `Keys\` | Encryption keys used for stored passwords (SMTP), protected for this computer |
| `Logs\` | Daily diagnostic logs of each program, kept 30 days |
| `AI\` | The Diagnostic Assistant's settings (`AiSettings.json`) and its offline model files (`Models\*.gguf`) |
| `Backups\` | Project backups (.zip) |
| `Certificates\` | The certificate store (`own`, `trusted`, `issuers`, `rejected`), the HTTPS server certificate choice (`Server.json`) and the MachineView certificate authority (`authority\`, keep private) - see [Certificates](certificates.html) |
| `Documentation\` | This help |
| `Git.json`, `Git\` | The GitHub account, and each project's Git working copy (see [Git and GitHub](git.html)) |
| `Licensing\` | The license agreement, `MachineView_EULA.html` (Help → License Agreement, at `/licensing`) |
| `Projects\{Project}\` | One folder per project (see [Files and folders reference](files.html)) |
| `Redundancy.json`, `RedundancyState.json` | Redundancy pairing and the active / standby state of this computer |

To use another folder, set `MachineView:RootPath` in the `appsettings.json` file of **every MachineView program**, or set the
environment variable `MachineView__RootPath`. They must all use the same folder.

!!! warning
    Run only one set of MachineView programs per data folder. Two servers that share one folder would overwrite
    each other's users and settings. For two servers, use [Redundancy](redundancy.html).

## The documentation folder

Help → **Documentation** opens this help from `C:\MachineView\Documentation` at the address `/help`. The installer
copies the help files there. To update the help by hand, copy the new files (`index.html`, `help.css`, `help.js`,
`search-index.js`, the topic `.html` and `.md` files and the `images` folder) into that folder, and then reload the
page. A `help` sub folder that holds `index.html` also works. If the folder is empty, `/help` shows a page that says
the documentation is not installed.

## Settings (appsettings.json)

Each program has an `appsettings.json` next to its program file. The MachineView settings are in the `MachineView`
section.

| Setting | Program | Default | Meaning |
|---|---|---|---|
| `RootPath` | all | `C:\MachineView` | The data folder |
| `Hub:Url` | all | `http://localhost:5100` | The hub address; use the same value in every program |
| `RunClient` | Server | `WebAssembly` | Which runtime **Run** opens: `WebAssembly` (`/run`, runs in the browser) or `Server` (`/run-server`, runs on the server) |
| `RunViewWithoutSignIn` | Server | `true` | Operators may *view* screens without signing in. With `false`, the runtime needs a sign-in for everything. |
| `Runtime:BackgroundRateMs` | HubService | 1000 | Read rate of tags the hub itself needs (expression inputs, e-mail alert tags) |
| `Runtime:MaxTagsPerConnection` | HubService | 1000 | Tags per driver connection |
| `Runtime:MaxConnectionsPerDriver` | HubService | 2 | Most connections opened to one device |
| `Runtime:ConnectTimeoutSeconds` | HubService | 10 | Time allowed to connect to a device |
| `Runtime:ReloadSeconds` | HubService | 30 | Safety-net reload of the configuration |
| `Runtime:KeepPollingSeconds` | HubService | 10 | How long a tag nobody needs is still read (so going back to a screen is instant) |
| `Hub:AlarmRateMs` | AlarmService | 1000 | Read rate of alarm tags |
| `Alarms:KeepUncompressedDays` | AlarmService | 30 | Alarm events older than this are compressed |
| `Historical:KeepUncompressedHours` | HistoricalService | 2 | Logged samples older than this are compressed |

Restart the program after changing its `appsettings.json`.

**Site settings.** An installed MachineView also reads `C:\ProgramData\MachineView\MachineView.json` (Linux:
`/etc/machineview/machineview.json`), written by the installer: the data folder and the web server's address and
certificate (`MachineView:Server:Kestrel`). It wins over `appsettings.json`, so an upgrade can replace the programs'
`appsettings.json` without losing them. See [Installing, upgrading and removing](installation.html).

## Addresses (URLs)

| Address | Page |
|---|---|
| `/` | The startup project's runtime. When there is no startup project, the designer opens. |
| `/design` | The designer (sign-in required) |
| `/run`, `/run/{project}`, `/run/{project}/{diagram}` | The browser runtime: the startup project, a project's Main diagram, or a given diagram |
| `/run-server/{project}[/{diagram}]` | The server runtime (fallback) |
| `/login`, `/reset`, `/setup` | Sign in; reset a password with the recovery PIN; create the first administrator |
| `/help` | This documentation |
| `/trust` | How a device trusts the server's HTTPS certificate (download, fingerprint, steps); see [Certificates](certificates.html#trusting-the-server-on-a-device) |
| `/run/manifest.webmanifest`, `/run/service-worker.js` | The installable runtime app (see [Runtime app (PWA)](pwa.html)) |
| `/licensing` | The license agreement |
| `http://localhost:5100/` | Hub status (connected programs), on the server computer only |
| `http://localhost:5100/runtime` | Driver and scan status, on the server computer only |

## The browser runtime and the server runtime

MachineView has two ways to show operator screens. Both show the same screens.

- **Browser runtime** (`/run`, the default) runs in the operator's browser (WebAssembly). The server only sends data,
  so this way scales to many operator stations. During a redundancy failover, the screen moves to the other server
  by itself.
- **Server runtime** (`/run-server`) runs on the server and draws the screens there. It is the fallback when
  WebAssembly cannot be used.

## Network and firewall

- Operator and engineering stations need to reach the **web server's HTTPS port**.
- The server needs to reach your **PLCs and devices** on their protocol ports (for example 44818 EtherNet/IP,
  502 Modbus TCP, 102 S7, 48898 ADS, 9600 FINS, 4840 OPC UA).
- Open the **MQTT broker** port (default 1883) and the **OPC UA server** port (default 4840) only when devices or
  clients on the network need them, and turn on **Accept devices from the network** (MQTT) or **Accept clients from
  the network** (OPC UA) in their settings.
- For [redundancy](redundancy.html), the two servers must reach each other's HTTPS port.
- The hub port 5100 is local to the server and does not need to be opened.
