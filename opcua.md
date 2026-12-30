# OPC UA server

Each project can run an **OPC UA server** inside the hub. It makes the project's tags available to other systems:
MES, ERP connectors, historians, analytics tools, another SCADA. Like the MQTT broker, it runs per project. Clients
read and subscribe to tags, and can write tags if you allow it.

!!! note
    This topic is about MachineView **serving** data over OPC UA. To read data **from** an OPC UA server, create a
    driver with the **OPC UA Client** protocol. See [Communication drivers](drivers.html).

## Turning the server on

Open **OPC UA Server** in the Solution Explorer and go to **Settings**:

| Setting | Description |
|---|---|
| **Run the OPC UA server (in the hub service)** | Starts the server |
| **Port** | Default 4840. Each project's server needs its own port. |
| **Accept clients from the network (off = this PC only)** | Off: only programs on the MachineView server can connect |
| **Allow anonymous clients** | Clients may connect without a user name |
| **Allow clients to write tags (numeric and Boolean tags; writes go to the devices)** | Off by default |
| **Sample rate (ms)** | How often the tags are read while a client is connected |
| **Users** | **Add User**: user names and passwords for clients (salted hashes are stored) |

Select **Save**. The status at the top of the panel shows the **endpoint URL**, for example
`opc.tcp://mv-server:4840`, with a copy button.

## Security

Under **Security** in the server's settings:

| Setting | Description |
|---|---|
| **Endpoints** | *None*, *Basic256Sha256*, *Aes128_Sha256_RsaOaep*, *Aes256_Sha256_RsaPss* (each with *Sign* and *Sign & Encrypt*), and optionally the deprecated *Basic256* and *Basic128Rsa15* for older clients. Default: all but the deprecated ones. Prefer Sign & Encrypt. |
| **Client Application Certificates** | *AcceptAny* (default): any client certificate opens a secured channel. *TrustList*: only clients whose certificate is in [Certificates](certificates.html) → Trusted (or issued by a CA there); refused clients get *BadCertificateUntrusted* and their certificate is saved in Certificates → Rejected, ready to be trusted. |
| **Allow users to log in with a user certificate** | Adds the X.509 user token: the client proves it holds the user certificate's key, and the certificate must be trusted. Not mapped to a user. |
| **Server Application Certificate** | Blank = the project's own self-signed certificate, made on first start (`OpcUaServer\Certificate.pfx`). Or choose an OPC UA application certificate from Certificates → Own; its application URI becomes the server's. |

- User name passwords are encrypted with the server's certificate, as the endpoint's policy requires.
- **Users**: turn **Allow anonymous clients** off and give each client system its own user (or user certificate).
- Clients that check the server need its certificate in their trust list.

!!! warning
    **Allow clients to write tags** lets any connected client write numeric and Boolean tags, and the writes go to the
    PLCs. Leave it off unless a client must write. If you turn it on, make sure that only trusted clients can connect,
    and that the PLC checks the values it receives.

## Address space

The address space is built from the project's tags:

```
Objects
└─ {Project}
   └─ the Tags folders of the Solution Explorer
      └─ one variable per tag
```

- Node ids are `ns=2;s={Project}.{Folder}.{Tag}`, for example `ns=2;s=Line1.Pumps.Pump1_Speed`. The namespace is
  `urn:MachineView:Tags`.
- OPC UA data types follow the tags' data types. Descriptions come from the tag descriptions.
- The address space is rebuilt by itself when tags or folders change.

The **Address Space** tab lists every variable with its browse path, node id, data type, live value and access.
**Sessions** lists the connected clients with their address, user and connection time. In the Solution Explorer,
**OPC UA Server** shows the tag count (or *off*). Expand it to browse the address space. Right-click for **Copy Node
Id**, or **Copy Endpoint URL** on the server.

## Services

| Service | Supported |
|---|---|
| Browse | Yes |
| Read | Yes |
| Subscribe | Yes: the current value at once, then changes |
| Write | Numeric and Boolean tags, when allowed |

While a client is connected, every tag is kept up to date at the **Sample rate**. Choose a rate that your PLCs can
handle together with the screens and the rest of the system.

## Connecting a client

1. Copy the endpoint URL from the panel.
2. In the client (for example UaExpert), add the server with that URL.
3. Choose the security mode, and accept MachineView's certificate in the client.
4. Sign in with a user from the **Users** list (or anonymously, if allowed).
5. Browse to **Objects → {Project}** and subscribe to the tags you need.

The hub also has a status page on the server computer: `http://localhost:5100/opcua/{project}`.
