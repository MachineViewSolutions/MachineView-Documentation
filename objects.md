# Display objects reference

This is the reference for every group in the Toolbox. The groups are listed in alphabetical order, as in the
Toolbox. Every object also has **Name**, **X**, **Y**, **Width**, **Height** and **Rotation**. Most objects have the
**Tags** section for [bindings, visibility, touch actions and security](animation.html).

!!! tip
    Hover the (i) icon next to a property name in the Properties window for a short description of that property.

## Air Compressors, Blowers, Boilers, Fans, Hoppers, Motors, Pumps, Reactors, Valves

Process equipment symbols drawn as detailed SVG artwork. They have no value display of their own; they show the
state of the equipment.

| Property | Description |
|---|---|
| **Run Animation** | Fans, impellers, blowers and agitators move while the bound tag is not 0 |
| **Speed** | Animation speed |
| **Color**, **States** | State colors with blink (blowers, boilers, fans, motors, pumps, valves) |
| **Fill**, **Liquid color** | Reactors: contents level and color |

Fans 1–7 are grey by default and take the state color on their blades. Valves include ball, butterfly and control
valves, pneumatic and motorised.

## Buttons

| Object | Description |
|---|---|
| **Round, Guarded, Square, Ribbed, Wide, Oblong pushbuttons** | Industrial pushbuttons with pressed and released artwork |
| **Round / Octagonal / Station pushbutton** families | Choose the **Style** (plain, ribbed, symbol, or Start / Stop / Reset for Station) and **Cap color** |
| **Button** | A plain button with **Text**, **Font size** (8–72 pt), **Color** / **States** and **Text color** |

Every button has a **Mode**:

- **Momentary** writes **Value when pressed** while it is held, and 0 when released.
- **Maintained** switches the tag between **Value when pressed** and 0 on each click.

A button looks pressed only while it is held down. The tag's value picks its color (Color / States). **Pressed
(designer preview)** shows the pressed look in the designer.

## Controllers

Thirteen PLC symbols for system overview screens: Beckhoff CX, CompactLogix, ControlLogix, GE 9030, Keyence KV8000,
LSIS XBC, MELSEC FX5U, MicroLogix 1400, Omron CJ2M, S7-1200, S7-1500, SLC 500 and Toyopuc PC10G. Use **Color** /
**States** or **Visibility** to show a controller's communication state.

## Conveyors

