# Troubleshooting

Start with **System → Diagnostics**. **Runtime** shows driver health, **Service Logs** shows errors from every
program, and **Event Log** shows who changed what. The status bar shows whether the hub is connected.

## The browser

| Symptom | Cause and fix |
|---|---|
| The page shows only a spinner | The page is starting or reconnecting. Wait a moment. If it stays, reload with <kbd>Ctrl</kbd>+<kbd>F5</kbd>. |
| *The server cannot be reached* with a Reload link | MachineView.Server is not running, or the network is down. Check the server, then select Reload. |
| The installed app shows *Cannot reach the MachineView server* | Same causes. The app opens by itself when the server answers; **Try now** checks at once. |
| The installed app shows the browser's *can't reach this page* instead | The browser clears site data on close, which deletes the app's background script: add a cookie exception for the server (see [Runtime app (PWA)](pwa.html#the-app-shows-the-browsers-error-instead-of-its-own-page)). |
| Every page goes to **setup** | `Users.json` is missing, so MachineView thinks it is a new installation. Restore the file from a backup, or create a new administrator. |
| *The sign-in page had expired* | The sign-in page was open too long, or you signed in or out in another tab. Sign in again. |
| The runtime shows *run/index.html is missing* | The browser runtime was not built or installed. Reinstall, or set `"RunClient": "Server"` to use the server runtime. |
| Sound does not play | Click the page once after it opens (browser rule), or start the browser with autoplay allowed. |
| Help → Documentation shows *not installed* | Copy the help files into `C:\MachineView\Documentation`. |
| Help → License Agreement shows *not installed* | Copy `MachineView_EULA.html` into `C:\MachineView\Licensing`. |
| The browser warns about the certificate (*Your connection is not private*) | The device does not trust the server's HTTPS certificate. Open `/trust` on the device and follow the steps, or use a certificate it trusts (see [Certificates](certificates.html#https-server-certificate)). |
| The warning stays after trusting the certificate | The address is not in the certificate (for example an IP address with a public certificate): use a covered name, or add the name in **More names / IPs** (MachineView certificate authority). Restart the browser after installing a certificate on Windows. |
| The runtime shows **Trust this server** instead of **Install** | Browsers install the app only from a trusted server: see [Runtime app (PWA)](pwa.html#the-certificate-comes-first). |
| No **Install** button | See [Runtime app (PWA)](pwa.html#no-install-button). Firefox needs the *PWAs for Firefox* add-on. |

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
| An S7 Plus tag lost its value after a PLC download | The HubService log says why: the symbol is gone (renamed or deleted) or its type changed. Correct the tag's address or data type; moved symbols are followed automatically. See [Drivers](drivers.html#siemens-s7-plus-symbolic-addresses-after-program-changes). |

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
| No new data, and the service log says the history could not be written | The project stores its data on another disk ([Data storage](projects.html#data-storage)) that is missing or full, or the services' account cannot write there. Fix the disk; samples kept in memory (up to 100,000) are written when it is back. |
| **Move** in Data storage says a program still has the data open | Nothing was changed. Try again in a minute; if it keeps happening, restart the MachineView services and try again. |
| Reports show *sample* or empty charts | The report's tags are not logged, or *Hours back* covers a time without data. |

## E-mail and reports

| Symptom | Check |
|---|---|
| No e-mails | SMTP Settings → **Test...**; the alert is **Enabled**; the time limit has passed; Event Log entries for the failure |
| The SMTP password stopped working after a move | Enter it again (passwords are encrypted per computer). |
| A report is not printed | The printer address; for Windows printing, a PDF program installed on the server |
| A scheduled report did not run | The hub was running at that time; the schedule's date is not in the past |

## Certificates and secure connections

| Symptom | Check |
|---|---|
| An MQTT driver says *The broker may require a client certificate* | Choose a **Client Certificate** in the driver, and trust it on the broker |
| An OPC UA driver says *BadCertificateUntrusted* | The server refused MachineView's client certificate: trust it on that server (export it from Tools → Certificates → Own) |
| A device's certificate was refused by MachineView | It is in **Tools → Certificates → Rejected**: check it and select **Trust** |
| **HTTPS Server** shows an error | The certificate file or password, the key, the end date. The previous certificate stays in use until it is fixed. |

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
