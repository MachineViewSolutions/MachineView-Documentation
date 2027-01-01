# Installing, upgrading and removing

**MachineView.Installer** installs MachineView on Windows and Linux, and later modifies, repairs, upgrades or
removes it. It is a console program: it works on desktops, servers without a desktop (Windows Server Core, Linux
servers) and over SSH or Remote Desktop.

## What you need

| | Windows | Linux |
|---|---|---|
| System | Windows 10 / 11, Windows Server 2016 or later, 64-bit | A current 64-bit distribution with **systemd** (Ubuntu, Debian, RHEL, Rocky, Alma, Fedora, Raspberry Pi OS 64-bit ...) |
| Rights | An administrator (the installer asks for them) | root (`sudo`) |
| Also installed | Nothing: the programs bring their own .NET runtime | **OpenSSL** (libssl) and, for local number and date formats, **ICU** (libicu); the installer warns when they are missing |

## The package

A MachineView package is a folder (or a `.zip` for Windows, a `.tar.gz` for Linux) named
`MachineView-<version>-<platform>`:

| File | What it is |
|---|---|
| `MachineView.Installer.exe` (Windows) / `MachineView.Installer` (Linux) | The installer |
| `payload\` | The programs (Hub, Server, Alarms, Historical, AI), the help, the license agreement, the release notes and (optionally) AI model files |

Use the package for the computer's platform: `win-x64`, `linux-x64` or `linux-arm64`. The installer itself detects
whether it runs on Windows or Linux and installs the way that system needs (Windows services, the registry and Windows
Firewall; or systemd units, the `machineview` user and firewalld / ufw). Each package carries the installer built for its
platform, because a program built for Windows cannot start on Linux and the other way round; a package for the wrong
platform (or processor) is refused before anything is changed.

## Installing

**Windows**: unzip the package, then double-click `MachineView.Installer.exe` (or run it from an administrator
command prompt). **Linux**: `tar -xzf MachineView-<version>-linux-x64.tar.gz`, then
`sudo ./MachineView-<version>-linux-x64/MachineView.Installer`.

While it works, the installer prints everything it does, like a Linux installation: each step, every system command
(`sc`, `netsh`, `systemctl`, `useradd` ...) with its output as it comes, every folder created and every file copied
or written. Checks that print a lot show their first lines only. Add `--brief` to see only the steps. Everything is
also written to the installer log (`C:\ProgramData\MachineView\installer.log`, `/etc/machineview/installer.log`).

The installer starts with the MachineView logo and name drawn in characters (smaller in a narrow window, one plain
line when its output goes to a file), then the system, the package and what is installed already. It asks, in order
(press Enter to keep the value shown):

1. **License agreement**: read it, then type **yes** to accept it. Nothing is installed without it.
2. **Components**: Hub and Server are always installed; Alarms and Historical are on, AI is off. Type a number to
   switch one on or off.
3. **Folders**: the program folder and the data folder.
4. **Web server**: the HTTPS port (443, or 58303 when 443 is in use) and the certificate: a new **self-signed**
   one for this computer (add the other names users type, such as `scada.plant.local`), or your own `.pfx` file.
   Later, the designer can replace it without reinstalling (**Tools → Certificates → HTTPS Server**: a certificate from
   IT, Let's Encrypt, or the MachineView certificate authority - see [Certificates](certificates.html#https-server-certificate)).
5. **Firewall**: whether other computers may connect.

It shows a summary, checks the computer (rights, disk space, ports, the package's platform), then installs, starts
the services and waits until the web server answers. Open the address it shows; the first time, MachineView asks
for the first administrator's user name and password (see [Getting started](getting-started.html)).

If a step fails, the installer undoes what it did and says why; the details are in the installer log.

### Where things go

| | Windows | Linux |
|---|---|---|
| Programs | `C:\Program Files\MachineView` | `/opt/machineview` |
| Data (projects, users, history, logs) | `C:\MachineView` | `/var/lib/machineview` |
| Help (the package's `Documentation`) | `C:\MachineView\Documentation` | `/var/lib/machineview/Documentation` |
| AI models (with the AI component) | `C:\MachineView\AI\Models` | `/var/lib/machineview/AI/Models` |
| Site settings, certificate, installer log | `C:\ProgramData\MachineView` | `/etc/machineview` |
| Installer (for Modify / Remove) | `<programs>\Installer` and **Settings → Apps → MachineView** | `<programs>/Installer`, command `sudo machineview-installer` |

### Services

| Service | Windows service | Linux unit |
|---|---|---|
| MachineView Hub | `MachineView.Hub` | `machineview-hub` |
| MachineView Server | `MachineView.Server` | `machineview-server` |
| MachineView Alarms | `MachineView.Alarms` | `machineview-alarms` |
| MachineView Historical | `MachineView.Historical` | `machineview-historical` |
| MachineView AI (optional) | `MachineView.AI` | `machineview-ai` |

- They start with the computer, the Hub first (the others depend on it).
- **They restart by themselves when they stop unexpectedly**: Windows after 5 s, 10 s, then every 30 s (the count
  resets after a day); Linux 5 s after any stop it did not ask for.
- **Windows**: each runs in its own low-privilege virtual account (`NT SERVICE\MachineView.Server` ...) with rights
  only to the data folder; `--local-system` runs them as LocalSystem instead (for example to write backups to a
  network share).
- **Linux**: they run as the system user `machineview`, which is in the serial-port group (`dialout`) for serial
  drivers. The web server and Hub may use ports below 1024 (443, 502).
- The site settings and the certificate can be read only by administrators (root) and the services.

### Firewall

- **Windows**: allow rules for the Server and Hub programs, so the web server, the OPC UA server and the MQTT broker work
  whatever port they are set to.
- **Linux**: the HTTPS port, and on request OPC UA (4840) and MQTT (1883, 8883), with **ufw** or **firewalld**
  when one is active. With another firewall, open them yourself (the installer says which). With SELinux enforcing,
  a port may also need `semanage port`.

The Hub's own address (`http://localhost:5100`) and the AI service stay reachable from this computer only.

