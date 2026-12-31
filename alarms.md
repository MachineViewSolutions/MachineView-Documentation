# Alarms

An *alarm* watches one tag and becomes active when one of its conditions is met, for example *Level > 90*. Active
alarms show in alarm banners, can be announced with speech or a sound, can send e-mails, and are recorded in the
alarm history with every acknowledgement. The AlarmService evaluates alarms on every new value of their tags.

## Creating an alarm

1. Right-click **Alarms** → **Add New Alarm...**, or open **Alarms → Alarm definitions** and select **Add Alarm**.
2. Fill in the alarm:

    | Field | Description |
    |---|---|
    | **Name** | Unique in the project, for example `Tank1_Level` |
    | **Description** | Free text, for example *Tank 1 level* |
    | **Enabled** | A disabled alarm is never active |
    | **Tag** | The tag to watch: a numeric or Bool tag |
    | **Class** | Optional, for example *Process*, *Safety*, *Maintenance*. Suggestions come from the classes already used. |
    | **Group** | Optional, for example *Line 1*, *Utilities*. Used for filters and e-mail alerts. |
    | **Deadband** | The value must come back past the limit by this much before the condition clears (see [Deadband](#deadband)) |
    | **Conditions** | One or more conditions (see below) |

3. Select **Add Condition** for each condition, then **Save**.

## Conditions

One alarm can have several conditions on its tag, each with its own message and priority:

| Field | Description |
|---|---|
| **Condition** | `>` `>=` `<` `<=` `=` `<>`, **± deviation** or **Δ rate of change** |
| **Setpoint** / limit | The value to compare with |
| **Priority** | 1 to 1000; higher is more important |
| **Message** | The text operators see. It can show tag values: `High level: {Tank1_Level|0.0} %` |

When several conditions are met at the same time, the one with the **highest priority** is the alarm's active
condition. A typical level alarm:

| Condition | Setpoint | Priority | Message |
|---|---|---|---|
| `>` | 80 | 500 | High level |
| `>` | 95 | 800 | High high level |
| `<` | 10 | 500 | Low level |
| `<` | 5 | 800 | Low low level |

For a Bool tag, use `= 1` (or `= 0` for a *not running* alarm).

### Deviation

**± deviation** is active while the tag is more than the limit away from a **reference**, up or down. The reference
is a fixed value or another tag, for example a controller's setpoint. A change of the reference tag re-evaluates the
alarm. Example: *Temperature deviates more than 5 °C from its setpoint.*

### Rate of change

**Δ rate of change** is active while the tag changes faster than the limit per **second**, **minute** or **hour**,
up or down. MachineView measures the change over the last period. Until it has a full period of values, it scales
the change so far (it needs at least 5 seconds, or the period if that is shorter). It checks every second, so the
alarm clears when the value stops changing. Example: *Pressure rises or falls more than 2 bar per minute.*

### Deadband

Deadband stops an alarm from chattering when the value hovers around the limit. With limit `> 80` and deadband 2,
the alarm becomes active above 80 but clears only below 78. Deadband applies to every condition of the alarm.

## Alarm states and acknowledgement

Every alarm is in one of four states:

| State | Meaning | Banner color |
|---|---|---|
| **Active and Unacknowledged** | The condition is met and nobody has acknowledged it | Red, blinking |
| **Active and Acknowledged** | The condition is still met; an operator has acknowledged it | Red |
| **Inactive and Unacknowledged** | The value is back to normal, but nobody acknowledged the alarm | Amber |
| **Inactive and Acknowledged** | Finished; no longer listed as a current alarm | |

- A condition becoming met, or a higher-priority condition taking over, makes the alarm **Active and
  Unacknowledged** again.
- Acknowledging records the user's name and the time.
- Operators must be signed in to acknowledge.

!!! warning
    Acknowledging an alarm only confirms that the operator has seen it. It does not reset equipment or make anything
    safe.

## Alarm banner

**Toolbox → Alarms → Alarm Banner** shows alarms on a screen.

| Property | Description |
|---|---|
| **Current alarms only** | On: current alarms (all but *Inactive and Acknowledged*). Off: alarm history over the last **Hours back** (default 24). |
| **Rows shown** | Most rows shown (default 50) |
| **Class filter**, **Group filter** | Empty = all, or a comma-separated list |
| **Filter** | The banner's default filter (see below) |
| **Columns** | Each column with **Show** and a **width** in pixels: Time, State, Alarm, Class, Group, Value, Message and User (User appears in the history). Message takes the remaining width unless it has a width. |
| **Show top bar (acknowledge, filter)** | Shows or hides the top bar |

The **top bar** has, from left to right: **Acknowledge** (the selected alarm), **Acknowledge All**, **Reset Filter**,
**Filter**, **Suppress**, **Suppressed (n)**, the filter text and the number of unacknowledged alarms. In Run mode, click
a row to select it.

### Suppressing alarms

**Suppress** hides alarms for a time, for example while a sensor is repaired. Check the alarms (the selected row is
checked; **All alarms** lists every alarm of the project, not only those in the banner), choose **Suppress for** (15
minutes to 24 hours, or *Other...* in minutes, at most a week) and an optional **Reason**.

A suppressed alarm is left out of every alarm banner on every screen and client, Acknowledge All leaves it alone, and
its alarm sound is not played. The alarm service still records its events in the alarm history. The suppressions are
kept in the project's `Alarms\Suppressed.json`.

**Suppressed (n)** lists the suppressed alarms with when the suppression ends, the time left, who set it and why.
Uncheck an alarm (or **Uncheck all**) and select **Make n active** to end its suppression now. Otherwise it becomes
active again by itself when its time runs out.

In the designer the banner is empty (*Alarms are shown in Run mode*).

### Filters

A filter is a list of conditions, each made of a **field**, an **operator** and a **value**, optionally with **NOT**.
The conditions are joined with **AND** / **OR**; AND binds before OR.

| Field | Values |
|---|---|
| **State** | The four states, plus *Active*, *Inactive*, *Acknowledged*, *Unacknowledged* |
| **Class**, **Group**, **Message**, **Alarm** | Text |
| **Severity** | The condition's priority |

Operators: *is*, *contains*, *starts with*, `>=`, `<=`, `>`, `<`. Example: *Severity >= 700 AND State is
Unacknowledged*.

In Run mode, **Filter** opens the filter editor. A change applies to that screen only; **Reset Filter** returns to the
banner's default. Opening the screen again also starts from the default.

### Alarm buttons

For touch screens, add **Acknowledge Button**, **Acknowledge All Button**, **Alarm Up** and **Alarm Down**. Alarm Up
and Alarm Down select the row above or below and scroll it into view. Acknowledge All acknowledges every
unacknowledged alarm the banner covers, with its filters.

## Alarm sounds

**Alarms → Alarm Sounds** sets how Run screens announce a new active alarm:

| Option | Settings |
|---|---|
| **Text to speech** | **Voice** (the browser's voices, or *Browser default*), **Message** (default `Alarm. {Name}. {Message}`; also `{Priority}`, `{Value}`, `{Class}`, `{Group}`), **Speed**, **Preview** |
| **Sound** | Choose the **Sound** from the list: six built-in sounds (*Alarm 1* to *Alarm 6 (built-in)*) and the project's own WAV files. **Upload** adds a WAV file (at most 10 MB); delete removes an uploaded file (built-in sounds cannot be deleted). **Preview** plays the selection. |

Both are off by default, and only one can be on at a time. **Volume** applies to both. Select **Save**.

!!! note
    Browsers start sound only after the page has been clicked once. On a dedicated operator station, start the
    browser in kiosk mode with autoplay allowed, for example Chrome with
    `--autoplay-policy=no-user-gesture-required`.

## Alarm history

**Alarms → Alarm history** lists recorded events. Pick the period and select **Load**. Each event shows Time, Alarm,
State, Message, Value, and the User for acknowledgements. **Filter** opens the same filter as the alarm banner (state,
class, group, severity, message, alarm name); **Reset Filter** shows all events again. Messages keep the tag values from the moment the event was
recorded.

Events older than 30 days are compressed automatically to save space. This is invisible when you read the history.

The history is stored in `Alarms\AlarmHistory.db` in the project folder, apart from the alarm definitions
(`Alarms.db`), or on another local disk chosen on the project page ([Data storage](projects.html#data-storage)).
Projects from before this version have their history moved from `Alarms.db` into `AlarmHistory.db` automatically the
first time.

## Import and export

**Tools → Alarm Import / Export...** exchanges alarms with Excel: one row per condition, rows with the same Name form
one alarm, and tags are given by name. Deviation and rate-of-change conditions use the columns Reference,
ReferenceTag and RatePeriodSeconds. Imported conditions replace the alarm's existing conditions. See
[Import and export](import-export.html).

## Good practice

- Give every alarm a clear message that says **what** is wrong, for example *Tank 1 level high high* rather than
  *Alarm 17*.
- Use priorities consistently, for example 100–399 low, 400–699 medium, 700–1000 high.
- Use deadband on analog alarms, and a delay in the PLC for very noisy signals.
- Use classes and groups so that each area's banner and e-mail alerts show only their own alarms.
- Review alarms that are often active and unacknowledged. An alarm that operators ignore is not doing its job.
