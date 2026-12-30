# Certificates

MachineView uses X.509 certificates for TLS (MQTT over TLS) and for OPC UA security. Certificates are optional
everywhere: without them, drivers, the MQTT broker and the OPC UA server work as before (user name and password, or
no security).

All certificates are kept in one store, `C:\MachineView\Certificates`, shared by the designer, the hub service and
the drivers. Open it with **Tools → Certificates...**, or with the certificate button next to any certificate field.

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
