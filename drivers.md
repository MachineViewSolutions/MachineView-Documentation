# Communication drivers

A *driver* is a connection from MachineView to one PLC or device. Each device tag names the driver it is read through.
All drivers run in the hub (MachineView.HubService). No OPC server or gateway is needed between MachineView and the
PLC.

## Supported protocols

| Protocol | Brand | Example address | Browse |
|---|---|---|---|
| Allen-Bradley ControlLogix / CompactLogix (CIP) | Allen-Bradley | `Program:MainProgram.Speed`, `Motor1.Speed`, `Status.5` (bit), `Data[3]` | Yes |
| Allen-Bradley SLC / MicroLogix / PLC-5 (PCCC) | Allen-Bradley | `N7:0`, `F8:2`, `B3:0/5` (bit) | |
| Allen-Bradley CSP (port 2222) | Allen-Bradley | `N7:0` | |
| Modbus TCP | Modbus | `40001` (holding register), `30001` (input register), `00001` (coil), `10001` (discrete input), `40010.3` (bit of a register) | |
| Siemens S7 (S7-200 / 300 / 400 / 1200 / 1500) | Siemens | `DB1.DBW0`, `DB1.DBD4`, `DB1.DBX0.0`, `M10.0`, `I0.0`, `Q0.1` | |
| Siemens S7 Plus (S7-1200 / 1500) | Siemens | Symbolic, picked with Browse (`8A0E0005.A.3\|Tank_DB.Level`), or typed: `"Tank_DB".Level`, `"Motor_On"` | Yes |
| Mitsubishi MELSEC MC (Q / L series) | Mitsubishi | `D100`, `M10`, `D100.3` (bit of a word) | |
| Mitsubishi MELSEC MC (iQ-R series) | Mitsubishi | `D100` | |
| Mitsubishi (CIP) | Mitsubishi | Controller tag names | |
| Omron FINS/TCP | Omron | `D100`, `W100`, `H100` | |
| Omron NJ / NX (CIP) | Omron | Variable names | |
| Keyence KV (MC protocol) | Keyence | `DM100` | |
| GE SRTP | GE / Emerson | `R1`, `%R100`, `%AI1`, `%AQ1`, `%M10.3` (bit) | |
| LS Electric XGT (FEnet) | LS Electric | The XGT device notation of the PLC | |
| Beckhoff TwinCAT ADS | Beckhoff | `MAIN.Speed`, `GVL.Motor.Running` | Yes |
| JTEKT TOYOPUC | JTEKT | The TOYOPUC device notation of the PLC | |
| OPC UA Client | OPC UA | `ns=2;s=MotorSpeed`, `ns=3;i=1001` | |
| MQTT Client | MQTT | `plant/motor/speed` (a topic on an external broker) | |
| Sparkplug B Edge Node | MQTT / Sparkplug B | `Motor/Speed` (a metric of this node) | |
| Sparkplug B Device | MQTT / Sparkplug B | `Motor/Speed` (a metric of this device) | |
| Sparkplug B Primary Host | MQTT / Sparkplug B | `Plant/Edge/Device:Motor/Speed`, `Plant/Edge:Motor/Speed` | |

The **Protocol** list in the driver dialog is the authority: it shows every protocol your installation provides.
The address syntax follows the PLC maker's own notation. Check your PLC's documentation for the memory areas and data
types it supports.

!!! tip
    For devices that can publish MQTT themselves, you may not need a driver at all. Turn on the project's
    [MQTT broker](mqtt.html) and point the devices at MachineView; then create **MQTT tags**.

## Adding a driver

1. Right-click **Drivers** → **Add New Driver...**, or open **Drivers** and select **Add Driver**.
2. Fill in the dialog:

    | Field | Description |
    |---|---|
    | **Name** | Unique in the project. Tags refer to the driver by this name in imports and exports. |
    | **Poll rate (ms)** | The fastest rate at which any tag of this driver is read (minimum 10 ms, default 1000). Tags may be read slower when nothing needs them faster. |
    | **Enabled** | A disabled driver is not connected; its tags have no values. |
    | **Description** | Free text |
    | **Protocol** | The protocol (see above) |
    | **Connection** | The protocol's connection fields: IP address or host, port, slot, station, rack, PLC model, broker settings and so on. Required fields are marked \*, and defaults are shown. |
    | **Advanced settings** | Optional protocol settings, such as timeouts and block-read gap limits. Leave a field blank to use the driver's default. |

