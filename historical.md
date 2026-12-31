# Historical data and trends

The historian records tag values over time. You choose which tags to log and how. The HistoricalService writes the
values to monthly databases in the project folder. Trends, reports and the Data view read them back.

## Logging a tag

1. Right-click **Historical** → **Add New Logged Tag...**, or open **Historical → Logged tags** and select **Log Tag**.
2. Fill in:

    | Field | Description |
    |---|---|
    | **Tag** | The tag to log. Each tag can be logged once. |
    | **Mode** | **Periodic** or **On change** (see below) |
    | **Interval (ms)** / **Check every (ms)** | Periodic: how often a value is stored. On change: how often the value is checked. Minimum 100 ms. |
    | **Deadband** | On change: a new value is stored only when it has moved more than this since the last stored value. 0 stores every change. |
    | **Enabled** | Stops and starts logging without losing the settings |
    | **Keep data for** | Retention: *N* days, weeks or months, or 0 to keep the data for ever |

3. Select **Save**. Logging starts within a moment.

The Logged tags list shows each tag with its mode, interval, deadband, enabled state and the **Keep** column. Use
**Edit** and **Stop Logging**. Stopping logging keeps the data already logged.

### Periodic or On change?

| Mode | Stores | Good for |
|---|---|---|
| **Periodic** | The latest value every interval, changed or not | Values you want at regular times, for example for reports and averages |
| **On change** | A value when it has changed by more than the deadband (checked every interval) | Most analog values, states and counters; this saves a lot of space when values are steady |

Example: a tank level logged *On change* every 1000 ms with deadband 0.2 stores a value only when the level moves by
more than 0.2 %, and at most once a second.

## Viewing logged data

Open **Historical → Data** (or select **View data**). Pick a **tag** and a **time range**, then **Load**. A chart and
a grid of samples (Time, Value, Text, Quality) are shown.

## Deleting data

| Command | Deletes |
|---|---|
| **Delete range** | The selected tag's samples in the chosen time range |
| **Delete older months** | Whole month files older than the number of months you enter, for every tag |

