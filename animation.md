# Tag bindings and animation

Objects on a diagram come alive through *tag bindings*. A pump turns while its run tag is 1, a tank fills with its
level, a lamp changes color with a state, a button writes a command, and a faceplate opens when an object is clicked.
This topic explains how bindings work. The [Display objects reference](objects.html) lists what each object offers.

## Two kinds of tag properties

- **Value objects** have their own **Tag** property among their properties: displays, inputs, gauges, sliders,
  trends, PID faceplates, Text Input and the Value object. Set the Tag and the object shows (and, for inputs, writes)
  that tag.
- **Animations** are set in the **Tags** section of the Properties window, under the object's own properties. Here
  one object can be driven by several tags, one tag per animation.

## The Tags section

1. Select the object on the diagram.
2. In **Properties**, under **Tags**, select **Add Tag** and pick a tag. Use the tag picker's folder tree and search
   box, or select **#** to type a [parameter](#parameters) pattern instead.
3. Tick what the tag drives. The options of each animation appear under it once it is ticked.
4. Select **Add Tag** again to bind another tag to other animations.

Each animation can be driven by one tag only. An animation already bound to another tag is greyed out and shows that
tag's name. Remove a tag with its delete button; its animations go with it.

### Animations

| Animation | Objects | What it does |
|---|---|---|
| **Run Animation** | Symbols with moving parts: fans, pumps, blowers, motors, agitators, mixers, conveyors, animated pipes | Runs while the tag is not 0. |
| **Color** | Symbols with state colors: blowers, boilers, conveyors, fans, indicators, motors, pumps, valves, mixers, mining and industrial symbols; ISA symbols; pushbuttons; the Button | Recolors the object by the tag's value (see [Color and states](#color-and-states)). ISA symbols use an active line color while the tag is not 0. |
| **Fill** | Tanks, mixers, reactors | Fill level: **Level min** (default 0) = empty, **Level max** (default 100) = full |
| **Visibility** | Almost every object | Shows the object only while the tag equals **Visible value** |
| **On Press** / **On Release** | Every object except Navigation Buttons | Writes to the tag when the object is pressed / released (see [Touch actions](#touch-actions)) |
| **Mode** | Buttons and pushbuttons | Momentary or Maintained write (see [Buttons](objects.html#buttons)) |

In the designer, animations do not run, so the screen stays still while you work. They run only in Run mode.

## Color and states

Recolorable symbols have **Color** and **States**:

- **Color** recolors the whole symbol, or its main part (for example a fan's blades or an indicator's lens). Empty
  means the symbol's own colors. Recoloring keeps the drawing's shading and highlights.
- **States** is a list of *tag value → color*, by default `0` and `1`. Select **Add state** for more states. In Run
  mode, the state whose value equals the tag gives the color. A state without a color uses **Color**.
- Each state can **Blink** between its color and a second color, about once a second. An empty second color uses the
  object's default color.

Typical states for a motor:

| Value | Color | Blink |
|---|---|---|
| 0 | Grey (stopped) | |
| 1 | Green (running) | |
| 2 | Red (fault) | Blink with dark red |

Every color box has a color picker with a standard palette and **Saved colors**: up to 48 colors kept per project.
Select **Save** to add the color you are picking, click a saved color to reuse it exactly, or hover a saved color and
click its **×** to remove it. Every color box of the project shows the same saved list.

## Visibility

Tick **Visibility** for a tag, then set **Visible value**. In Run mode, the object is shown only while the tag equals
that value (1 / 0 for on / off tags). Otherwise it is hidden: nothing is drawn and clicks pass through it. A tag that
has no value yet also hides the object. The designer always shows the object.

Use visibility for fault messages, mode-dependent controls, or *Local / Remote* overlays. Trends, report objects,
alarm objects and recipe objects do not have Visibility.

## Touch actions

**On Press** and **On Release** make any object act as a button:

| Action | Needs | Writes |
|---|---|---|
| **Toggle tag** | A tag | 1 when the tag is 0, otherwise 0 |
| **Set tag value** | A tag and a value | The value |
| **Navigation** | A diagram, optional parameters | Opens the diagram, or the popup on top (no tag needed) |

For navigation, tick *On Press go to diagram* (or on release) under the tags and pick the diagram. Releasing the
pointer outside the object also counts as On Release. Touch actions work in Run mode only, and they respect the
object's [Security](#security).

Example: a pump symbol with **On Press → Navigation** to the popup *PumpFaceplate*, with parameter `#1 = Pump1`.

## Security

Objects that change values have a **Security** setting at the bottom of the Tags section. These are buttons,
pushbuttons, switches, selector switches, sliders, Numeric Input, Text Input, the recipe Download button, and any
object with On Press / On Release set to Toggle or Set. The choices are:

- `* - No security (everyone)` (the default), or
- **Level 1** to **Level 10**, shown with the level names from Users.

A user below that level gets *Access denied - Changing this needs access level N or higher*, and nothing is written.
The server checks every write as well. See [Users and security](security.html#control-security).

## Parameters

Parameters let one diagram serve many pieces of equipment. Instead of a fixed tag, a tag field holds a **pattern**
with `#1` to `#5` in it:

1. On a tag field, select **#** to switch it to a text pattern, for example `#1_Speed`, `#1_Run` or
   `Line#2.Motor#1`.
2. On the Navigation Button or touch action that opens the diagram, set the **Parameters**: `#1 = Pump1`, `#2 = 3`.
   Select **Add #n** for more.
3. When the diagram opens, each `#n` is replaced by its value, and the resulting tag name is looked up (not
   case-sensitive). `#1_Speed` with `#1 = Pump1` becomes the tag `Pump1_Speed`.

Name tags in a regular way to get the most from this: `Pump1_Run`, `Pump1_Speed`, `Pump1_Fault`, `Pump2_Run` and so
on.

- Texts can use parameters too: `{#1_Speed|0.0}` shows the live value of `Pump1_Speed`.
- A parameter value can itself be `#1`, which passes on the current diagram's own `#1` to the next diagram.
- In the browser, the parameters show in the address as `?p1=Pump1&p2=3`, so a parameterised screen can be
  bookmarked.
- Diagrams opened from the Navigation menu get no parameters. Use Navigation Buttons for parameterised diagrams.
- For tags given by a parameter, write security is checked in the screen. Give such controls a Security level.

## Run Animation and the Tag

On symbols whose single **Tag** drives everything (older diagrams), the Tag drives the run animation and the state
colors. With no tag set, a ticked Run Animation runs all the time in Run mode. On tanks and mixers, the **Fill tag**
drives the level, so the agitator can follow a separate run tag. The first edit in the Tags section converts an older
node to the bindings described here. It keeps working unchanged until then.
