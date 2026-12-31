# Certificates

MachineView uses X.509 certificates for its web server (HTTPS), for TLS (MQTT over TLS) and for OPC UA security. Certificates are optional
everywhere: without them, drivers, the MQTT broker and the OPC UA server work as before (user name and password, or
no security).

All certificates are kept in one store, `C:\MachineView\Certificates`, shared by the designer, the hub service and
the drivers. Open it with **Tools → Certificates...**, or with the certificate button next to any certificate field.

## HTTPS server certificate

Browsers trust MachineView - no certificate warning, and the runtime can be
[installed as an app](pwa.html) - when the web server's certificate comes from a
certificate authority the device trusts. Choose where it comes from in **Tools → Certificates → HTTPS Server**
(administrators). The change applies to new connections at once; no restart.

| Source | Use it when | Devices |
|---|---|---|
| **The installer's certificate** (default) | Self-signed, or the .pfx chosen at installation | Browsers warn until the device trusts it (see [/trust](#trusting-the-server-on-a-device)) |
| **A certificate from IT or a public certificate authority** | You have a .pfx (or PEM certificate and key) for the server: import it in **Own**, then choose it | Trust it where its authority is trusted: every device for a public one; domain PCs for a company authority |
| **A certificate file renewed automatically (Let's Encrypt)** | The server has a domain name (for example `mv.plant.example.com`) and an ACME client renews a Let's Encrypt certificate into a file | Trusted everywhere, nothing to install |
| **MachineView certificate authority** | No domain name, no company authority, IP addresses, no internet | Each device trusts MachineView's root once |

### A public certificate from Let's Encrypt

1. Give the server a name in DNS, for example `mv.plant.example.com` pointing to its IP address. The name can point to
   a private address; the server needs no access from the internet.
2. Install an ACME client that uses the **DNS challenge** - for example **win-acme** on Windows or **certbot** on
   Linux, with your DNS provider's plug-in - and let it renew the certificate into a file: a `.pfx`, or `fullchain.pem`
   and `privkey.pem`.
3. In **HTTPS Server**, choose **A certificate file renewed automatically**, enter the file (and the PFX password, or the
   key file if it is not `privkey.pem` next to it), **Save**.

MachineView checks the file every 5 minutes and serves a renewed certificate at once. Public certificates last at most
200 days now and get shorter (100 days from March 2027, 47 days from March 2029), so the renewal must be automatic.
Users open the server by its name (`https://mv.plant.example.com`), not by IP address. MachineView does not run the
ACME client itself.

### The MachineView certificate authority

MachineView creates a root certificate once (valid 20 years, kept in `Certificates\authority`) and issues the server a
certificate for every name and IPv4 address of the PC, plus **More names / IPs**. The server certificate is valid one
year (Apple devices refuse longer ones) and is issued again by itself 30 days before it ends, or when the PC's names or
addresses change; **Issue Again** does it now. Devices that trust the root keep trusting every renewed certificate.

!!! warning
    `Certificates\authority\root.pfx` holds the root's private key: whoever has it can make certificates every device
    that trusts the root accepts. Keep the folder readable only by administrators and the MachineView services, and
    keep it in your backups (a new root means every device must trust it again).

### Trusting the server on a device

Open `https://<server>/trust` on the device (the runtime's **Trust this server** button opens it). The page shows the
certificate in use and, when the device needs one, the certificate to trust - the MachineView root, or the
self-signed installer certificate - with its **SHA-256 fingerprint** and the steps for Windows, macOS, iPhone and iPad,
Android, Linux / ChromeOS and Firefox. Compare the fingerprint with the one in **HTTPS Server** before trusting it.
Before the device trusts the server, the browser shows a certificate warning once on the way to this page.

For many Windows PCs, push the root certificate with Group Policy (Trusted Root Certification Authorities) instead.

## The four folders

| Folder | Holds | Used for |
|---|---|---|
| **Own** (`own\*.pfx`) | MachineView's certificates, with their private keys | The MQTT client certificate of a driver, the broker's TLS certificate, the OPC UA client and server application certificates, OPC UA user certificates |
| **Trusted** (`trusted\*.der`) | Other devices' certificates, or the CAs that issued them | Brokers, servers, clients and users that are accepted |
| **Issuers** (`issuers\*.der`) | Intermediate and CA certificates | Completing chains; they are not trusted on their own |
| **Rejected** (`rejected\*.der`) | Certificates that were presented and refused | Select **Trust** to accept that device from now on |

A certificate is accepted when it is in **Trusted** itself, or when it was issued (directly or through **Issuers**) by
a CA in **Trusted**. Revocation lists are not checked.

!!! note
    The private keys in **Own** are stored without a password. Protect the `Certificates` folder: on Linux the key
    files are readable by MachineView's account only; on Windows they inherit the folder's permissions.

## Creating a self-signed certificate

In **Own**, select **Create Self-Signed...** and choose the purpose:

| Purpose | Use it for |
|---|---|
| **TlsClient** | An MQTT driver's client certificate (mutual TLS) |
| **TlsServer** | The MQTT broker's certificate. Enter the host names and IP addresses clients connect to. |
| **OpcUaApplication** | An OPC UA client or server application certificate. The **Application URI** is written into the certificate (blank = `urn:<host>:MachineView:<name>`). |
| **OpcUaUser** | An OPC UA user certificate (X.509 user token) |

Key sizes 2048, 3072 and 4096 bits (RSA, SHA-256) are offered, valid 1 to 30 years.

MachineView also creates two certificates by itself, the first time they are needed:
**MachineView OPC UA Client** (OPC UA client drivers on secured endpoints) and **MachineView MQTT Broker** (the broker's
TLS listener). Each OPC UA server project keeps its own certificate in `OpcUaServer\Certificate.pfx` unless another
one is chosen.

## Importing

Select **Import...** in a folder and choose the files:

- **Own**: a `.pfx` / `.p12` (type its password in the box first), or a PEM certificate (`.crt` / `.pem`) together
  with its `.key` file (choose both), or one PEM file with both. Only RSA keys are supported.
- **Trusted / Issuers / Rejected**: `.der`, `.cer`, `.crt` or `.pem`. A bundle with several certificates adds each.

## Giving MachineView's certificate to the other side

Select the download button (`.der`) or **PEM** (`.crt`) next to a certificate. Only the public certificate is
exported, never the private key. Add it to the trust list of the broker, server or client that must accept
MachineView.

In **Own**, the shield button also copies a certificate to **Trusted**, for example so that this MachineView's OPC UA
server accepts its own OPC UA client.

## When a connection is refused

- **Refused by MachineView**: the other side's certificate is saved in **Rejected** and the reason is logged (Output
  window, hub log). Check the certificate details, then select **Trust**.
- **Refused by the other side**: the driver's error says so (for example *BadCertificateUntrusted*, or *the broker may
  require a client certificate*). Export MachineView's certificate and trust it on that broker or server; many OPC UA
  servers list it under their own rejected certificates, ready to be trusted.

## Trust on first use

OPC UA and MQTT client drivers can check the server's certificate with **TrustOnFirstUse**: the first certificate a
server presents is saved in **Trusted**; a different certificate with the same subject later is refused (and saved in
**Rejected**) until you trust it. This is convenient for self-signed servers, but confirm the first connection is made
on a trusted network. **TrustList** is stricter: the certificate must already be trusted.

Because the store is shared, a certificate in **Trusted** is accepted by every MachineView component that checks
against the trust list.