## Modify, Repair, Upgrade, Remove

Run the installer again (Windows: **Settings → Apps → MachineView → Modify**; Linux: `sudo machineview-installer`)
and choose:

| Action | What it does |
|---|---|
| **Modify** | Add or remove components (adding needs the package), change the HTTPS port, the certificate (keep, new self-signed, or a .pfx) or the firewall. |
| **Repair** | Sets up the services, permissions, certificate and firewall again; with the package also copies the program files again. |
| **Upgrade** | Shown when the package's version differs. Backs up the projects and settings (historical databases not included) to `<data>\Backups`, stops the services, keeps the old programs in `<programs>.previous`, installs the new ones, starts and checks them. If they do not start, the previous version is put back. A changed license agreement must be accepted again. |
| **Remove** | Removes the services, firewall rules, programs and site settings. The data folder is kept unless you choose to delete it (type DELETE; a backup is offered first, saved next to the data folder). |

## Scripted installs

Every question has a command-line option, for installing many computers the same way:

```
MachineView.Installer --install --accept-license --yes --components Hub,Server,Alarms,Historical --port 443
MachineView.Installer --install --accept-license --yes --pfx D:\certs\scada.pfx --pfx-password "..."
MachineView.Installer --upgrade --yes
MachineView.Installer --remove --yes            (keeps the data; add --delete-data to delete it)
MachineView.Installer --install --dry-run       (shows every command and file; changes nothing)
MachineView.Installer --install --brief         (only the steps on screen; the details still go to the log)
```

`--help` lists them all. Exit code 0 = done, 1 = failed, 2 = cancelled or not accepted, 77 = not an
administrator.

## Building a package

On the build computer (with the .NET 10 SDK), put the license agreement in `Distribution\Licensing\MachineView_EULA.html`
(optional: release notes in `Distribution\Readme`, `.gguf` AI models in `Distribution\AI\Models`), set the version in `Directory.Build.props`, then run:

```
.\tools\publish\publish.ps1                         (Windows: win-x64 and linux-x64)
.\tools\publish\publish.ps1 -Runtimes linux-arm64
tools/publish/publish.sh linux-x64                  (Linux / macOS)
```

The packages are written to `dist\`.
