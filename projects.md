# Projects, backups and restore

A *project* holds one complete HMI application: its screens, reports, images, drivers, tags, alarms, logging,
recipes, expressions, e-mail alerts, MQTT broker and OPC UA server. One MachineView server can hold many projects.
Each project is a folder under `C:\MachineView\Projects`.

## Creating a project

1. Choose **File → New Project...**, or right-click **Projects** → **New Project...**.
2. Fill in the dialog:

    | Field | Description |
    |---|---|
    | **Name** | Unique on this server. It is also the folder name, so `\ / : * ? " < > \|` are not allowed. |
    | **Description** | Free text, shown on the project page and in Properties. |
    | **Set as startup project (opened at startup and by Run)** | Makes this the project that Run and the address `/` open. |
    | **Automatic backup** | Daily backup on or off, with its time and how many days of backups to keep. See [Automatic backup](#automatic-backup). |
    | **Redundancy** | A primary and a secondary server for this project. See [Redundancy](redundancy.html). |

3. Select **Create**.

The new project gets a **Main** diagram (1920 × 1080, a navigation diagram) and empty sections.

## The project page

Click a project in the Solution Explorer to open its page in the middle. Administrators can edit it; other users see
it read-only.

| Part | Description |
|---|---|
| **Description** | Edit, then **Save** or **Revert**. |
| **Startup project** | Shows whether this is the startup project. **Set as startup project** makes it so. |
| **Open runtime display** | Opens the project's runtime. |
| Section buttons | Open each section (Diagrams, Tags, Alarms ...), with item counts. |
| **Automatic backup** | Daily backup settings, **Back Up Now...**, and the latest three backups. |
| **Data storage** | Where the historical data and the alarm history are stored: the project folder, or another local disk (see below). |
| **Redundancy** | Primary / secondary settings and state, **Compare with Secondary**, **Replicate to Secondary**, **Make Primary Active**. See [Redundancy](redundancy.html). |
| **Delete project** | Deletes the project (see below). |

## The startup project

The startup project is the one that:

- the **Run** button and **File → Exit** open,
- the server address `/` and `/run` open, for example on a panel PC that starts the browser on the server address,
- the status bar names, with its redundancy state.

Set it with **Set as Startup Project** in the project's right-click menu, on the project page, or when you create the
project. It is shown in **bold** in the Solution Explorer. Run is disabled until there is a startup project.

## Main diagram

Every project has one *Main* diagram, the first screen of its runtime and the target of **Home** buttons. A new
project's Main diagram is called **Main**. To make another diagram Main, choose it under **Main display** on the
project's page (right-click the project → **Open**; also in the project's **Properties**), or right-click the diagram →
**Set as Main**. The Main diagram is marked with a house in the Solution Explorer. It must be a full diagram (not a
popup) and cannot be deleted. Renaming it keeps it Main.

## Diagram color

**Diagram color** on the project's page sets the background of all the project's diagrams, in the designer and in Run
mode (for example a dark blue control-room color). Type `#rrggbb` or pick it with the swatch; the reset button
(**Use the default color**) clears it, and the diagrams follow the Light or Dark theme again. A diagram can have its own
**Background color** (diagram **Properties**), which overrides the project's; its reset button returns it to the
project's color. Reports always stay white.

While the project has a diagram color, Run mode does not show the **Theme** menu, because changing the theme would no
longer change the screens.

## Data storage

The historical data (the logged values) and the alarm history are stored in the project folder by default. For more
space, or to keep them on a separate disk, an administrator can move either one to a folder on **another local disk**
(a second internal disk, a larger SSD, or a SAN / iSCSI disk that the server sees as a local disk):

1. On the project page, under **Data storage**, select **Change...** next to *Historical data* or *Alarm history*.
2. Choose **A folder on another local or SAN disk** and enter a folder, for example `D:\MachineViewData`, or click
   one of the listed disks. The data goes into `{folder}\{Project}\Historical` or `{folder}\{Project}\Alarms`.
3. Select **Move** and confirm.

The data is **moved, not copied**. MachineView copies the files while logging goes on, then pauses logging for a few
seconds, copies the last changes, switches to the new folder and deletes the old files. Samples and alarm events of
those seconds are kept and written afterwards, so nothing is lost. To bring the data back, select **Change...** →
**Project folder** → **Move**: it is moved back the same way.

| What | Moved | Stays in the project folder |
|---|---|---|
| Historical data | `History_yyyy-MM.db` (one per month) | `Historical\HistoryConfig.db` (which tags are logged) |
| Alarm history | `AlarmHistory.db` | `Alarms\Alarms.db` (the alarm definitions) |

The choice is kept in `DataLocation.json` in the project folder.

