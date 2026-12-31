# Data tags

A *tag* is a named value: a level, a speed, a run command, a batch name. Screens, alarms, logging, recipes,
expressions, e-mail alerts, reports and the OPC UA server all use tags. Tags belong to a project, and tag names are
unique within it.

## Tag types

| Type | Where the value comes from | Writes go to |
|---|---|---|
| **Memory** | Held by MachineView. It is set by operators, expressions, recipes or OPC UA clients. | MachineView itself |
| **Device** | Read from a PLC or device through a [driver](drivers.html), at the tag's **Address** | The device, through the driver |
| **MQTT** | Set when a device publishes to the tag's topic on the project's [MQTT broker](mqtt.html) | A message published to the topic |

Memory tags are ideal for internal values (operator choices, calculated results) and for testing screens without a
PLC.

## Data types

| Data type | Values |
|---|---|
| **Bool** | 0 / 1 (false / true) |
| **Byte** | 0 to 255 |
| **Int16** / **UInt16** | −32 768 to 32 767 / 0 to 65 535 |
| **Int32** / **UInt32** | −2 147 483 648 to 2 147 483 647 / 0 to 4 294 967 295 |
| **Int64** / **UInt64** | 64-bit whole numbers |
| **Float** | 32-bit floating point (about 7 digits) |
| **Double** | 64-bit floating point (about 15 digits) |
| **String** | Text, for example a batch or recipe name |

Choose the type that matches the PLC's data type. A wrong type gives wrong values, for example a REAL read as INT.

## Creating a tag

1. Right-click **Tags** (or a tag folder) → **Add New Tag...**, or open **Tags** and select **Add Tag**.
2. Fill in the dialog:

    | Field | Description |
    |---|---|
    | **Name** | Up to 64 characters: letters, digits and `_`, not starting with a digit. Not case-sensitive (`Tank1` and `TANK1` are the same). Some words are reserved because expressions use them: `IF`, `CASE`, `SWITCH`, `true`, `false`, `null`, `pi`, `e`. |
    | **Description** | Free text. It is shown in tag pickers, tooltips and the OPC UA address space. |
    | **Tag type** | Memory, Device or MQTT |
    | **Data type** | See above |
    | **Driver** | Device tags: the driver to read through |
    | **Address** | Device tags: the address in the driver's syntax. MQTT tags: the topic (see [MQTT tags](#mqtt-tags)). Select **Browse** to pick it. |
    | **Scaling** | Numeric tags: raw and engineering ranges (see below) |

3. Select **Save**.

The Tags list is a paged, sortable and filterable grid with **Add Tag**, **Edit**, **Duplicate**, **Delete** and
refresh. It also shows the database file and the number of tags.

## Scaling

Numeric tags can convert a raw device value into engineering units with a straight line:

