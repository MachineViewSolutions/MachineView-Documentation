# Redundancy

With redundancy, two MachineView servers run the same project: a **primary** and a **secondary**. Normally the
primary is *active*: it polls the PLCs, evaluates alarms, logs history and serves the operator screens. The
secondary is in *standby*: its copy of the project is kept up to date, and its drivers, alarms, historian, e-mail
alerts, report triggers, MQTT broker and OPC UA server are stopped. When the secondary stops hearing the primary, it
takes over. Operator screens move to the active server by themselves.

Redundancy is set per project, so one server can be primary for one project and secondary for another.

## Requirements

- Two computers, each with a full MachineView installation (all its programs).
- Each server can reach the other's HTTPS port.
- An administrator account (level 10) on each server. A secondary that is a new installation with no users needs no
  sign-in for the first pairing.

## Setting it up

On the **primary**, open the project page (or New Project) and go to **Redundancy**:

| Setting | Description |
|---|---|
| **Redundancy (a primary and a secondary server)** | Turns redundancy on for this project. A random key is created, which the two servers use to authenticate each other. |
| **Primary server** | IP address or computer name of the primary. Add `:port` when it does not use this server's HTTPS port. *this server* is shown next to the address of this computer. |
| **Secondary server** | IP address or computer name of the secondary, with `:port` if needed. |
| **Take over after** | Seconds without an answer from the primary before the secondary takes over. Default 5. |
| **Switch back to the primary automatically after** | Off (default): switching back to the primary is done by hand. On: the primary takes back over once the secondary has answered for this many seconds. |

Select **Save**, then **Replicate to Secondary**. The first time, the secondary is not paired yet. MachineView asks
for the user name and password of an administrator **on the secondary** to confirm the pairing. The secondary's HTTPS
certificate is remembered at pairing. Later, a certificate that Windows does not trust is accepted only if it is that
same certificate.

## Replicate to Secondary

**Replicate to Secondary** (on the primary, administrators only) copies the project's configuration to the secondary:

| Copied | Kept on the secondary (never overwritten) |
|---|---|
| Project.json, diagrams, reports, images, drivers, tags, alarm definitions and conditions, logged-tag settings, recipes, expressions, e-mail alerts, MQTT broker and OPC UA settings, **all users and access levels** | Logged values (`Historical\History_*.db`), alarm history (`AlarmHistory.db`), where each server stores them (`DataLocation.json`), generated report PDFs (`Reports\Output`) |

Changed files are replaced one by one, and database tables are replaced inside a transaction, so the secondary's
services keep running and just reload. Files deleted on the primary are deleted on the secondary.

The project page of both servers shows the **last replication**: when, who, OK or failed, and what changed. It is
also written to the event log.

!!! tip
    Make every configuration change on the **primary**, then replicate. The secondary's editors are read-only while
    it is secondary, and the next replication overwrites any change made there.

## Compare with Secondary

**Compare with Secondary** lists every file, every database table (compared row by row) and the users and access
levels, each as **Same**, **Different**, **Missing (only on this server)** or **Only on the secondary**. Use it before a
planned switch-over to make sure the secondary is current. **Replicate to Secondary** is available right in the
comparison.

## How failover works

The two servers exchange a heartbeat every second for each redundant project.

| Situation | What happens |
|---|---|
| Both servers running | The primary is active and the secondary is in standby. |
| The primary stops answering | After **Take over after** seconds, the secondary becomes active. |
| The secondary stops answering | The primary stays (or becomes) active. |
| The primary comes back while the secondary is active | The primary stays in standby until it is switched back: by hand with **Make Primary Active** on the primary's project page, or automatically after **Switch back ... after** seconds. The secondary is asked to step down first. |
| Both became active (the link between them was down) | With automatic switch-back, the secondary steps down. Otherwise the server that became active last steps down. A warning is written to the event log. |
| A web server restarts | It gives way to a partner that is already active. It keeps its previous state until it hears the partner or the takeover time passes, so a restart does not stop and start the drivers. |

Every change of state is written to the log and the event log (category *System*) with its reason.

### State on the project page

- **This server**: Primary or Secondary, Active or Standby, since when, and why.
- **The partner**: reachable or not; if reachable, active or standby; if not, why and when it last answered.

The status bar shows the startup project's state, for example **Primary · Active** or **Secondary · Standby**.

## Operator screens during a failover

- **Browser runtime** (`/run/...`): every 3 seconds, and as soon as the connection drops, the screen asks both
  servers which one is active. If the other server is active, a *Switching to the active server* notice appears, and
  the same diagram opens from that server. If neither server answers, the notice says *Connection to the server
  lost* (or *This server is in standby*) and the screen keeps trying.
- **Server runtime** (`/run-server/...`): when the project goes to standby on that server, the page moves to the other
  server. If the server it runs on stops completely, the page cannot move. Use the browser runtime for operator
  stations.
- A signed-in operator signs in again on the other server, because sign-ins belong to one server address. Screens
  viewed without a sign-in carry on without one.

## Limits

- The heartbeat is answered by the web server (MachineView.Server). If only the web server stops on the primary while
  its hub keeps running, the secondary takes over and both computers poll the PLCs until the primary's web server is
  back. A whole-computer or network failure behaves correctly.
- Logged history and alarm history are not copied, so each server has the history of the time it was active.
- Rename, delete and add in the Solution Explorer are not locked on the secondary yet. Make those changes on the
  primary.