!!! warning
    **Network drives are not allowed** (mapped drives, `\\server\share`, NFS / SMB mounts), nor removable disks.
    MachineView's databases use SQLite with WAL journaling, which does not work safely over a network: the files could
    be damaged. The MachineView services' account must be able to write to the folder.

- **Backups and Git**: data on another disk is outside the project folder, so it is not in project backups or Git.
  Include that disk in your normal server backups. A restore that replaces the project keeps its storage choice and
  the data on the other disk; to restore a project under a new name, its data comes back in the project folder.
- **Redundancy**: each server keeps its own storage choice and its own history (they are never replicated).
- **The disk is missing**: logging cannot write; the historical service keeps up to 100,000 samples in memory and
  writes them once the disk is back, and the error is in the service log.
- **Deleting the project** deletes its data on the other disk too.

## Backup and restore

A backup is one `.zip` file of the whole project folder: Project.json, diagrams, reports, images, drivers, tags,
alarms and their history, logged-tag settings and historical data (when they are in the project folder, see
[Data storage](#data-storage)), recipes, expressions, e-mail alerts, MQTT and OPC
UA settings, and empty folders. The zip also holds a `MachineViewBackup.json` that describes the backup. Databases
are copied with SQLite's online backup, so a backup is consistent even while the services are writing.

Backups go to `C:\MachineView\Backups` unless you choose another folder.

### Manual backup

1. Choose **File → Project Backup...**, right-click the project → **Backup...**, or select **Back Up Now...** on the
   project page.
2. Pick the **Project**.
3. Keep the **Folder** (`C:\MachineView\Backups`), or select **Browse...** to pick another folder on the MachineView
   server. In the folder browser you can also create a **New Folder**.
4. Select **Back Up**. The file is named `{Project}_{yyyy-MM-dd_HHmmss}.zip`.

!!! note
    The folder is a folder **on the MachineView server**, not on the computer you are using. To keep a copy
    elsewhere, copy the zip from the server to your backup storage.

### Automatic backup

On the project page (or in New Project), under **Automatic backup**:

| Setting | Description |
|---|---|
| **Back up daily to C:\MachineView\Backups** | Turns the daily backup on. Off by default. |
| **Time** | Time of day (HH:mm, server clock) |
| **Keep** | Number of days of automatic backups to keep |

Select **Save**. Once the time has passed each day, MachineView makes `{Project}_auto_{yyyy-MM-dd_HHmmss}.zip`, then
deletes the oldest *automatic* backups beyond the number kept. **Manual backups are never deleted automatically.** If
the server was not running at the backup time, the backup is made when it runs again that day. Every backup is
written to the event log.

### Restore

1. Choose **File → Project Restore...**, or right-click a project → **Restore...**.
2. Keep the **Folder** or select **Browse...**. The dialog lists the MachineView backups in the folder with their
   project, date, type (daily or manual) and size.
3. Select a backup.
4. **Restore as**: the backup's project name, or a new name to restore a copy beside the existing project.
5. To overwrite an existing project of that name, tick **Replace the existing project "..."** and confirm. The existing project is moved aside first, and put
   back if anything goes wrong.
6. Select **Restore**. The restored project opens.

!!! warning
    Restoring over a project replaces all of its configuration **and its history** with the backup's. Make a fresh
    backup of the current project first if you might need it.

On Windows, a project whose databases are open in the hub or alarm service may refuse to be replaced. Restore it
under another name, or stop those services for a moment.

## Deleting a project

Right-click the project → **Delete Project...**, or **Delete project** on the project page. You are asked to confirm.
The project folder and everything in it, including historical data and alarm history (also when they are stored on
another disk), is deleted. Backups in
`C:\MachineView\Backups` are kept.

!!! danger
    Deleting a project cannot be undone. Make a backup first.

## Changelog

Each project has a **Changelog**: numbered entries (#1, #2 ...) that record what was changed, why, and how it was
tested. Use it as the project's engineering log.

- Right-click **Changelog** → **Add New Change Entry...**, or select **New Entry** in the Changelog panel.
  MachineView fills in the number, your user name and the date. Write a one-line **Description** and a **Body**.
- Entries show in the Solution Explorer as *#n Description* and can be searched in the panel.
- Every signed-in user may add entries. Authors can edit or delete their own entries; administrators can edit or
  delete any entry. An edit records who changed the entry and when. Numbers are never reused.
- Adding, editing and deleting entries is written to the event log.

## Copying a project to another server

- **Backup and restore**: back up on one server, copy the zip into the other server's `Backups` folder, and restore it
  there.
- **Import / export**: move selected diagrams, tags, alarms and other items between projects or servers. See
  [Import and export](import-export.html).
- **Redundancy**: keeps a secondary server's copy up to date. See [Redundancy](redundancy.html).

Passwords stored in a project (SMTP) are encrypted for the computer that saved them. After you move a project to
another computer, enter the SMTP password again.
