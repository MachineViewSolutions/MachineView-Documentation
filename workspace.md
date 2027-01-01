# Designer workspace

The designer is where you set up projects. Open it with **Design** at the top right, or go to `/design`. You need to
be signed in. Only administrators (access level 10) can change anything; other signed-in users see the designer
read-only.

## Layout

The default layout is:

| Area | Contents |
|---|---|
| Left | **Solution Explorer**: projects and everything in them |
| Middle | **Documents**: diagrams, reports, section lists (Tags, Alarms ...), project pages, Users, Diagnostics |
| Right | **Toolbox** and **Properties** as two tabs of one panel |
| Bottom | **Output**, **Error List**, **Find and Replace** and **Cross Reference** as tabs of one strip |
| Top | Menu bar, then the diagram toolbar |
| Bottom edge | Status bar: mouse position, the selected node, the hub connection, the startup project, the data folder |

When no document is open, the middle area shows the MachineView welcome window.

### Docking panels

Every panel can be moved, docked, made a tab or floated, as in Visual Studio:

- **Drag a panel's tab** to move it. While you drag, drop targets appear. Drop on the middle target to make it a tab
  of that panel, or on an edge to dock it beside the panel.
- **Pin** (the pin icon) a panel to keep it open, or unpin it so that it hides at the edge and slides out when you
  point at its tab.
- **Close** a panel with its ×. Reopen it from the **View** menu.
- Drag the splitters between panels to resize them.

The layout is kept in the browser, so each computer and browser can have its own layout. Use the **Window** menu to
save named layouts (see below).

## Menu bar

### File

