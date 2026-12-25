# Diagnostics and maintenance

This topic covers the tools for checking a running system, finding things in a project, and getting support.

## Diagnostics

Open **System → Diagnostics** in the Solution Explorer. It has three tabs.

### Service Logs

The daily text logs of every MachineView program: Server, HubService, AlarmService and HistoricalService.

- Filter by **time range** (quick choices: 1 h, Today, 7 days), **service**, minimum **level**, **category** and
  **text**. The text search also covers error details.
- The newest lines are listed first, with counts of errors and warnings. Expand a line that has an exception to see
  the details.
- **Live** follows the logs every 3 seconds.
- **Export** downloads the lines shown as a .txt file.

The log files are in `C:\MachineView\Logs` (`MachineView-yyyyMMdd.log`, `HubService-yyyyMMdd.log` ...) and are kept
for 30 days.

Driver connections in the HubService log: the start of an outage is logged at once with the reason
(*PLC1 (Plant1): the device did not accept the connection: Socket Exception -> Connection refused (connection 1
down)*), repeats once a minute, and the end with its length (*PLC1 (Plant1) connection 1 connected again after 42 s
(down since 09:33:00)*). Ask the [Diagnostic Assistant](ai-assistant.html#timelines) *when did PLC1 drop out today?* for a
summary.

### Event Log

The audit trail (`Events.db`): sign-ins, failed sign-ins, user changes, configuration changes, tag writes, alarm
acknowledgements, recipe downloads, imports, backups, reports, e-mails and redundancy changes. Each event has its
time, level, category, project, user and message. Filter by time, level, category, project, and text or user.

### Runtime

The hub connection, and each running driver with its protocol, connections, tags, scan times, overruns, failures and
last error. It refreshes every 5 seconds. Use it first when values are missing or slow.

| Column | Meaning |
|---|---|
| Connections | Open connections to the device |
| Tags | Tags currently read |
| Scan time | How long a read cycle takes |
| Overruns | Cycles that could not keep up with the requested rate |
| Failures, Last error | Read or connection errors, and the most recent message |

## Find and Replace

**Tools → Find...** or **Replace...** opens **Find and Replace** at the bottom.

- **Find** searches the project's tags (name, description, address), alarms (name, description, tag, class, group,
  messages), diagrams (names, node names and every node property, with tag properties matched by tag name), recipes,
  expressions and e-mail alerts. Options: match case, whole word, and which areas to search. Click a result to open
  it. A diagram result opens the diagram with the node selected and centred.
- **Replace text** changes text in node names and texts, descriptions, alarm messages and e-mail subjects and bodies.
  Names of tags, alarms and other items are not renamed.
- **Replace tag** switches every use of one tag to another: diagram nodes (trend pens and lists included), alarms,
  recipe ingredients, expression result tags and formulas, and e-mail alerts. Historical logging is left alone.
  Select **Show uses** first to see what will change.

Replacing asks first, needs an administrator and is written to the event log. Diagrams that are open in the designer
are changed on screen, so save them to keep the change. Closed diagrams are changed in their files.

## Cross Reference

**Tools → Cross Reference...** lists every tag with the number of places that use it. Tick **Unused tags only** to
find tags nothing uses. Choose a tag to see where it is used (diagram nodes and which property, alarms, historical
logging, recipes, expressions, e-mail alerts). Click a row to open it. Check here before deleting or renaming tags.

## Output and Error List

- **Output** shows what the designer did in this session: saves, imports, report runs, replications.
- **Error List** is reserved for project validation results (severity, code, description, project) and is empty in
  this version.

## Email Support

**Help → Email Support...** opens a support e-mail:

| Field | Value |
|---|---|
| **To** | support@machineviewsolutions.com (fixed) |
| **From** | Your e-mail address, so support can reply |
| **Subject** | *Support Request* (you may change it) |
| Message | Describe the problem: what you were doing, what happened, and what you expected |
| **Attachments** | The current log file of each MachineView program, ticked. They are sent together as `MachineView-Logs.zip`. |

**Send** sends the e-mail through a project's [SMTP settings](email-alerts.html#smtp-settings) (choose the project
under **Send with**). Replies go to your From address. When no project has SMTP settings, use **Download logs** to
save the logs zip, and **Open in mail app** to start an e-mail in your own mail program with To, Subject and the
message filled in. Then attach the zip yourself.

!!! tip
    Include the MachineView version (**Help → About MachineView**), the project name, and the time the problem
    happened. Support can then find it in the logs quickly.

## About MachineView

**Help → About MachineView** shows the version, the .NET version and the data folder.

## Routine maintenance

| Task | How often | How |
|---|---|---|
| Check backups are made | Weekly | Project page → latest backups; `C:\MachineView\Backups` |
| Copy backups off the server | Weekly | Copy the zips to other storage |
| Review warnings and errors | Weekly | Diagnostics → Service Logs, level *Warning* |
| Review driver health | Weekly | Diagnostics → Runtime: failures and overruns |
| Review alarm load | Monthly | Alarm history: alarms that are often active |
| Check disk space | Monthly | Historical retention; old backups |
| Remove unused tags | When needed | Cross Reference → Unused tags only |
| Record changes | Every change | Changelog |
| Test redundancy failover | Twice a year | Planned switch-over (see [Redundancy](redundancy.html)) |
