# Users and security

MachineView controls who may change the project and who may operate the process. It uses **access levels**:
every user has exactly one level from 0 to 10.

## Access levels

| Level | Meaning |
|---|---|
| **10** | **Administrator**: full access to the designer, users, projects and every runtime function |
| **1–9** | Operator levels. You give each level a name, for example 3 = *Operator*, 5 = *Shift lead*, 8 = *Maintenance*. |
| **0** | Viewer. Everyone counts as level 0, signed in or not. |

Higher levels include everything lower levels may do. Name the levels on the Users page under **Access levels**.
The names appear wherever a level is chosen (diagram and control security).

## Managing users

Administrators open **File → Users** (or **System → Users** in the Solution Explorer).

- **Add User**: **Username**, **Access level**, **Password** and **Confirm password**, and a 6-digit **Recovery PIN**.
- **Edit**: change the level, or set a **New password** / **New recovery PIN** (leave them blank to keep the current
  ones). **Unlock this account** clears a lockout.
- **Remove**: deletes the user.

The list shows each user's name, level and status (*Locked*, *You*).

### Rules

- Passwords: at least 8 characters, with an upper-case letter, a lower-case letter and a digit.
- **5 wrong passwords** lock the account for 15 minutes.
- Passwords and PINs are stored as hashes only; nobody can read them back.
- The last administrator cannot be removed or demoted, and you cannot remove yourself.
- Changing a user's name, level or password signs their other sessions out within about a minute.

### Forgotten password

Select **Forgot password?** on the sign-in page (or go to `/reset`). Enter the username and the recovery PIN, then a new
password. **5 wrong PINs** lock recovery for 30 minutes. An administrator can also set a new password with **Edit**.

## What each level may do

| Action | Needs |
|---|---|
| Open the designer | Any signed-in user (read-only below level 10) |
| Change anything in the designer, users, projects, backups, imports | Level 10 |
| Add Changelog entries | Any signed-in user (edit or delete your own entries; administrators any entry) |
| View runtime screens | Everyone, while view-only access is on; otherwise a signed-in user |
| Open a screen | The diagram's **Security** level |
| Write with a control | Signed in, and the control's **Security** level |
| Acknowledge alarms, save and download recipes, open reports | A signed-in user |

## Screen security

Each diagram has a **Security** level in its properties (default Level 0 = everyone). In Run mode, a diagram opens
only for users whose level is at least that level:

- Navigation buttons, touch navigation and popups refuse it with *Access denied - needs access level N*.
- The Navigation menu greys it out with a lock.
- Opening its address directly shows a lock with **Login**.
- The server refuses to send the diagram to the browser.

Use screen security for engineering screens, maintenance screens and settings popups.

## Control security

Every object that changes values has a **Security** setting at the bottom of its **Tags** section: buttons,
pushbuttons, switches, selector switches, sliders, numeric and text inputs, the recipe Download button, and objects
with a Toggle or Set touch action.

- `* - No security (everyone)` (default): any signed-in user may operate it.
- **Level 1–10**: only users at that level or higher. Others get *Access denied - Changing this needs access level N
  or higher*.

The server checks writes too. A tag can be written only with the lowest Security of the controls that write it. If a
tag is also written by a control without security, that tag stays open to every signed-in user. Give every control
that writes an important tag the same Security level.

## View without sign-in

The setting `MachineView:RunViewWithoutSignIn` (on by default, in the Server's `appsettings.json`) lets anyone open
the runtime and **view** screens without signing in. Writes, acknowledgements, recipe changes and reports still need
a sign-in. Set it to `false` to require a sign-in for the runtime as well. See
[System architecture](architecture.html#settings-appsettingsjson).

## The event log

Everything that matters is recorded in the event log, with the user's name: sign-ins and failed sign-ins, user
changes, project and configuration changes, tag writes, alarm acknowledgements, recipe downloads, imports, backups,
replications and redundancy changes. View it in **Diagnostics → Event Log**. See
[Diagnostics and maintenance](maintenance.html).

## Network security

- Serve MachineView over **HTTPS** with a certificate your browsers trust: from IT, Let's Encrypt, or the MachineView
  certificate authority (see [Certificates](certificates.html#https-server-certificate)).
- Keep the server on the control network, and allow access from other networks only through your firewall.
- Protect the **MQTT broker** and **OPC UA server** with users, and allow network access only where needed.
- Keep `C:\MachineView` readable only by administrators and the account the services run under. It holds the user
  database, keys and project data.
- Back up regularly, and keep backups off the server too.

!!! warning
    HMI security does not replace safety. Never rely on an access level as the only protection for a dangerous
    action. Use PLC interlocks and hard-wired safety functions.
