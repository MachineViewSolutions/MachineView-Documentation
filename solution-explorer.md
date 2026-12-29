# Solution Explorer

The Solution Explorer is the tree on the left of the designer. It shows every project and everything in it. Most
work starts here: click to open or select, and right-click for commands.

## The tree

```
MachineView Explorer
├─ Projects
│  ├─ Line1                (startup project in bold)
│  │  ├─ Diagrams          screens and popups (★ = Main)
│  │  ├─ Reports           report pages
│  │  ├─ Images            the project's image files
│  │  ├─ Drivers           PLC and device connections
│  │  ├─ MQTT Broker       live topic tree (or "off")
│  │  ├─ OPC UA Server     the address space (or "off")
│  │  ├─ Tags
│  │  ├─ Alarms
│  │  ├─ Historical        logged tags
│  │  ├─ Recipes
│  │  ├─ Expressions
│  │  ├─ Email Alerts
│  │  ├─ Changelog         numbered change entries
│  │  └─ Git               the project's Git repository (badge: branch or "off")
│  └─ Line2
└─ System
   ├─ Diagnostics
   ├─ Diagnostic Assistant
   └─ Users
```

Each section shows how many items it holds. Main diagrams, popup diagrams and disabled e-mail alerts carry a small
badge after their name. The icons follow the Light or Dark theme.

## Clicking and opening

| Action | Result |
|---|---|
| Click a project | Opens the project page and shows the project in Properties |
| Click a section | Opens the section's list in the middle (for example the Tags grid) |
| Click a diagram or report | Opens it in the designer |
| Click any other item | Selects it in its section's list |
| Double-click an item, or **Open** | Opens the item's editor |
| Click an MQTT topic or OPC UA node | Opens the broker or server panel on that topic or node |

## Right-click menus

The editing commands are shown to administrators only.

### Projects and the solution

| Item | Commands |
|---|---|
| **MachineView Explorer**, **Projects** | New Project..., Refresh |
| A **project** | Open, Run, **Properties**, Open Diagrams, Open Tags, Open Alarms, Export..., Import..., Set as Startup Project, Backup..., Restore..., Copy Name, Delete Project... |
| **Users**, **Diagnostics** | Open Users, Open Diagnostics |
| **Diagnostic Assistant** | Open Diagnostic Assistant (see [Diagnostic Assistant](ai-assistant.html)) |

**Properties** opens the project's page (its properties) in the middle of the designer. **Export...** and **Import...**
open the [Import / Export](import-export.html) dialog for the project.

### Sections and folders

| Item | Commands |
|---|---|
| A **section** (Tags, Alarms ...) | Add New ..., New Folder..., Open (Open Diagram List / Open Report List), Paste, Export..., Import... |
| A **folder** | Add New ..., New Folder..., Rename..., Delete Folder, Paste, Export Selected (n)..., Import... |
| An **item** | Open, Delete... (plus the item's own commands), Copy, Paste, Export Selected (1)..., Import..., Move to {Section} (top level) |
| A **diagram** | Open, Show Popup (popups), Properties..., Duplicate..., Set as Main, Delete |
| A **report** | Open, Preview PDF, Schedule..., Run Now, Properties..., Duplicate..., Delete |
| An **MQTT topic** | Open in MQTT Broker, Create Tag... |
| **Git** | Open, Create Repository (no repository yet), Commit..., Fetch, Pull, Push. See [Git and GitHub](git.html). |
| An **OPC UA node** | Open in OPC UA Server, Copy Node Id; the server: Open, Copy Endpoint URL |

**Export** and **Import** are offered for Tags, Alarms, Diagrams, Images, Historical, Recipes, Expressions and Email
Alerts.

## Folders

Every section can have folders, nested as deep as you like. Folders only organise the Solution Explorer. They do not
change how items work, and tag names stay unique across the whole project.

- **New Folder...** on a section or folder creates a folder inside it.
- **Drag and drop** items and folders onto a folder to move them, or onto the section to move them to the top level.
- **Rename...** a folder from its right-click menu.
- **Delete Folder** deletes the folder **and everything in it**: its items and sub folders at any depth. MachineView
  asks first, for example *"Delete folder Pumps and everything in it: 2 sub folders and 8 tags?"* Items that may not
  be deleted are kept together with the folders that hold them, and the reasons are listed (a tag used by an alarm,
  a driver used by tags, the Main diagram).

### Where new items go

Highlight a folder (click or right-click it) to make it the target for new items in that section. Every item you then
create in that section goes into the folder: from the panel's **Add** button, the tag dialog, an import, **Create
Tag** on an MQTT topic or a structure browse. A highlighted item counts as its folder. With the section itself
highlighted, new items go to the top level. Other users' new items are not affected.

The OPC UA server uses the Tags folders as its browse tree, so a tidy folder structure also gives OPC UA clients a
tidy address space.

## Selecting several items

You can select several items and folders of **one section of one project** at a time (tags with tags, diagrams with
diagrams, and so on):

- <kbd>Ctrl</kbd>+click adds or removes an item or folder.
- <kbd>Shift</kbd>+click selects a range in the order the tree shows it, including what is inside open folders.
- <kbd>Ctrl</kbd>+<kbd>A</kbd> selects the items and folders directly in the highlighted folder.
- A plain click goes back to one item. Clicking an item of another section starts a new selection.

Selected items are highlighted. Right-click the selection, or use the keys:

| Command | Keys | Description |
|---|---|---|
| **Delete N Folders and M Items...** | <kbd>Delete</kbd> | Asks once, then deletes the selected folders with everything in them, and the selected items. Items that may not be deleted are skipped and listed with the reason. |
| **Copy** | <kbd>Ctrl</kbd>+<kbd>C</kbd> | Copies the selected items. This works for tags, alarms, drivers, diagrams, reports, expressions, recipes, e-mail alerts and images. Tag **folders** can be copied too (with their sub folders and tags; right-click → **Copy Folder**). |
| **Paste** | <kbd>Ctrl</kbd>+<kbd>V</kbd> | Pastes copies into the right-clicked folder or section, named *{Name}_Copy*, *_Copy2* ... Images get *" (2)"*. Tags open **Paste Tags** first: prefix, suffix, find / replace in names, addresses, descriptions and folder names, with a preview (see [Tags](tags.html#copying-and-pasting-tags-and-folders)). |
| **Move to {Section} (top level)** | | Moves the selection out of its folders |
| **Export Selected (n)...** | | Opens the export with these items ticked |

## Redundancy

On a project's [secondary server](redundancy.html), configuration is edited on the primary and replicated, so the
section editors open read-only there.