3. Select **Test Connection**. MachineView connects (up to 10 seconds), disconnects and shows the result. This does not
   read any tags.
4. Select **Save**. The hub starts the driver within a moment.

The Drivers list shows each driver's name, protocol, connection, poll rate, enabled state and how many tags use it.
Use **Edit** (or double-click), **Duplicate** and **Delete**. A driver that tags use cannot be deleted. Move or delete
its tags first.

### Common connection fields

| Field | Typical use |
|---|---|
| IP address / host | The PLC's Ethernet address |
| Port | Leave the default unless the device uses another port (EtherNet/IP 44818, Modbus 502, S7 102, ADS 48898, FINS 9600, XGT 2004, OPC UA 4840, MQTT 1883) |
| Slot / path | Logix: the controller's slot in the chassis (often 0) |
| Rack / slot, PLC model | Siemens S7: rack and slot of the CPU, and the CPU family |
| Station / unit id | Modbus unit id; network and station numbers for Melsec, FINS and others |
| AMS Net Id | TwinCAT: the target's AMS Net Id (for example `5.12.34.56.1.1`) and port (851 for the first PLC runtime) |
| Endpoint, security | OPC UA: server address, endpoint path, security mode and policy, client certificate, server certificate check, user (anonymous, user name and password, or user certificate) - see below |
| Broker, client id, topics | MQTT and Sparkplug: the broker's address and credentials, TLS, client certificate, broker certificate check, group / node / device ids |

### Certificates and security (OPC UA and MQTT)

All of these are optional; the defaults keep a plain connection. Certificates come from
[Certificates](certificates.html) → Own; the certificate button beside each field opens the store.

| Field | Description |
|---|---|
| **Security Mode** (OPC UA) | *None*, *Sign* or *SignAndEncrypt*, as the server's endpoint offers |
| **Security Policy** (OPC UA) | *Basic256Sha256*, *Aes128_Sha256_RsaOaep*, *Aes256_Sha256_RsaPss* (or deprecated *Basic256*, *Basic128Rsa15*) |
| **Client Certificate** (OPC UA) | The application certificate. Blank = *MachineView OPC UA Client*, created automatically. The server must trust it. |
| **Server Certificate Check** (OPC UA) | *TrustOnFirstUse* (default), *TrustList*, *SystemOrTrustList* or *AcceptAny* |
| **User Identity** (OPC UA) | *Anonymous*, *UserName* (User Name, Password) or *Certificate* (User Certificate) |
| **Use SSL/TLS** (MQTT, Sparkplug B) | Connect over TLS (usually port 8883) |
| **Client Certificate** (MQTT, Sparkplug B) | Sent when the broker asks for one (mutual TLS). Blank = none. |
| **Broker Certificate Check** (MQTT, Sparkplug B) | *AcceptAny* (default, encrypts without checking - as before), *TrustOnFirstUse*, *TrustList* or *SystemOrTrustList* (public CAs too; the host name must match) |

**Test Connection** reports refused certificates in plain words. A server or broker certificate MachineView refused is
saved in Certificates → Rejected, where **Trust** accepts it.

## Browsing PLC tags

For **Allen-Bradley Logix (CIP)**, **Beckhoff TwinCAT ADS** and **Siemens S7 Plus** drivers, the tag dialog has a
**Browse** button next to **Address**. It connects to the controller and reads its tag tree:

- Select a single value and select **OK** (or double-click it). The address and data type are filled in, and the
  tag is named by its path (`Pump1.RunCommand` → `Pump1_RunCommand`; `Line.Motors[2].Speed` → `Line_Motors_2_Speed`).
- Select a **structure (UDT)** or an **array** and select **OK** to add all its members as tags. MachineView first
  shows how many tags and folders it will create and how many members it will skip. It then creates a tag folder named
  after the structure, a tag for every member and sub folders for nested structures. At most 5000 tags are added at a
  time.