| Command | Description |
|---|---|
| **New Project...** | Creates a project. See [Projects](projects.html#creating-a-project). |
| **Project Backup...** | Saves a project as a .zip backup. See [Backup and restore](projects.html#backup-and-restore). |
| **Project Restore...** | Restores a project from a backup. |
| **Users** | Opens the Users page: users and access level names (administrators). |
| **Start Page** | Opens the start page. |
| **Exit** | Leaves the designer for the startup project's runtime. When there is no startup project, it signs you out. |

### View

Lists every panel (Toolbox, Solution Explorer, Properties, Output, Error List, Find and Replace, Cross Reference,
Diagnostic Assistant).
A check mark shows the panels that are open. Choose one to open it or bring it to the front.

### Tools

| Command | Description |
|---|---|
| **Tag / Alarm / Diagram / Image / Historical / Recipe / Expression / Email Alert Import / Export...** | Exports or imports items of the section, with check boxes to pick them. See [Import and export](import-export.html). |
| **Find...** / **Replace...** | Opens **Find and Replace**: search the project's tags, alarms, diagrams, recipes, expressions and e-mail alerts, replace text, or switch every use of one tag to another. See [Diagnostics and maintenance](maintenance.html#find-and-replace). |
| **Cross Reference...** | Shows where each tag is used and finds unused tags. See [Cross Reference](maintenance.html#cross-reference). |

### Window

| Command | Description |
|---|---|
| **Save Layout** | Saves the current panel layout as this browser's layout. |
| **Restore Layout** | Goes back to the saved layout. |
| **Save Layout As...** | Saves the layout under a name. |
| **Manage Layouts...** | Lists the named layouts: load, rename or delete them. |
| **Reset Window Layout** | Returns to the default layout. |

### Theme

**Light** or **Dark**. The choice is kept in the browser and applies to the designer, the runtime and the sign-in
pages. In Light, the menu bar takes the status bar's blue (the theme's primary color) with white text.

**Customize Colors...** changes the colors of each theme, for every browser and Run screen: pick a **Palette** (for
example *Bright white* or *Soft gray* for Light, *Black (OLED)*, *Slate* or *Control room* for Dark), then override
single colors: **Background**, **Page background**, **Text**, **Accent** (buttons, selections, links; with ready-made
swatches) and **Borders**. Empty colors keep the palette's, or the theme's own. **Back to standard** clears everything.
Light's **Standard** palette is a light gray (a little darker than *Soft gray*), so white fields, grids and nodes stand
out; choose *Bright white* for an all-white page.
The settings are saved in `C:\MachineView\Themes\ThemeColors.json`, which can also be edited by hand (colors as
`#rrggbb`). Any further CSS can go in `C:\MachineView\Themes\Custom.css`; it is added after the theme. Open Run
screens take a change when they are reloaded. Diagrams keep their own colors. Texts with no color of their own follow the theme (black in Light, white in
Dark), and ISA symbols are drawn white in Dark.

### Help

| Command | Description |
|---|---|
| **Documentation** | Opens this help in a new browser tab. |
| **Diagnostic Assistant** | Opens the [Diagnostic Assistant](ai-assistant.html) panel. |
| **Email Support...** | Opens a support e-mail with the current log files attached. See [Email Support](maintenance.html#email-support). |
| **About MachineView** | Shows the version, the .NET version and the data folder. |
| **License Agreement** | Opens the MachineView license agreement (`C:\MachineView\Licensing\MachineView_EULA.html`) in a new browser tab. |
| **Release Notes** | Opens the release notes from `C:\MachineView\Readme` (`ReleaseNotes.html`, or the HTML file there) in a new browser tab. |
| **Licensing...** | Reserved for a later version. |

### Right side of the menu bar

**Diagnostic Assistant** opens the [Diagnostic Assistant](ai-assistant.html). **Design** and **Run** switch between the designer and the runtime
(administrators). Then come the signed-in user,
**Login** / **Logout**, and **Full screen**, which hides the browser's own bars. Press <kbd>Esc</kbd> or the button again to
leave full screen.

## Diagram toolbar

The toolbar under the menu bar works on the active diagram or report. Its buttons are disabled until a diagram is
open.

| Button | Description |
|---|---|
| **Save** / **Save All** | Saves the active diagram / every open diagram. |
| **Undo** / **Redo** | Steps back and forward through the changes since the last save (up to 100 steps). |
| **Pan Mode** | On: dragging empty diagram space moves the view. Off: dragging draws a selection box. <kbd>Shift</kbd>+drag always draws a selection box. |
| **Zoom In** / **Zoom Out** / **Fit Page** | Zoom the view. The mouse wheel also zooms, at the pointer. Fit Page shows the whole screen area. The zoom is shown as a percentage. |
| **Flip Horizontal** / **Flip Vertical** | Mirror the selected nodes. |
| **Group** / **Ungroup** | Group two or more nodes so they move as one, or split a group. |
| **Bring To Front** / **Send To Back** | Change the drawing order. |
| **Space Horizontal** / **Space Vertical** | Spread three or more nodes evenly. |
| **Align Left / Right / Top / Bottom / Center / Middle / Center Point** | Line up two or more nodes. *Center* lines the centers up on one vertical line, *Middle* on one horizontal line, and *Center Point* on one point. |
| **Show Grid** | Shows a 20 px grid with a stronger line every 100 px. |
| **Snap to Grid** | Dropped nodes land on the grid. |
| **Lock** / **Unlock** | Locks the selected nodes so they cannot be moved, resized, rotated or deleted. |

Show Grid and Snap to Grid apply to every open diagram (or, with a report's tab active, every open report) and last
until the browser tab is closed. Snap to Grid starts on for reports and off for diagrams. They are not saved with the
diagram. Lock is saved with the node.

## Properties window

The Properties window shows the settings of whatever is selected:

- **A node on a diagram.** Its own properties (for example Tag, Text, Colors), then the **Tags** section with tag
  bindings, animations and security, then **X**, **Y**, **Width**, **Height** and **Rotation**. See
  [Tag bindings and animation](animation.html).
- **A project**: name, description and startup project.
- **A section or item** in the Solution Explorer: a summary, such as where its file is and how many items it has.

Hover the (i) icon next to a property's name for a short description. Changes to a node mark the diagram as unsaved.
Double-click a node to open the same properties in a dialog.

## Status bar

| Field | Meaning |
|---|---|
| Mouse X, Y | The pointer position in diagram coordinates |
| Selected node | Name, X, Y, width, height and rotation; these follow the node while you move or resize it |
| Hub connected (n) | The hub connection and the number of connected MachineView programs |
| Startup project | The project that Run opens, with its redundancy state, for example *Primary · Active* |
| Data | The data folder |

## Keyboard shortcuts

### Diagrams

| Keys | Action |
|---|---|
| <kbd>Ctrl</kbd>+<kbd>S</kbd> | Save the active diagram |
| <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd> | Save all open diagrams |
| <kbd>Ctrl</kbd>+<kbd>Z</kbd> | Undo |
| <kbd>Ctrl</kbd>+<kbd>Y</kbd> or <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Z</kbd> | Redo |
| <kbd>Ctrl</kbd>+<kbd>C</kbd> / <kbd>Ctrl</kbd>+<kbd>V</kbd> | Copy / paste the selected nodes. Each paste lands 20 px further down and right; you can paste into another open diagram. |
| <kbd>Delete</kbd> | Delete the selected nodes |
| Arrow keys | Move the selected nodes 1 px (with <kbd>Shift</kbd>: 10 px) |
| <kbd>Ctrl</kbd>+arrow keys | Pointer on a resize handle: move that handle's sides 1 px (10 px with <kbd>Shift</kbd>), resizing the node. Anywhere else: move the selected nodes |
| <kbd>Shift</kbd>+drag on empty space | Selection box, also in Pan Mode |
| <kbd>Shift</kbd>+drag a corner handle | Resize and keep the proportions |
| <kbd>Ctrl</kbd>+drag a corner handle | Resize one side only: sideways keeps the height, up or down keeps the width |
| <kbd>Alt</kbd> while dropping a pipe | Place it without snapping to other pipes |
| <kbd>Esc</kbd> | Cancel a Toolbox item picked for drawing |
| Mouse wheel | Zoom at the pointer |

### Solution Explorer

| Keys | Action |
|---|---|
| <kbd>Ctrl</kbd>+click | Add or remove an item or folder from the selection |
| <kbd>Shift</kbd>+click | Select a range |
| <kbd>Ctrl</kbd>+<kbd>A</kbd> | Select everything in the highlighted folder |
| <kbd>Delete</kbd> | Delete the selection |
| <kbd>Ctrl</kbd>+<kbd>C</kbd> / <kbd>Ctrl</kbd>+<kbd>V</kbd> | Copy / paste items |

**Folders filter the section list.** With a section's list open in the middle (Tags, Alarms, Historical, Recipes,
Expressions, Email Alerts, Diagrams, Reports, Drivers, Images), clicking one of its folders in the Solution Explorer
shows only the items in that folder and its sub folders. A bar above the list names the folder; **Show all** (or
clicking the section itself) shows everything again. Clicking an item outside the folder also shows everything.

## Unsaved changes

- A diagram tab with unsaved changes shows **\*** after its name, and the toolbar says *unsaved changes*. Moving or
  zooming the view is not a change.
- Closing a tab with unsaved changes asks **Save**, **Don't Save** or **Cancel**. Switching to Run asks the same for
  every open diagram.
- The browser warns you when you close or reload the tab while something is unsaved.
- Section lists (Tags, Alarms, ...) and dialogs save as soon as you select **Save** in them.
