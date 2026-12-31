# Files and folders reference

Everything MachineView stores is in the data folder, by default `C:\MachineView`. This reference helps with
backups, support and troubleshooting.

!!! warning
    Change these files only with MachineView itself, unless this help or support tells you otherwise. Stop all
    MachineView programs before you copy or replace database files by hand.

## The data folder

```
C:\MachineView
├─ Users.json                 users, password and PIN hashes, access level names
├─ Startup.json               the startup project
├─ Events.db                  event (audit) log - SQLite
├─ Hub.key                    access key between the MachineView programs
├─ Redundancy.json            redundancy pairings (partner certificates)
├─ RedundancyState.json       active / standby state of this computer
├─ Keys\                      encryption keys for stored passwords (this computer only)
├─ Logs\                      MachineView-, HubService-, AlarmService-, HistoricalService-yyyyMMdd.log (30 days)
├─ Backups\                   project backups: {Project}_{date_time}.zip, {Project}_auto_{date_time}.zip
├─ Certificates\              certificate store (see Certificates)
│  ├─ own\ trusted\ issuers\ rejected\   MachineView's certificates (.pfx, with keys) and others' (.der)
│  ├─ Server.json             the HTTPS server certificate choice
│  └─ authority\              MachineView certificate authority: root.pfx (root key - keep private), server.pfx
├─ Documentation\             this help (index.html ...)
├─ Licensing\                 MachineView_EULA.html (Help → License Agreement)
├─ Git.json                   the server's GitHub account (token encrypted)
├─ Git\{Project}\             each project's Git working copy (see Git and GitHub)
└─ Projects\
   └─ {Project}\              one folder per project
```

## A project folder

```
Projects\{Project}
├─ Project.json               name, description, main diagram, backup and redundancy settings
├─ Changelog.json             change entries
├─ Colors.json                saved colors of the color pickers
├─ Diagrams\
│  ├─ {Name}.json             one file per diagram (size, type, security, layout)
│  └─ _Folders.json           Solution Explorer folders of the section
├─ Reports\
│  ├─ {Name}.json             one file per report (layout and schedule)
│  └─ Output\                 saved report PDFs
├─ Images\                    image files
├─ Drivers\{Name}.json        one file per driver
├─ DataLocation.json          only when data is stored on another disk: its folders (see Projects → Data storage)
├─ Tags\Tags.db               tags - SQLite
├─ Alarms\
│  ├─ Alarms.db               alarm definitions and conditions - SQLite
│  ├─ AlarmHistory.db         alarm history (events) - SQLite; can be on another disk (Data storage)
│  ├─ Sounds.json             alarm sound settings
│  └─ Sounds\                 uploaded WAV files
├─ Historical\
│  ├─ HistoryConfig.db        logged tags and their settings - SQLite
│  └─ History_yyyy-MM.db      logged values, one file per month - SQLite; can be on another disk (Data storage)
├─ Recipes\{Name}.json        one file per recipe
├─ Expressions\{Name}.json    one file per expression
├─ EmailAlerts\
│  ├─ {Name}.json             one file per e-mail alert
│  └─ _Smtp.json              SMTP settings (password encrypted)
├─ MqttBroker\
│  ├─ Broker.json             broker settings and users (password hashes)
│  ├─ Topics.json             topics and last payloads
│  └─ TopicAliases.json       MQTT 5 topic aliases of the clients
└─ OpcUaServer\
   ├─ Server.json             server settings and users
   └─ Certificate.pfx         the server's certificate
```

Every section also has a `_Folders.json` with its Solution Explorer folders.

## Databases

The `.db` files are SQLite databases in WAL mode, so readers never block the writer. You may see `-wal` and `-shm`
files next to them while MachineView runs; they belong to the database. Each database carries its own schema version
and is upgraded automatically by newer MachineView versions.

Historical and alarm data are compressed by MachineView itself. Use MachineView (the Historical Data view, trends and
the alarm history) to read them, not an SQLite tool.

## What to back up

- **Projects**: the automatic and manual project backups (`Backups\*.zip`) contain everything of a project. Copy
  them off the server regularly.
- **Users**: `Users.json` (it is also replicated to a redundant secondary).
- **Settings**: the `appsettings.json` files of the programs, if you changed them.
- **Certificates**: the `Certificates\` folder, above all `authority\root.pfx` when the MachineView certificate authority
  is used: with a new root every device must trust the server again.

`Keys\` belongs to the computer. Passwords encrypted with it (SMTP) must be entered again on another computer.

## The program folders

Each MachineView program has its own folder with its program files and `appsettings.json`. The Server's `AlarmSounds` folder holds the built-in alarm sounds
(`alarm1.wav` to `alarm6.wav`). The Server's `wwwroot`
folder holds the web files, including `symbols\` with the Toolbox symbols. You can add your own SVG files there
(see [Display objects](objects.html#adding-your-own-symbols)).
