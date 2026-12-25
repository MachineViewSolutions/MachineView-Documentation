# Email alerts

Email alerts send e-mail messages when something happens: a tag condition, an alarm, a date, or a time of day. They
are sent through your own mail server (SMTP). The hub checks them, so they work without any screen being open.

## SMTP settings

Set up the mail server once per project: **Email Alerts → SMTP Settings**.

| Setting | Description |
|---|---|
| **SMTP server** | Your mail server, for example `smtp.office365.com` or `mail.plant.local` |
| **Port** | Usually 587 (STARTTLS), 465 (SSL/TLS) or 25 (none) |
| **Security** | **STARTTLS**, **SSL/TLS**, **None** or **Automatic** |
| **Sign in**, **User name**, **Password** | The mail account, if the server requires a sign-in. The password is stored encrypted. |
| **From address**, **From name** | The sender. The name defaults to *MachineView Automated Alerts*. |
| **Reply-To** | Optional reply address |
| **Timeout** | How long to wait for the server |
| **HTML body** | Send bodies as HTML instead of plain text |
| **Accept any certificate** | For internal servers with self-signed certificates only |

Select **Save**, then **Test...**: enter an address, and MachineView sends the test message *SMTP Test Message* with
the settings on screen, saved or not.

!!! note
    The SMTP password is encrypted with keys that belong to this computer (`C:\MachineView\Keys`). After you restore
    or copy the project to another computer, enter the password again.

Many mail services need an app password or a connector for devices that send mail. Ask your IT department for an SMTP
relay that accepts mail from the MachineView server.

## Creating an alert

1. Right-click **Email Alerts** → **Add New Email Alert...**, or select **Add Email Alert** in the panel.
2. Fill in:

    | Field | Description |
    |---|---|
    | **Name**, **Description** | |
    | **Enabled** | Disabled alerts are never sent (they carry a badge in the Solution Explorer) |
    | **When** | The trigger (see below) |
    | **Time limit** | Minutes before the alert may be sent again; 0 = no limit |
    | **To**, **CC**, **BCC** | Addresses, separated by commas |
    | **Subject**, **Body** | The message; both can use [placeholders](#placeholders) |

3. Select **Save**. Use **Send Test** to send the message now with sample values.

The list shows when each alert was **last sent**.

## Triggers

| Trigger | Sent when |
|---|---|
| **Tag / condition** | The tag's condition (`>` `>=` `<` `<=` `=` `<>` a setpoint) **becomes** true. It is not sent again within the time limit. |
| **Date** | At a date and time: **once**, **monthly** on that day (the last day in shorter months), **yearly**, or at the start / end of every day, week, month or year |
| **Time of day** | At HH:mm on the ticked days of the week (none ticked = every day) |
| **Alarm** | An alarm event: one alarm or any alarm, with optional **class** / **group** filters (comma lists), a **minimum priority**, and the **alarm states** that send it (default: *Active and Unacknowledged*). The time limit applies per alarm. |

Date and time-of-day alerts use the server's clock. They are checked every 15 seconds. A time that passes while the
hub is stopped is not sent later.

## Placeholders

Subject and body can contain:

| Placeholder | Replaced with |
|---|---|
| `{Alert}` | The alert's name |
| `{Description}` | The alert's description |
| `{Trigger}` | What triggered it |
| `{Tag}`, `{Value}`, `{Condition}` | The tag, its value and the condition (tag alerts) |
| `{Alarm}`, `{State}`, `{Message}`, `{Class}`, `{Group}` | The alarm and its event (alarm alerts) |
| `{Time}` | The time of the event |
| `{Project}` | The project |

Example subject: `{Project}: {Alarm} {State}`. Example body:

```
{Time}
Alarm: {Alarm} ({Class} / {Group})
{Message}
Value: {Value}
```

## Delivery and logging

Every send and every failure is written to the event log (**Diagnostics → Event Log**). When delivery fails, check
the SMTP settings with **Test...**, the account and password, whether the server allows relaying from the MachineView
server, firewalls, and the recipients' junk folders.

!!! warning
    E-mail can be delayed or lost. Do not use e-mail as the only way to alert people to a safety-critical event.
