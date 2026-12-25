# Troubleshooting

Start with **System → Diagnostics**. **Runtime** shows driver health, **Service Logs** shows errors from every
program, and **Event Log** shows who changed what. The status bar shows whether the hub is connected.

## The browser

| Symptom | Cause and fix |
|---|---|
| The page shows only a spinner | The page is starting or reconnecting. Wait a moment. If it stays, reload with <kbd>Ctrl</kbd>+<kbd>F5</kbd>. |
| *The server cannot be reached* with a Reload link | MachineView.Server is not running, or the network is down. Check the server, then select Reload. |
| Every page goes to **setup** | `Users.json` is missing, so MachineView thinks it is a new installation. Restore the file from a backup, or create a new administrator. |
| *The sign-in page had expired* | The sign-in page was open too long, or you signed in or out in another tab. Sign in again. |
| The runtime shows *run/index.html is missing* | The browser runtime was not built or installed. Reinstall, or set `"RunClient": "Server"` to use the server runtime. |
| Sound does not play | Click the page once after it opens (browser rule), or start the browser with autoplay allowed. |
| Help → Documentation shows *not installed* | Copy the help files into `C:\MachineView\Documentation`. |
| Help → License Agreement shows *not installed* | Copy `MachineView_EULA.html` into `C:\MachineView\Licensing`. |

## Values

| Symptom | Check |
|---|---|
| All values are missing | **Hub connected** in the status bar? If not, start MachineView.HubService and check its log. |
| One driver's values are missing | Diagnostics → Runtime for that driver: connections, last error. The driver is **Enabled**? **Test Connection** in the driver. |
| One tag shows `---` or no value | The address and data type; the tag exists in the PLC; the value is in range for the data type |
| Values are wrong | The data type (for example REAL read as INT), scaling, byte order (Modbus `format=` setting), the right PLC or slot |
| Values update slowly | The driver's poll rate; overruns in Diagnostics → Runtime; too many fast tags on one device |
| A memory tag has no value | Nothing has written it yet. Write it from a screen or an expression. |
| An MQTT tag has no value | The broker is running; the device publishes to that exact topic (see the Topics tab); the `#field` path is right |

## Writes

| Symptom | Check |
|---|---|
| *Sign in to operate* | Sign in. View-only users cannot write. |
| *Access denied - Changing this needs access level N* | Your level is too low for the control. Ask an administrator. |
| The write is accepted but the value goes back | The PLC overwrites it every scan, or the PLC address is read-only. |
| A recipe download is refused | A value is outside its Min..Max, or you are not signed in. |

## Alarms

| Symptom | Check |
|---|---|
| An alarm never becomes active | The alarm is **Enabled**; the tag has values; the condition and setpoint; MachineView.AlarmService is running |
| The banner is empty in the designer | Normal: alarms show in Run mode only. |
| Acknowledge does nothing | You must be signed in. MachineView.AlarmService must be running (otherwise you are told the alarm was not acknowledged). |
| An alarm chatters (on / off) | Add **Deadband**. |

## Historical and trends

| Symptom | Check |
|---|---|
| No data | The logged tag is **Enabled**; MachineView.HistoricalService is running; the tag has values |
| A long Live Trend is empty | Spans over 15 minutes use logged history. Log the tag. |
| Reports show *sample* or empty charts | The report's tags are not logged, or *Hours back* covers a time without data. |

## E-mail and reports

| Symptom | Check |
|---|---|
| No e-mails | SMTP Settings → **Test...**; the alert is **Enabled**; the time limit has passed; Event Log entries for the failure |
| The SMTP password stopped working after a move | Enter it again (passwords are encrypted per computer). |
| A report is not printed | The printer address; for Windows printing, a PDF program installed on the server |
| A scheduled report did not run | The hub was running at that time; the schedule's date is not in the past |

## Designer

| Symptom | Fix |
|---|---|
| A panel is missing | **View** → the panel, or **Window → Reset Window Layout** |
| A node cannot be moved | It is **locked**: right-click → Unlock |
| Changes are read-only | You are not an administrator, or this server is a redundancy **secondary**. Edit on the primary. |
| A tag cannot be deleted | It is used by an alarm, logging, a recipe or an expression. Use **Tools → Cross Reference**. |
| A pipe has a gap or the wrong thickness | Select it and use **Standard pipe size**; drop it again next to the other pipe to snap |

## Git and GitHub

| Symptom | Check |
|---|---|
| Push fails with *HTTP 403* while creating repositories and listing them works | The token may read but not write that repository. For a fine-grained token, choose **All repositories** (or add the new repository) with **Contents: Read and write**. For a classic token, give it the **repo** scope. |
| *refused the sign-in* | The GitHub user name or token is wrong, expired or revoked. Enter it again and select **Test**. |
| A pull stops with a conflict | The same item was changed on both sides. Restore a version, commit, then pull again. |

## Services

| Symptom | Fix |
|---|---|
| A program does not connect to the hub | All programs use the same `Hub:Url` and `RootPath`; `Hub.key` is readable. Delete `Hub.key` and restart all MachineView programs to issue a new key. |
| A restore fails with *in use* | Stop the hub and alarm services for a moment, or restore under another name. |

## Getting help

Use **Help → Email Support...** to send a support request with the current logs attached. Describe what you were
doing, what happened and when, and include the version from **Help → About MachineView**.