| Field | Example |
|---|---|
| **Raw min** / **Raw max** | 0 / 32767 (the analog input's counts) |
| **Engineering min** / **Engineering max** | 0 / 100 (percent) |

A raw value of 16383 is then shown as 50.0. Writes are converted back: an operator who enters 25 % writes 8192.
When the raw and engineering ranges are the same, the tag is not scaled. Scaling does not apply to Bool and String
tags, and it also applies to MQTT tags.

!!! note
    Scaling does not clamp. A raw value outside the raw range gives a value outside the engineering range. Use the
    PLC, or alarm limits, to deal with out-of-range values.

## Choosing tags

Wherever a tag is chosen - screen nodes, alarms, logged tags, expressions (result tag and **Insert tag**), recipe
ingredients, e-mail alerts, report triggers and Find and Replace - the field opens the same **tag browser**: the Tags
section's folders, with search. Double-click a tag (or select it and **OK**); **×** clears the choice.

## Browsing and structures

For drivers that support it (Allen-Bradley Logix, Beckhoff TwinCAT ADS, Siemens S7 Plus), **Browse** next to
**Address** connects to the controller and shows its tags as a tree with a search box.

- **Checkboxes - only the tags you want**: check the tags to create. Checking a structure, array or group checks
  every tag in it (check it again to clear them; a partly checked structure shows a dash). **Select all** at the top
  checks or clears everything. With more than one tag checked, **Add *n* Tags** creates only those, after a
  confirmation. **Make a tag folder for each structure, array and group** (on by default) puts them in folders like
  the controller's tree; off puts them all in the current folder. One checked tag works like selecting it.

- **A single value**: select it and select **OK**, or double-click it. The address and data type are filled in. A new
  tag is named by the whole path, with dots, brackets and array indexes turned into `_`:
  `Pump1.RunCommand` → `Pump1_RunCommand`, `Line.Motors[2].Speed` → `Line_Motors_2_Speed`. TwinCAT program names
  (`MAIN`, `GVL` ...) are left out.
- **A structure (UDT), function block or array**: select it and select **OK**. MachineView counts what it would
  create and asks you to confirm: the number of tags and sub folders, the members it will skip, and whether the
  5000-tag limit cuts the import short. Then it:
    - creates a tag folder named after the structure in the current folder,
    - adds a device tag for every member, with the matching data type, named by path (`Pump1_Status_Running`),
    - turns nested structures and arrays into sub folders.

    Members that cannot be one tag (pointers, multi-dimensional arrays, S7 arrays) are skipped and counted.

## MQTT tags

An MQTT tag takes its value from messages published to the project's [MQTT broker](mqtt.html).

| Address | Value |
|---|---|
| `plant/line1/temp` | The whole payload: a number, `true` / `false` / `on` / `off`, a quoted number, or `{"value": x}` |
| `plant/line1/motor#status.code` | The field `status.code` of a JSON payload |
| `sensors/a#temps[1]` | The second element of the array `temps` |

**Browse** opens the broker's live topic tree. JSON payloads open into their fields. **OK** fills in the topic, a
data type (Bool for true/false/on/off, otherwise Float) and a suggested name. You can also right-click a topic in the
Solution Explorer → **Create Tag...**, or use **Create Tag** in the MQTT Broker panel.

Writing an MQTT tag publishes the value to its topic (not retained): the plain value, or `{"field": value}` for a
field address.

## Folders

Organise tags in folders (right-click **Tags** → **New Folder...**, then drag tags in). Click a folder to show only its tags (and its sub folders') in the Tags list. Folders also give the
[OPC UA server](opcua.html) its browse tree. See [Solution Explorer](solution-explorer.html#folders) for selecting,
copying, moving and deleting many tags at once.

### Copying and pasting tags and folders

Copy tags, or whole tag folders with their sub folders and tags (select them, then <kbd>Ctrl</kbd>+<kbd>C</kbd> or
right-click → **Copy** / **Copy Folder**). Paste with <kbd>Ctrl</kbd>+<kbd>V</kbd> or right-click a folder or
**Tags** → **Paste...**. The **Paste Tags** window names the copies:

| Option | Meaning |
|---|---|
| **Find** / **Replace with** | Replaced in every name (e.g. `Motor01` → `Motor02`) |
| **Prefix** / **Suffix** | Added before / after each tag name (Suffix starts as `_Copy`; clear it when Find / Replace renames them) |
| **Match case** | Find only the exact case |
| **Replace in addresses** / **descriptions** / **folder names** | Also replace there, so `MAIN.Motor01.Speed` becomes `MAIN.Motor02.Speed` |
| **When a name is taken** | Add a number (`_2`, `_3` ...), or do not paste that tag |

The list below shows every new folder and tag with its new name, address and folder before you select **Paste**
(changes in blue, tags that will not be pasted struck through).

## Tag values in texts

Texts on screens can show live tag values. This works in a node's *Text* and *Title*, in Multistate Indicator state
texts and in alarm messages.

- Type `{Tag name}` or `{Tag name|0.0}` (with a number format), or select the **{ }** button next to the text box to
  pick the tag and format with a live preview.
- Tags are stored by their id, so renaming a tag keeps the text working.
- Diagram texts can use parameters: `{#1_Speed|0.0}`. See [Parameters](animation.html#parameters).
- The runtime shows the live value. `---` means the tag has no value yet. The designer shows `[Tag name]`.
- Alarm messages are filled in when the alarm event is recorded, so the alarm history keeps the value from that moment.

| Format | Shows |
|---|---|
| `0` | 42 |
| `0.0` | 42.3 |
| `0.00` | 42.27 |
| `#,##0` | 1,234 |
| `000` | 042 |

## Quality and missing values

Device and MQTT tags carry a *quality*. While a driver is disconnected or an address cannot be read, the tag's quality
is bad. Screens then keep the last value or show `---`, so do not rely on a frozen value. Check
**Diagnostics → Runtime** for the driver.

## Renaming and deleting

- **Renaming** a tag keeps it working on screens, alarms, logging, recipes and e-mail alerts, because they refer to
  the tag by id. [Expressions](expressions.html) use tag *names*, so MachineView warns you about expressions that
  still use the old name.
- **Deleting** is refused for tags used by alarms, logging, recipes or expressions. Use **Tools → Cross Reference**
  to see where a tag is used, and **Tools → Replace** (*Replace tag*) to switch its uses to another tag.

## Import and export

**Tools → Tag Import / Export...** (or **Export...** / **Import...** on the Tags section or a folder) exchanges tags
with Excel. The workbook has one row per tag, and the driver is given by name. On import, tags are matched by name:
existing tags are updated, and new ones are added. See [Import and export](import-export.html).