You are asked to confirm. Deleted data cannot be restored, except from a [backup](projects.html#backup-and-restore).

## Retention and compression

MachineView keeps the historian small without any maintenance:

- **Compression.** Samples older than 2 hours are packed into compressed hourly blocks per tag. Each block also stores
  the count, minimum, maximum and average for the hour. A slowly changing value typically takes about a tenth of the
  space after compression. Reading is the same before and after compression.
- **Retention.** Once an hour, each tag's data older than its **Keep data for** limit is deleted, and month files that
  are left empty are removed.
- **Files.** Each month is a separate file, `Historical\History_yyyy-MM.db`, in the project folder - or in a folder on
  another local disk chosen on the project page ([Data storage](projects.html#data-storage)). A finished month's file
  shrinks when it is fully compressed.

The compression age can be changed with `Historical:KeepUncompressedHours` in the HistoricalService's settings (see
[System architecture](architecture.html#settings-appsettingsjson)).

### Estimating storage

A rough guide to the amount of data: 100 tags logged periodically every second store about 8.6 million samples a
day, while the same tags logged *On change* store only their real changes. Use *On change* with a
sensible deadband, and the longest interval that still shows what you need.

## Trends on screens

### Live Trend

**Toolbox → Trends → Live Trend** draws one or more tags as moving lines.

| Property | Description |
|---|---|
| **Tags (tag → color)** | One row per line: a check box (shown at first), the color, the tag and a name (empty = the tag's name). **Add tag** adds a row. **Logged (Historical) tags only** narrows the tag list to tags of the Historical section. |
| **Show the tag list (check boxes)** | The legend under the chart, with a check box per tag |
| **Value axis minimum** / **maximum** | Fixed axis range (empty = automatic) |
| **Time span**, **Time span unit** | How much time is shown, for example 10 minutes |
| **Line thickness (px)** | Default 2 |
| **Show top bar (pause, time span)** | Pause / Resume and *Show last [n] [Seconds / Minutes / Hours / Days / Weeks]* for the operator |

Up to 15 minutes, the trend plots values as they arrive, every second. A longer span reads the tag's logged history
plus the newest values, so log the tags you want to show over longer spans. A trend that opens shows its full span at
once.

### Historical, Spline, Column and Stock trends

**Toolbox → Reporting** has trends over logged history: **Historical Trend** (lines), **Spline Trend** (smooth lines),
**Column Trend** (average per interval) and **Stock Trend** (open / high / low / close per interval). Each has the same
**Tags (tag → color)** list as the Live Trend; its tag list starts with only the logged tags, because these trends read
the history database. Set **Hours back** for the time range and **Refresh every (seconds)**; Column and Stock trends
also have **Interval per bar / candle (minutes)**. The Column Trend has a **Direction**: *Up* (columns from the
bottom), *Down* (from the top), *Right* or *Left* (horizontal bars). Several tags are drawn side by side. These trends
also print in [reports](reports.html), with every shown tag.

Trends made before tags could be listed keep their single tag; it becomes the first row of the list the first time
the list is changed.

### Pie Chart

**Toolbox → Reporting → Pie Chart** draws a slice per tag (**Tags (tag → slice color)**). **Value** is the tags'
*Current value*, or their *Average*, *Minimum*, *Maximum* or *Last logged* value over the **Hours back**. **Donut**
leaves a hole in the middle; **Show values on the slices** and **Decimal places** set the labels.

### KPI Widget

**Toolbox → Reporting → KPI Widget** shows a key figure. **Kind** chooses the look:

| Kind | Shows |
|---|---|
| **Metric** | The tag's value, colored by the warning / critical limits |
| **Trend** | The value and its change against the value **minutes ago** |
| **Sparkline** | The value and a small line of the last **Sparkline span (minutes)**, scaled to its own values |
| **Progress**, **Gauge** | The value between **Minimum** and **Maximum** (numbers, or the **Minimum tag** / **Maximum tag**) |
| **Bars** | **Bars show** *Tags*: the current value of each tag of the **Tags** list. *Tag history*: the Tag's logged values per **Interval (minutes)**, **Number of bars** up to now, as the *Average*, *Maximum*, *Minimum*, *Last* or *Increase* (last minus first, for counters such as parts per hour) of each interval |
| **Donut** | The current values of the Tags; the middle shows their total (or the Tag's value when a Tag is set) |
| **Breakdown**, **Status list** | The current values of the Tags, each in its color |

**Compare with** shows the change under the value (*↑ 76 pcs vs. previous*): *Auto* (Trend compares with the value
minutes ago, the others not), *None*, *Value minutes ago* (the logged value **Value ... minutes ago**; without a log, the
oldest value received since), or *Tag* (another tag's value, for example the last shift's count, or a fixed
**Comparison value**). **Change text** is the text after it. The change is green when the value moved the good way:
up, or down when **Higher is better** is off (a reject rate).

**Target** is a number or a **Target tag**. **Warning below / above** and **Critical below / above** color the value.
**Footer text** can show tag values (for example *Shift target: {tag}*). In Run mode the widget shows the tag's live
value; before the first one arrives, its newest logged value (else —). The colors are empty at first: the widget then
follows the Light or Dark theme. Set a color to override it.

### Tag list, Properties and Export at run time

Every trend and chart has a tag list under it (**Show the tag list**): uncheck a tag to hide its line, slice or bars,
check it to show it again. Right-click a trend or chart in Run mode for its menu:

- **Properties...** changes its tags (add, remove, color, name, shown), time span or hours back, refresh, interval,
  direction and value axis. The changes last until the screen is opened again; the saved diagram does not change.
- **Export to CSV...** saves the data of the time range on screen as a CSV file. Choose the tags and the layout:
  **Stacked** (one row per value: date / time, tag name, value) or **Unstacked** (one row per time with a column per
  tag). A zoomed trend exports the zoomed range.
- **Back to saved settings** (after a change) returns to the trend's own settings.

### Operating trends

| Action | Result |
|---|---|
| <kbd>Ctrl</kbd>+drag a box on the trend | Zoom into that time range and value range (a flat box: the time range only) |
| <kbd>Ctrl</kbd>+click | Zoom in 2× around that point |
| **Trend Up / Down** buttons | Move the value axis by a quarter of its range |
| **Trend Left / Right** buttons | Move the time axis by a quarter of the window (Right stops at now) |
| **Trend Pause** / the top bar's Pause | Stop and resume updating; a *Paused* badge is shown |
| **Reset** | Back to the normal moving view after a zoom or move |

A tag that rarely changes still draws across a zoomed or moved range, because its last value is held.

## Troubleshooting

| Symptom | Check |
|---|---|
| No data in the Data view | The logged tag is **Enabled**; the tag has values (driver connected); the HistoricalService is running (Diagnostics → Service Logs) |
| Gaps in a trend | The driver was disconnected, or *On change* with a large deadband on a steady value (this is normal) |
| A long-span Live Trend is flat or empty | The tag is not logged. Log it in Historical. |
| The disk is filling | Shorter **Keep data for**, longer intervals, *On change* with deadband |
