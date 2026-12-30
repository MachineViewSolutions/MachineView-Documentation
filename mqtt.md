# MQTT broker

Each project can run its own **MQTT broker** inside the hub. Smart sensors, IoT gateways, edge devices and other
software then publish straight to MachineView, with no separate broker and no MQTT client driver. The broker supports
MQTT 3.1.1 and 5.0, retained messages and wildcard subscriptions. It also forwards messages between clients like any
other broker.

!!! note
    This topic is about MachineView's **own broker**. To read from an **external** broker (for example Mosquitto,
    HiveMQ or AWS IoT), create a driver with the **MQTT Client** or **Sparkplug B** protocol instead. See
    [Communication drivers](drivers.html).

## Turning the broker on

Open **MQTT Broker** in the Solution Explorer and go to **Settings**:

| Setting | Description |
|---|---|
| **Run the MQTT broker (in the hub service)** | Starts the broker |
| **Port** | Default 1883. Each project's broker needs its own port. |
| **Accept devices from the network (off = this PC only)** | Off: only programs on the MachineView server can connect |
| **Allow clients without a user name** | Anonymous access |
| **Users** | **Add User**: user names and passwords for clients. Only a salted hash of each password is stored. |

Select **Save**. The broker starts or restarts within a moment. User changes apply to the next connection.

## TLS and client certificates

Under **TLS (encryption and certificates)** (all optional):

| Setting | Description |
|---|---|
| **Accept MQTT over TLS (MQTTS)** | Adds an encrypted listener (TLS 1.2 / 1.3) |
| **TLS Port** | Default 8883 |
| **Broker Certificate** | One of the certificates in [Certificates](certificates.html) → Own. Blank = *MachineView MQTT Broker*, created automatically (self-signed, for this PC's names and addresses). |
| **Client Certificates** | *None*: not asked for. *Optional*: a certificate a client sends must be trusted. *Required*: only clients with a trusted certificate connect (mutual TLS). |
| **Also accept unencrypted clients on the port above** | Off = TLS only |

Client certificates are checked against Certificates → Trusted (the certificate itself, or the CA that issued it).
Refused certificates are saved in Certificates → Rejected and logged. User names and passwords are still checked,
so a client may need both. Client certificates are not mapped to users.

Devices that check the broker need its certificate, or the CA that issued it, in their trust list: export it from
Certificates (**PEM** gives a `.crt` most devices accept). MQTT 3.1.1, 5.0 and Sparkplug B clients all work over TLS.

!!! warning
    On a production network, turn **Allow clients without a user name** off, and give each device its own user.
    Allow network access only where it is needed, and open the port only in the firewall of the networks that need it.

## The MQTT Broker panel

| Tab | Contents |
|---|---|
| Status | Running or not, the port, and the number of clients, topics, messages and MQTT tags |
| **Topics** | Every topic with its last payload, the time it was updated, the message count and whether it is retained. A JSON payload shows its fields, each with **Create Tag**. Filter the grid to find topics. |
| **Clients** | Connected clients: client id, address, protocol version and user |
| **Settings** | See above |

**Clear Topics** forgets every topic and every retained message of this broker. Devices that publish again will
re-create their topics.

In the Solution Explorer, **MQTT Broker** shows the topic count (or *off*). Expand it for the live topic tree, split
at `/`, refreshed every few seconds. Click a topic to open it in the panel, or right-click it → **Create Tag...**.

## MQTT tags

To use a topic's value on screens, alarms and logging, create an **MQTT tag**:

1. Right-click the topic → **Create Tag...**, select **Create Tag** in the Topics tab, or create a tag with **Tag
   type** *MQTT* and select **Browse**.
2. The address is the topic, or `topic#field` for a field of a JSON payload:

    | Payload on `plant/line1/motor` | Address | Value |
    |---|---|---|
    | `42.5` | `plant/line1/motor` | 42.5 |
    | `{"value": 42.5}` | `plant/line1/motor` | 42.5 |
    | `{"speed": 1450, "status": {"code": 3}}` | `plant/line1/motor#status.code` | 3 |
    | `{"temps": [20.1, 21.4]}` | `plant/line1/motor#temps[1]` | 21.4 |
    | `true` / `on` | `plant/line1/motor` | 1 |

3. Numbers, `true` / `false` / `on` / `off`, numbers in quotes, and text are understood. Scaling works as for device
   tags.

Writing an MQTT tag (from a screen, a recipe or an expression) publishes the value to its topic, not retained: the
plain value, or `{"field": value}` for a field address.

## Persistence

The broker remembers every topic with its last payload, time, retained flag, client and count. This survives
restarts: it is saved every 10 seconds when something changed, and when the hub stops. After a restart, retained
messages are served to new subscribers again, and MQTT tags get their last values at once. The broker also remembers
the MQTT 5 topic aliases each client used, so clients that reuse aliases after reconnecting keep working.

## Connecting a device

Configure the device's MQTT client with:

| Device setting | Value |
|---|---|
| Broker / host | The MachineView server's name or IP address |
| Port | The broker's port (default 1883), or the TLS port (default 8883) with TLS on |
| CA / server certificate | With TLS: the broker's certificate exported from Certificates (or its CA) |
| Client certificate and key | With **Client Certificates** Optional or Required: a certificate trusted in Certificates |
| User name / password | A user from the broker's **Users** list |
| Client id | Unique per device |
| Topic | Your choice, for example `plant/line1/tank1/level`. Use a clear hierarchy. |

Then watch the **Topics** tab: the device's topics appear as soon as it publishes.

## Diagnostics

On the server computer, `http://localhost:5100/mqtt/{project}` shows the broker's status. Problems are logged in the
HubService log (**Diagnostics → Service Logs**).