| Object | Description |
|---|---|
| **Belt Conveyor** | Drawn at the node's size. Choose **Finish** (Silver, Graphite) and **Slope** (horizontal, rise / fall 15°, 30°, 45°, vertical). **Color**, **Speed**, **Direction** and **Run Animation** (moving belt). Longer conveyors get more belt dashes, and the rollers stay round. Changing the slope keeps the belt's length and thickness. |
| **Overhead Conveyor** | A line (drag from its start to its end; 10 wide). Drawn as a rail with carriers that travel along it like the flow in a Straight Pipe. **Line width**, **Line color** (the rail), **Run Animation**, **Tag** (Run mode: the carriers move while it is not 0; no tag = always), **Carrier color**, **Speed** and **Direction** (Forward = from the line's start to its end). |
| Cleated belt, flat belt, roller, screw, steel slat, twin strand chain | Side and overhead views, with state colors and run animation |

## Drawing

| Object | Properties |
|---|---|
| **Line** | Drawn from start to end; **Line color**, **width**. Lines have the same right-click menu as other objects, and can be aligned, spaced, rotated, flipped, grouped and moved in front of or behind other objects. |
| **Circle**, **Square**, **Triangle**, **Oval** | **Fill**, **Stroke** (outline) color, **Stroke width**, **Keep proportions** |
| **Image** | **Image** (pick from the project's [images](images.html), with a preview), **Fit** (Contain, Cover, Stretch, Original), **Opacity** |

Shapes accept tag bindings, so a square can serve as a colored status field or a click area.

## Gauges

| Object | Description |
|---|---|
| **Arc Gauge** | Arc with needle |
| **Linear Gauge** | Horizontal or vertical bar (**Orientation**), **Show value**, **Bar style** |
| **Radial Gauge** | Round dial with green / orange / red bands (**Show ranges**) |
| **Progress Gauge** | Progress bar |
| **Industrial Gauge** | **Style**: Radial dial, Arc, Semicircle, Segmented or Progress ring |
| **Instrument Gauge** | Instrument-style dial |
| **Horseshoe Gauge** | Horseshoe dial |

Common properties: **Tag**, **Value** (shown in the designer and until the tag has a value), **Title**, **Units**,
**Minimum** / **Maximum**, **Decimal places**, and **Accent**, **Background**, **Text**, **Track** and **Border**
colors. The value is shown as it is; the needle or bar stops at the ends of the range.

## Indicators

| Object | Description |
|---|---|
| **Multistate Indicator** | A rectangle that shows one of several states. Each state has a **value**, a **color**, an optional **blink** with a second color, and either **text** (with color and size: Default, Auto or pt) or an **image** from the project's Images. **Value** previews a state in the designer. |
| Indicators 1–6 | Pilot lights. The lens takes the state color; the bezel stays. |

Multistate Indicator texts can show tag values, for example `Speed {Pump1_Speed|0} rpm`.

## Industrial and Mining

**Industrial** (45 symbols): bottling, canning, packaging, palletizing, brewing, paper, plastics, water treatment and
more. **Mining** (36 symbols): continuous miners, shearers, crushers, cyclones, stackers, piles and other coal mining
and preparation equipment. All of them have state colors (**Color**, **States** with blink), Visibility and touch
actions. They start at 180 px.

## ISA

96 ISA-5.1 / P&ID symbols: valves, pumps, motors, vessels, heat exchangers, instruments and signal lines. Each has
**Line color**, **Fill color** and **Line color when the tag is not 0**. With a tag bound, Run mode draws the lines in
the active color while the tag is not 0 (valve open, motor running). In the Dark theme, ISA lines are drawn white
unless you set a color.

## Mixers

Mixers 1–6, with **Run Animation** for the agitator, **Fill** for the level and state colors on the drive motor.

## Navigation

| Object | Description |
|---|---|
| **Navigation Button** | **Text** and the target **Diagram**. A full diagram replaces the screen; a popup opens on top. **Parameters** `#1`–`#5` are passed to the target. |
| **Previous Button** | Back to the screen shown before, with its parameters. In a popup, it closes the popup. |

## Numeric

| Object | Description |
|---|---|
| **LED Numeric Display** | Seven-segment digits. **Digits**, **Decimals**, **On color** / **Off color** |
| **Numeric Display** | Value with **Format** and **Units**. **Font size** Auto (fits the node) or 8–72 pt, **Bold** |
| **Numeric Input** | The operator types a value (or uses the up / down arrows) and it is written to the tag. **Min**, **Max** and **Step** limit the entry; Font size, Bold. |
| **Value** | A label over a large value with units on a dark panel. **Label**, **Units**, **Decimal places**, **Font size (pt)** Auto or 8–72, and value / label / units / background / border colors |

## PID

| Object | Description |
|---|---|
| **PID Faceplate** | PV, SP and CV bars and readouts, each with its own **tag**, design value, min / max, units and color; **Title**, **Decimals**, panel colors |
| **Compact PID Faceplate** | The same in a smaller layout |

Faceplates display values. For operator setpoint entry, add a Numeric Input or Slider on the SP tag.

## Pipes

| Object | Description |
|---|---|
| **Straight Pipe** | Drawn at the node's size: the long side is the length, the short side the thickness (new pipes: 128 × 33). **Flow direction** (Right, Left, Down, Up; changing across ↔ up/down swaps width and height) |
| **Elbow** | **Turn** (for example *Right to Down*) and **Radius** |
| **45° Bend**, **Offset** | Direction changes |
| **Tee**, **Branch** | Tee (branch and inlet), cross, lateral, wye |
| **Pipe End**, **Reducer**, **Return** | Flange, blind flange, cap; concentric, eccentric; U and bridge returns |
| **Check Valve / Y Strainer**, **Inline Fitting** | Coupling, expansion joint, flange pair, sight glass, union |
| **Pipe 1** - **Pipe 7** | The older pipe drawings (straight, tee, cross, curve, elbow, 30° bends), also stretchable. Pipe 1 is added 28 high; the others with the same pipe thickness as Pipe 1, so they join up. Pipe fittings (elbows, tees, crosses, reducers) always fill their node, so they stay joined to straight pipes at every screen size. |

Animated pipes have **Flow color**, **Direction**, **Speed** and **Run Animation**. The flow is the Run Animation: bind
a tag to **Run Animation** in the Tags section and the dashes show and move while the tag is not 0; they are hidden
while it is 0. With no tag, a ticked Run Animation shows the flow all the time. The designer shows the dashes (still)
while Run Animation is ticked. The flow of straight pipes and belt conveyors keeps moving smoothly even while the
browser is busy (for example redrawing a trend). Pipes snap together on drop (hold <kbd>Alt</kbd> to place freely), and **Standard pipe size**
resets a pipe to the standard 32 px (small bore 16 px) thickness. In Run mode, pipes are placed on whole screen pixels,
so pipe runs stay joined at every resolution.

## Recipe

| Object | Description |
|---|---|
| **Recipe Selection** | A list of the project's recipes; clicking one selects it and loads it into the Recipe Table |
| **Recipe Table** | The selected recipe's ingredients: name, tag, value, min, max, the controller's live value and description. Values can be edited in Run mode; an out-of-range value turns red. |
| **Read Recipe Button** | Reads the recipe again (drops edits) |
| **Save Edits Button** | Saves the table's values into the recipe (sign-in required) |
| **Upload Button** | Copies the controller's current values into the table |
| **Download Button** | Writes the table's values to the controller after a confirmation (sign-in required; every value must be within min / max) |

The table and buttons follow a Recipe Selection named in their **Recipe selection** property (empty = the first one
on the diagram), so one diagram can have several recipe areas. See [Recipes](recipes.html).

## Reporting

Trends over logged history, for screens and for [reports](reports.html):

| Object | Description |
|---|---|
| **Historical Trend** | Lines of logged values over the last **Hours back** |
| **Spline Trend** | The same with smoothed lines |
| **Column Trend** | Average per interval, as columns |
| **Stock Trend** | Open / high / low / close per interval (candlesticks) |
| **Pie Chart** | A slice per tag: current values, or average / minimum / maximum / last logged value over the hours back |
| **KPI Widget** | A key figure: metric, trend, sparkline, progress, gauge, or several tags as bars, donut, breakdown or status list; white with dark text in every theme, like the other widgets (its colors can be changed) |

Each trend and chart lists its tags with a color per tag, and has a check box per tag in Run mode, a right-click
**Properties...** (this screen only) and **Export to CSV...**. Without data, a sample curve marked *sample* is shown in the designer. See [Historical data and trends](historical.html).

## Sliders

**Vertical Slider** and **Horizontal Slider**: the tag is written when the thumb is released, and the readout follows
while dragging. **Min**, **Max**, **Step**, **Decimals**, **Title**, **Units** and colors.

## Switches

| Object | Description |
|---|---|
| **Selector switches 1–5** | **Positions**: 2 (left, right) or 3 (left, center, right), with a value per position (left 0, center 1, right 1 or 2). The handle turns to the position whose value equals the tag. In Run mode, click the left / center / right part to turn it there and write that value. |
| **Switch** | An on / off switch that writes 1 / 0 |

## Tanks

Tanks 1–31 with **Fill** (0–100 %, the level shown in the designer), **Liquid color**, **Fill change time** (how fast
the level moves to a new value) and, on agitated tanks, **Run Animation**. In Run mode the **Fill** tag drives the
level: **Level min** (default 0) is shown as an empty tank and **Level max** (default 100) as a full one, so a tag in
liters, feet or raw counts needs no scaling expression. Values outside the range show empty or full.

## Text

| Object | Description |
|---|---|
| **Text** | **Text** (may embed tag values: `Level {Tank1_Level|0.0} %`), **Font size** Auto or 8–72 pt, **Bold**, **Align**, **Text color** (empty follows the theme) |
| **Text Input** | Shows a String tag's text; the operator types and presses <kbd>Enter</kbd> (or leaves the box) to write it, and <kbd>Esc</kbd> cancels. **Placeholder**, **Maximum length** (1–4000, default 82, the size of a Logix STRING), Font size, Bold, Align, colors |

## Trends

| Object | Description |
|---|---|
| **Live Trend** | A moving chart of one or more tags (pens). **Time span** and **Time span unit**; **Line thickness**. Up to 15 minutes it plots values as they arrive; longer spans read logged history plus the newest values. A top bar (**Show top bar**) has Pause / Resume and *Show last [n] [unit]*. |
| **Trend Up / Down / Left / Right** | Move a trend's value axis (a quarter of its range) or time axis (a quarter of the window). Right stops at now. |
| **Trend Pause** | Pauses and resumes a trend |

Trend buttons are bound to a trend by its **Trend** property (empty = the first trend on the diagram). In Run mode,
hold <kbd>Ctrl</kbd> and drag a box on any trend to zoom into that time range and value range, or <kbd>Ctrl</kbd>+click to zoom in 2×. After a
zoom or move, the trend stops following and shows **Reset**.

## Alarms

| Object | Description |
|---|---|
| **Alarm Banner** | A list of current alarms or alarm history (see [Alarms](alarms.html#alarm-banner)) |
| **Acknowledge Button** | Acknowledges the alarm selected in the banner |
| **Acknowledge All Button** | Acknowledges every unacknowledged alarm the banner shows |
| **Alarm Up** / **Alarm Down** | Select the row above / below in the banner (for touch screens) |

The buttons follow the banner named in their **Alarm banner** property (empty = the first banner on the diagram), and
have **Text**, **Font size**, **Color** and **Text color**.

## Adding your own symbols

Put SVG files in the server's `wwwroot\symbols\{Group}` folder (for example `symbols\Pumps`). They appear in the
Toolbox after MachineView.Server is restarted. ISA symbols use the same structure as the supplied files (PascalCase
names, CSS classes). Scripts in SVG files are removed for safety.
