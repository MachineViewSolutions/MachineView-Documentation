# Diagram design

A *diagram* is one operator screen: a full screen or a popup window. You build it from the
[display objects](objects.html) in the Toolbox and connect them to tags. This topic covers creating diagrams and
working in the diagram designer. [Tag bindings and animation](animation.html) covers making objects come alive.

## Full diagrams and popups

| Type | Use | In Run mode |
|---|---|---|
| **Full diagram** | A main screen, an overview, a process area | Fills the browser window, scaled to fit any monitor |
| **Popup** | A faceplate, a detail window, a confirmation, a settings panel | Opens in a window on top of the current screen, with an × to close it. Several popups can be open. |

## Creating a diagram

1. Right-click **Diagrams** (or a diagram folder) → **Add New Diagram...**, or open the Diagrams list and select
   **New Diagram**.
2. Fill in the **Diagram** properties:

    | Field | Description |
    |---|---|
    | **Name** | Unique in the project. Navigation buttons and addresses (`/run/Line1/Boiler`) use it. |
    | **Description** | Free text |
    | **Diagram type** | **Full diagram** or **Popup** |
    | **Size (pixels)** | Width × height of the screen area, from 50 to 20 000 (default 1920 × 1080). **Presets** offers common screen sizes, including *this monitor*. |
    | **Security** | The access level needed to open the diagram in Run mode. Level 0 (the default) is everyone. See [Users and security](security.html#screen-security). |
    | **Navigation diagram** | Lists the diagram in the runtime **Navigation** menu |
    | **Virtual keyboard (Run mode)** | Opens an on-screen keyboard for text and number boxes on this diagram and its popups. **Type**: Alphanumeric, Numpad or both; **Placement**: Auto, Bottom or Top. Use it on touch panels without a keyboard. |

3. Select **Save**. The diagram opens in the designer.

To change these later, right-click the diagram → **Properties...**, or right-click empty diagram space →
**Diagram Properties**.

### Background color

**Background color** in the diagram's Properties overrides the project's diagram color for this diagram. Empty (the
reset button) uses the project's color, or the theme's when the project has none. See
[Projects](projects.html#diagram-color).

### Choosing a size

Design every full diagram at the resolution of your most common operator monitor, for example 1920 × 1080. In Run
mode the whole screen is scaled to the window as one piece: a 1920 × 1080 diagram on a 2560 × 1440 monitor is drawn
4/3 larger - positions, sizes, drawings, text and borders together - so it looks exactly as it does in the designer.
When the window changes size (or goes full screen) the screen is scaled again.

The window is rarely exactly the diagram's shape (the menu bar takes some height, monitors differ). **Run mode
scaling** in the diagram's Properties decides what happens then:

| Setting | Run mode |
|---|---|
| **Keep proportions** (default) | Everything is scaled evenly and looks exactly as designed. The screen is centered; the space beside it (or above and below) takes the diagram's background color. |
| **Stretch to fill** | The screen reaches every edge of the window. Everything, drawings and text included, is stretched a little across or down, and still joins up as designed. |

Popups keep their size, and are scaled down only when the window is too small for them.

## The Diagrams list

Click **Diagrams** in the Solution Explorer for the list: **New Diagram**, **New Folder**, **Open**,
**Show Popup** (popups), **Properties**, **Duplicate**, **Set as Main** and **Delete**. The Main diagram is marked with a house (🏠); change it with **Set as Main** or under **Main display** on the project's page.
It cannot be deleted and must be a full diagram.

## Working in the designer

The diagram opens at 65 %. The screen area is drawn as a dashed page: grey for full diagrams, blue for popups.
Anything outside the page is not shown in Run mode.

### Placing objects

- **Drag** an object from the Toolbox onto the diagram. It is placed where you release the mouse.
- Or **click** an object in the Toolbox to pick it (it is highlighted). Then **click** on the diagram to place it at its
  default size, or **drag** a rectangle to place it at that size. For a Line, drag from its start to its end. Press
  <kbd>Esc</kbd>, right-click, or click the Toolbox item again to cancel.
- Use the search box at the top of the Toolbox to find an object by name.

### Selecting

| Action | Result |
|---|---|
| Click a node | Selects it |
| <kbd>Ctrl</kbd>+click | Adds or removes a node |
| Drag on empty space | Draws a selection box (when Pan Mode is off) |
| <kbd>Shift</kbd>+drag | Always draws a selection box |
| Right-click empty space → **Select All** | Selects every node |

### Moving, resizing and rotating

- Drag a selected node to move it. Several selected nodes move together.
- Or press the **arrow keys**: the selection moves 1 px per press, 10 px with <kbd>Shift</kbd>. Locked nodes do not move.
  <kbd>Ctrl</kbd>+arrow does the same, unless the pointer is on a resize handle (below).
- Drag a corner handle to resize. Hold <kbd>Shift</kbd> to keep the proportions. Hold <kbd>Ctrl</kbd> to change one
  side only: dragged sideways the node keeps its height, dragged up or down it keeps its width.
- With the pointer on a corner handle, <kbd>Ctrl</kbd>+arrow moves that handle's sides 1 px (10 px with
  <kbd>Shift</kbd>). On a right-hand handle <kbd>Ctrl</kbd>+<kbd>→</kbd> makes the node wider to the right; on a
  left-hand handle it makes it narrower from the left. The opposite sides stay where they are.
- Drag the round handle above the node to rotate it. Trends and alarm banners cannot be rotated.
- Type exact values in **X**, **Y**, **Width**, **Height** and **Rotation** in Properties. The status bar shows them
  while you drag.
- The grid is shown by default (**Show Grid** in the toolbar hides it). With **Snap to Grid** on, dropped nodes land
  on the 20 px grid. Reports snap to the grid by default; diagrams do not.

### Pipes snap together

Pipes and pipe fittings snap to each other when you **drop** a dragged pipe within 8 screen pixels of another pipe.
Ends meet, and centerlines line up. Hold <kbd>Alt</kbd> while dropping to place a pipe freely. From the Toolbox, every pipe
comes at its drawing's own size, so straight pipes and fittings are all 32 px thick (small bore 16 px) and line up.
Use **Standard pipe size** in Properties to bring an older pipe back to the standard thickness.

### Right-click menu of a node

| Command | Description |
|---|---|
| **Cut**, **Copy**, **Paste**, **Duplicate**, **Delete** | Duplicate places a copy 20 px down and right and leaves the clipboard alone. |
| **Group**, **Ungroup**, **Edit Group** | See [Groups](#groups) |
| **Bring to Front**, **Bring Forward**, **Send Backward**, **Send to Back** | Drawing order |
| **Rotate 90° Left / Right** | Turns the selection about its center |
| **Flip Horizontal / Vertical** | Mirrors the selection |
| **Lock / Unlock** | A locked node cannot be moved, resized, rotated or deleted. Its menu offers only Copy, Unlock and Properties. |
| **Properties** | Opens the node's properties in a dialog |

Commands that do not apply are greyed out. For example, Paste is grey with an empty clipboard, and Group with fewer
than two nodes.

Right-click empty diagram space for **Paste** (at the mouse), **Select All** and **Diagram Properties** (reports also
offer **Preview PDF** and **Schedule**).

### Copy and paste

<kbd>Ctrl</kbd>+<kbd>C</kbd> / <kbd>Ctrl</kbd>+<kbd>V</kbd> copy and paste the selected nodes. Each paste lands 20 px further down and
right. You can paste into another open diagram. Pasted nodes get new names (Pump1 → Pump2).

### Groups

Select two or more nodes and choose **Group** (toolbar or right-click). A group acts as one piece: clicking any of its
nodes selects the whole group, which moves, resizes and rotates as one. To change one node inside a group,
double-click the group (or choose **Edit Group**). A dashed blue outline shows that you are editing it. Click outside
the group to finish.

### Undo and redo

**Undo** (<kbd>Ctrl</kbd>+<kbd>Z</kbd>) steps back through your changes since the last save: placing, moving, deleting and
property edits, up to 100 steps. **Redo** (<kbd>Ctrl</kbd>+<kbd>Y</kbd>) steps forward again. Saving clears the history. Inside
a text box, <kbd>Ctrl</kbd>+<kbd>Z</kbd> undoes your typing as usual.

### Zoom and scroll

The mouse wheel zooms at the pointer. Use **Zoom In**, **Zoom Out** and **Fit Page** in the toolbar. The scroll bars
reach every part of the diagram. In **Pan Mode**, dragging empty space moves the view.

### Saving

**Save** (<kbd>Ctrl</kbd>+<kbd>S</kbd>) or **Save All** (<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd>). Open runtime screens and popups that show
the diagram reload by themselves when it is saved. Until then, operators see the last saved version.

## Navigation between screens

Operators can move between screens in four ways:

1. **Navigation Button** (Toolbox → Navigation). Set its **Diagram**. A full diagram replaces the screen; a popup opens
   on top. Optional **Parameters** pass values to the target (see [Parameters](animation.html#parameters)).
2. **Previous Button**: goes back to the screen shown before, with the parameters it had. In a popup, it closes the
   popup.
3. **On Press / On Release → Navigation** on any object, for example a click on a pump symbol that opens its faceplate
   popup. See [Touch actions](animation.html#touch-actions).
4. The runtime **Navigation** menu lists every diagram with **Navigation diagram** ticked, in the same folders as the
   Solution Explorer.

Diagrams the operator's access level does not allow are greyed out with a lock in the menu, and navigation to them
is refused.

## Popups

- **Show Popup** (Diagrams list or right-click) previews a popup in the designer.
- In Run mode, a popup opens in a window sized to its Width × Height, scaled down if the window is smaller.
- A popup can contain navigation buttons and can open further popups.
- A popup can receive parameters, which makes one faceplate serve many motors or valves.

## Reports use the same designer

Reports are designed exactly like diagrams, on a Letter page. See [Reports](reports.html).

## Design tips

- **Make a template diagram** (frame, title, navigation bar), then **Duplicate** it for new screens.
- **Use popups with parameters** for repeated equipment: one *Motor faceplate* popup with `#1` tags serves every
  motor.
- **Keep colors meaningful.** Use the same color for running everywhere, and keep bright colors for alarms.
- **Lock** background drawings and frames so they cannot be moved by accident.
- **Test at the real resolution** of the operator monitor, and on a touch panel if one is used.
- Use **Tools → Cross Reference** before you delete tags that screens may use.
