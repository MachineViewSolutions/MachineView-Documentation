# Reports

A *report* is a printable page: a shift summary, a batch record, a daily production sheet. You design it like a
diagram, on a Letter page. MachineView makes it into a PDF with the latest values and history on request, on a
schedule, or when a tag event happens. The PDF can then be saved, e-mailed and printed.

## Creating a report

1. Right-click **Reports** → **Add New Report...**, or open **Reports** and select **New Report**.
2. Enter a **Name** and **Description**, and choose the **Page**: *Letter, portrait* (816 × 1056) or
   *Letter, landscape*.
3. Select **Save**. The page opens in the designer. It is always white, also in the Dark theme, because it shows the
   colors it prints with.
4. Design the page with the **Reporting** objects and the other Toolbox objects, then save.

## What prints

| Object | Printed as |
|---|---|
| **Text** | The text. It can use placeholders: `{Report}`, `{Project}`, `{Date}`, `{Time}`, `{DateTime}`, `{Trigger}`, as well as tag values `{Tag|0.0}` |
| **Numeric Display**, **Numeric Input**, **Value** | The current value |
| Shapes, lines, **Image** (JPEG, PNG) | As drawn |
| **Historical**, **Spline**, **Live Trend** | A line chart of the logged history over the trend's *Hours back* |
| **Column Trend** | Averages per interval |
| **Stock Trend** | Open / high / low / close per interval |
| **Alarm Banner** | A table: current alarms, or the history of its hours, with its filters |
| Other objects (symbols, buttons, gauges) | Labelled outlines |

Trends and history in reports need the tags to be [logged](historical.html).

## The Reports list

Click **Reports** for the list: **New Report**, **New Folder**, **Open**, **Preview PDF**, **Schedule**, **Run Now**,
**Properties**, **Duplicate** and **Delete**. Below the list are the PDFs saved for the selected report (name, made,
size). Click one to open it.

- **Preview PDF** opens the PDF with the latest values in a new tab. Nothing is saved or sent.
- **Run Now** runs the report with its schedule's actions (save, e-mail, print) straight away.

## Scheduling

**Schedule** (in the list, the right-click menu, or right-click on the report page) sets **When** the report is made
and **Then** what happens to it.

### When

| Trigger | Description |
|---|---|
| **On request only** | Made only with Run Now / Preview PDF |
| **Date** | At a date and time: once, at the start or end of every day / week / month / year, monthly or yearly on a date |
| **Time of day** | At HH:mm on the chosen weekdays |
| **Tag** | When a tag condition becomes true, for example `BatchDone = 1`. The rising edge counts, and the report is not made again within the set number of minutes. |

Date and time-of-day triggers use the clock of the MachineView server. The hub checks them every 15 seconds. A time
that passes while the hub is not running is not caught up later.

### Then

| Action | Description |
|---|---|
| **Save** | Saves `Reports\Output\{Name}_{date_time}.pdf` in the project folder, and deletes saved copies older than *N* days |
| **E-mail** | Sends the PDF as an attachment through the project's [SMTP settings](email-alerts.html#smtp-settings). Subject and body can use the placeholders. |
| **Print** | To a network printer that prints PDF directly (`host` or `host:port`, default port 9100). Or through Windows, using the program registered to print PDFs, on a named printer or the default printer. |

!!! note
    Printing through Windows needs a PDF program that can print (for example Adobe Reader or SumatraPDF), installed on
    the MachineView server, where the hub runs.

Every report run is written to the event log.

## Reports in the runtime

In Run mode, **Reports** in the menu bar (shown when the project has reports) lists the project's reports. For each
one, operators can select **View now**, or open the PDFs it has saved. Signed-in users only.

## Tips

- Put the report title, `{Project}` and `{DateTime}` in a header text, and `{Trigger}` to show why it was made.
- Use Column trends with a 60-minute interval for hourly production figures, and Stock trends for min / max per
  shift.
- For a batch report, trigger on a *batch complete* tag and show the batch's tags with Numeric Displays.
- Keep **Save** on with a retention period, so that there is always a copy even if an e-mail fails.