See [Data tags](tags.html#browsing-and-structures).

## Siemens S7 Plus: symbolic addresses after program changes

S7-1200 and S7-1500 controllers address a variable by an internal *access path* (the block and member numbers, for
example `8A0E0005.A.3`), not by its name. When the PLC program changes and is downloaded - members inserted, deleted
or retyped in an **optimized data block**, a data block renumbered - an access path can point at another variable or
at nothing. So MachineView keeps the **symbol** in the tag address and checks it against the PLC program:

| Address | Meaning |
|---|---|
| `8A0E0005.A.3\|Tank_DB.Level` | Written by **Browse**: the access path and the symbol. The driver follows the symbol. |
| `"Tank_DB".Level`, `"Motor_On"` | Typed by hand, as in TIA Portal: the driver finds the access path. Write names in quotes when they could look like numbers (`"Feed"`). |
| `8A0E0005.A.3` | The access path only (tags made before this version): used as it is, not revalidated. Use **Update Tag Addresses** (below). |

The driver reads the PLC program's symbols (names, access paths, types) when it connects - a download in STOP drops
the connection - and checks them again:

- every **SymbolRevalidationSeconds** (advanced setting of the driver, default 300; 0 = only when connecting and when
  reads fail), for downloads in RUN;
- soon after reads start failing.

What happens after a program change:

- **A symbol moved** (new access path): the tag follows it at once and keeps reading the right variable.
- **A symbol is gone** (deleted or renamed): the tag gets bad quality - it is never read from whatever now has its old
  access path.
- **A symbol changed its kind of type** (for example Bool → Int, or a number → String): the tag gets bad quality
  until its data type is corrected.
- Each change is written once to the HubService log (**Diagnostics → Service Logs**), for example *symbol Tank_DB.Level
  moved in the PLC program (access path 8A0E0005.A.3 → 8A0E0005.C.3)*.

**Test Connection** shows how many symbols the PLC program has. In the driver's dialog, **Update Tag Addresses**
reads the PLC program and stores the results in the tags: it adds the symbol to access-path-only addresses (older
tags) and the current access path to symbols that moved. You are shown how many addresses change before anything is
saved.

!!! note
    Arrays are read as a whole value and are not revalidated element by element. Keep **optimized block access** on;
    absolute addresses (`DB1.DBW0`) belong to the classic Siemens S7 driver and are not protected by this.

## How tags are read

- The hub reads only the tags that something needs right now: open screens, alarms, logging, expressions, e-mail
  alerts, reports, OPC UA clients. A tag nobody needs is read for 10 seconds more and then dropped.
- Each tag is read at the fastest rate any user asked for, rounded down to a scan class (100, 250, 500, 1000, 2000,
  5000 ms ...), never faster than the driver's poll rate. Screens ask for 500 ms, alarms for 1000 ms, and logging for
  its interval.
- Tags are read in batches: many tags per request where the protocol allows, and neighbouring addresses as one block.
  One bad address fails only its own tag.
- A driver uses one connection per 1000 tags, plus one more when a connection cannot keep up, up to 2 connections per
  device. Many PLCs accept only a few connections, so keep these limits low (see
  [System architecture](architecture.html#settings-appsettingsjson)).
- When a connection is lost, its tags get bad quality, and the hub reconnects with a growing delay of 1 to 30 seconds.

## Writing

Writes come from screen controls, recipes, expressions and OPC UA clients. A write is queued on the connection that
reads the tag, done between reads, and read back at once. If no connection reads the tag, the driver is opened just
for the write. Scaled tags are converted back from engineering units to raw values before the write.

!!! warning
    Writes go straight to the PLC. Make sure the PLC program accepts and checks values written from the HMI, and
    protect important controls with [node security](security.html#control-security).

## Commissioning a driver

1. Start with a few read-only tags and a moderate poll rate (500–1000 ms).
2. Open a test screen with those tags, or check them in **Diagnostics → Runtime**.
3. Compare the values with the PLC programming software.
4. Check **Diagnostics → Runtime** for the driver: connections, tags, scan times, overruns, failures and the last
   error. Overruns mean the device cannot keep up with the requested rates: raise the poll rate, or reduce the number of
   fast tags.
5. Only then add write controls, and test each write with the process in a safe state.

## Troubleshooting

| Symptom | Check |
|---|---|
| Not sure where to start | Ask the **Diagnostic Assistant** *why is <driver> not connecting?* It checks the driver and tests its port from the server. |
| **Test Connection** fails | IP address, port, slot / rack, firewall, that the PLC allows the protocol (for example PUT/GET for S7, or the ADS route for TwinCAT) |
| Connects, but a tag has no value | The address syntax and the data type; the tag exists in the PLC; for S7, optimized block access is off for absolute addresses |
| Values freeze | **Diagnostics → Runtime**: connection errors, overruns. **Diagnostics → Service Logs** for the HubService. |
| Writes do nothing | The PLC overwrites the value every scan; the tag is read-only in the PLC; the operator lacks the access level |
| Many tags are slow | Fewer fast tags, a higher poll rate, addresses grouped close together |

See also [Troubleshooting](troubleshooting.html).
