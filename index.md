# Welcome to MachineView

<div class="hero"><img src="images/machineview-logo.svg" alt="MachineView logo"><div>
<p><strong>MachineView</strong> is an HMI / SCADA system for industrial automation. You design operator screens,
connect to PLCs and smart devices, raise and record alarms, log process history, run recipes and reports, and serve
the data to other systems over MQTT and OPC UA. Everything runs in a web browser.</p></div></div>

MachineView has two modes:

- **Design mode** (the *designer*, at `/design`). Engineers set up projects, drivers, tags, screens, alarms and every
  other function here. The workspace is laid out like Visual Studio: a Solution Explorer, a Toolbox, a Properties
  window and documents that you can dock anywhere.
- **Run mode** (the *runtime*, at `/run`). Operators use the finished screens here. The runtime runs in any modern
  browser, on a PC, a panel PC or a tablet. Screens scale to fit the display, from a small touch panel to a 4K or
  ultrawide monitor.

## Where to start

<div class="cards">
<a href="getting-started.html"><strong>Getting started</strong><span>First sign-in, your first project, your first screen.</span></a>
<a href="architecture.html"><strong>System architecture</strong><span>The programs, folders, settings and ports.</span></a>
<a href="workspace.html"><strong>Designer workspace</strong><span>Menus, panels, toolbar, layouts and keyboard shortcuts.</span></a>
<a href="drivers.html"><strong>Communication drivers</strong><span>Allen-Bradley, Siemens, Modbus, Omron, Mitsubishi, OPC UA, MQTT and more.</span></a>
<a href="tags.html"><strong>Data tags</strong><span>Memory, device and MQTT tags, data types, scaling and browsing.</span></a>
<a href="diagrams.html"><strong>Diagram design</strong><span>Build operator screens with the Toolbox and Properties.</span></a>
<a href="objects.html"><strong>Display objects</strong><span>Reference for every object in the Toolbox.</span></a>
<a href="alarms.html"><strong>Alarms</strong><span>Conditions, priorities, acknowledgement, banners and sounds.</span></a>
<a href="historical.html"><strong>Historical data</strong><span>Logging, retention, compression and trends.</span></a>
<a href="runtime.html"><strong>Runtime operation</strong><span>What operators see and how they use it.</span></a>
<a href="security.html"><strong>Users and security</strong><span>Access levels 0–10, screen and control security.</span></a>
<a href="troubleshooting.html"><strong>Troubleshooting</strong><span>Common problems and how to fix them.</span></a>
</div>

## What MachineView does

| Function | Summary | Topic |
|---|---|---|
| Projects | Any number of projects on one server. Each has its own screens, tags, drivers and settings. One is the *startup project* that Run opens. | [Projects](projects.html) |
| Drivers | Native drivers for 21 protocols. No OPC server or gateway is needed in between. | [Drivers](drivers.html) |
| Tags | Memory, device and MQTT tags with 11 data types, linear scaling, folders, browse and structure (UDT) import. | [Tags](tags.html) |
| Screens | Full screens and popups built from more than 500 symbols and components. They have animation, navigation, parameters and security. | [Diagrams](diagrams.html) |
| Alarms | Several conditions per alarm (limits, deviation, rate of change) with priorities, deadband, classes, groups, four-state acknowledgement and spoken or WAV sounds. | [Alarms](alarms.html) |
| Historian | Periodic or on-change logging with per-tag retention and automatic compression, shown in trends. | [Historical](historical.html) |
| Reports | Letter-page reports designed like screens. They are produced as PDF on request, on a schedule or on a tag event, then saved, e-mailed or printed. | [Reports](reports.html) |
| Recipes | Named sets of setpoints. Operators select, edit, upload and download them on the screens. | [Recipes](recipes.html) |
| Expressions | Formulas over tags that write their result to a tag. They have 60+ functions, IF and CASE. | [Expressions](expressions.html) |
| E-mail alerts | Messages on tag conditions, alarms, dates or times of day, sent through your SMTP server. | [Email alerts](email-alerts.html) |
| MQTT broker | A built-in MQTT 3.1.1 / 5.0 broker per project, with optional TLS and client certificates. Devices publish straight to MachineView. | [MQTT broker](mqtt.html) |
| OPC UA server | A built-in OPC UA server per project, with security policies, trusted client certificates and certificate users. It exposes the project's tags to other systems. | [OPC UA server](opcua.html) |
| Certificates | One certificate store for TLS and OPC UA, and the web server's HTTPS certificate: from IT, Let's Encrypt, or MachineView's own certificate authority. | [Certificates](certificates.html) |
| Runtime app | The runtime installed as an app (PWA) on PCs, tablets and phones, with its own window and icon. | [Runtime app (PWA)](pwa.html) |
| Redundancy | A primary and a secondary server with automatic failover and replication. | [Redundancy](redundancy.html) |
| Backups | Daily automatic and manual project backups, and restore. | [Projects](projects.html#backup-and-restore) |
| Diagnostic Assistant | An offline assistant that answers from the help, the project, live status and the logs. | [Diagnostic Assistant](ai-assistant.html) |
| Git / GitHub | Each project in its own Git repository: commit, history, restore, branches, push and pull to GitHub. | [Git and GitHub](git.html) |

## Conventions in this documentation

- **Bold** text names something you click or type: a menu, button, field or option.
- **File → Project Backup...** means: open the **File** menu and choose **Project Backup...**.
- `C:\MachineView` is the default *data folder*. Your system may use another folder (see
  [System architecture](architecture.html#the-data-folder)).
- Keys are shown like <kbd>Ctrl</kbd>+<kbd>S</kbd>.

!!! warning "Safety"
    MachineView is a supervisory system. It is **not** a safety system. Emergency stops, guards, interlocks and other
    safety functions must be done in the PLC and in hard-wired safety circuits, never only on an HMI screen. Test every
    write, recipe download and command on a test system before you use it on production equipment.

## Searching this help

Type in **Search the documentation** at the top left. Search finds every section that contains all the words you
type. Press <kbd>Enter</kbd> to open the first result, or <kbd>Esc</kbd> to clear the search. Press <kbd>/</kbd> on any page to
jump to the search box.
