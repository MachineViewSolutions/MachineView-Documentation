# Runtime operation

This topic is for operators and for those who set up operator stations. It describes what you see and do in Run mode.

## Opening the runtime

- Open the server address in a browser, for example `https://mv-server:5001`. The startup project's Main screen
  opens.
- Or open a project or screen directly: `/run/Line1`, or `/run/Line1/Boiler`.
- From the designer, select **Run** (administrators).

Bookmark the address you need, or set the browser to open it at startup (see [Operator stations](#operator-stations)).

While the browser Run client downloads and starts (mostly the first visit), a loading screen shows the progress, the
step (*Initializing application*, *Starting MachineView Client*), how much was downloaded, the speed and the number of
files. **Show Details** lists each file with its state (Loading, Loaded, Cached); **Hide Details** closes the list, and
the choice is remembered. The designer and the server Run page show the same screen while their styles and scripts
load and the connection to the server opens. It appears only when loading takes longer than a moment.

## The screen

| Area | Contents |
|---|---|
| Menu bar | **MachineView**, **Navigation**, **Reports** (when the project has reports), **Theme** (not when the project has its own diagram color), **Pan**, the project name, **Design** (administrators), the user, **Login** / **Logout**, **Full screen** |
| Screen | The diagram, scaled to fill the window |
| Overlay (top right) | **Home** (back to the Main screen), on screens other than the Main one |
| Status bar | The server connection |

The screen scales to any window size as one piece (positions, drawings and text together), so it looks as designed. When the window's shape differs
from the diagram's, the diagram's **Run mode scaling** setting either keeps the proportions (centered, the background
color beside it) or stretches the screen to fill the window (see [Choosing a size](diagrams.html#choosing-a-size)).
Resizing the window, or going full screen, re-fits the screen.

## Viewing and operating

By default, anyone can **view** screens without signing in: values, alarms, trends and navigation work, and the menu
bar shows **View only**. To **operate**, you must sign in with **Login**:

| Needs a sign-in | Examples |
|---|---|
| Writing values | Buttons, switches, sliders, numeric and text inputs, touch actions |
| Acknowledging alarms | Acknowledge buttons and the banner's acknowledge icons |
| Recipes | Save Edits and Download |
| Reports | The Reports menu |

When you are not signed in, a write shows *Sign in to operate*, and the control returns to the tag's value. Your
access level then decides which screens and controls you may use (see [Users and security](security.html)). An
administrator can switch view-only access off, so that the runtime needs a sign-in for everything.

**Login** opens a sign-in window over the screen, and **Logout** signs out on the spot: the runtime is not loaded
again, and the screen you are on stays open, now with the new user's rights. With view-only access off, the runtime
asks for a sign-in when it opens, and again after **Logout** or when a sign-in expires. Too many wrong passwords
lock the account for 15 minutes, as on the designer's sign-in page. **Forgot password?** opens the password reset
page.

## Installing the runtime as an app

The runtime can be installed as an app with its own window and icon: **Install** next to the user (Google Chrome and
Microsoft Edge are preferred; Safari on iPhone and iPad: **Share → Add to Home Screen**). Browsers install it only
from a server whose certificate they trust; until the device trusts it, **Trust this server** is shown instead. See
[Runtime app (PWA)](pwa.html).

## Navigation

- **Navigation** menu: every screen marked as a navigation diagram, in folders. The current screen is checked.
  Screens above your access level are greyed out with a lock.
- **Navigation buttons** on the screens open other screens or popups.
- **Previous** buttons go back to the screen shown before.
- **Home** (top right) returns to the Main screen.
- Clicking equipment may open a faceplate popup, if the project is set up that way.

**Popups** open on top of the screen. Close a popup with the **×** at its top right.
Several popups can be open at once.

## Using controls

| Control | How to use it |
|---|---|
| **Pushbutton / Button** | *Momentary*: active while you hold it. *Maintained*: each click switches it on or off. |
| **Selector switch** | Click the left, center or right part to turn it to that position |
| **Switch** | Click to switch on or off |
| **Slider** | Drag the thumb; the value is written when you release it |
| **Numeric Input** | Type a value, or use the arrows. The value is limited to the control's range. |
| **Text Input** | Type, then press <kbd>Enter</kbd> or leave the box to write; <kbd>Esc</kbd> cancels |
| **Touch areas** | Some objects act as buttons or open popups when clicked |

If a control needs a higher access level than yours, you see *Access denied - Changing this needs access level N or
higher*, and nothing is written.

### Virtual keyboard

On screens set up for touch panels, an on-screen keyboard opens when you tap a text or number box.

## Alarms

The **Alarm Banner** lists the alarms:

- **Red, blinking**: active and not acknowledged. **Red**: active and acknowledged. **Amber**: back to normal, but not
  acknowledged.
- Click a row to select it. Then select **Acknowledge** (in the banner's top bar, or an Acknowledge button) to
  acknowledge it, or **Acknowledge All** to acknowledge every alarm the banner shows.
- **Filter** narrows the list, for example to one class or to high priorities. **Reset Filter** goes back to the
  default.
- **Suppress** hides alarms for a time (no row, no sound); **Suppressed (n)** lists them and ends a suppression early
  when you uncheck it.
- **Alarm Up** / **Alarm Down** buttons move the selection on touch screens.
- New alarms may be announced by speech or a sound. Click the page once after it opens, so the browser allows sound.

## Trends

- <kbd>Ctrl</kbd>+drag a box on a trend to zoom into that time range and value range; <kbd>Ctrl</kbd>+click to zoom in 2×.
- Trend buttons move the view up, down, left and right; **Pause** freezes the trend.
- **Reset** returns to the normal moving view.
- In the trend's top bar, *Show last [n] [unit]* changes the time span for this screen.
- The check boxes under a trend or chart hide and show its tags.
- Right-click a trend or chart: **Properties...** changes its tags, colors and times for this screen, **Export to
  CSV...** saves the data shown (stacked or unstacked).

## Recipes

1. Select the recipe in the **Recipe Selection**.
2. Check the values in the **Recipe Table**. The *live* column shows the controller's current values.
3. Change values if needed (values outside their range turn red).
4. Select **Download** and confirm, to write the values to the controller.
5. **Save Edits** keeps your changes in the recipe. **Upload** copies the controller's current values into the table.

## Reports

**Reports** in the menu bar lists the project's reports. **View now** makes a PDF with the latest values. The saved
PDFs of each report are listed below it. PDFs open in a new browser tab.

## Pan, zoom and full screen

- **Pan**: when on, drag the screen to move it and use the mouse wheel to zoom. Turn it off to fit the screen to the
  window again.
- **Full screen** (top right) hides the browser bars, for a cleaner operator display. Press <kbd>Esc</kbd> or <kbd>F11</kbd> to leave.
- **Theme**: Light or Dark.

## Connection

The status bar shows the connection to the server. If the connection drops, the screen reconnects by itself, and
values flow again. With [redundancy](redundancy.html), the screen moves to the active server by itself, after a
*Switching to the active server* notice.

!!! warning
    When values stop updating or the connection is lost, the last values on the screen may be out of date. Follow
    your site's procedures; do not operate equipment on stale values.

## Operator stations

For a dedicated operator PC or panel:

- Start the browser in **kiosk / app mode** on the runtime address, for example
  `chrome --kiosk --autoplay-policy=no-user-gesture-required https://mv-server:5001/run/Line1`.
- Set the screen resolution to the one the screens were designed for, if possible.
- Turn on the diagrams' **Virtual keyboard** for touch panels without a keyboard.
- Give each operator their own user account, so that the event log shows who did what.
