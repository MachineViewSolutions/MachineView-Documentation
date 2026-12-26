# Diagnostic Assistant

The **Diagnostic Assistant** answers questions about MachineView, your project and its current state, at once. It checks the
project live (drivers, tags, alarms, logging, services), compares what it finds with a knowledge base of MachineView's
errors, and points you to the help. By default it answers from this **knowledge base**, at once. Optionally an
**offline AI model** can write the answer in plain words (see [AI answers](#ai-answers-optional)). Either way nothing is
sent to the internet, so it also works on isolated control networks.

It only **reads**: it never changes the project, writes tags or acknowledges alarms. It tells you how to do those
things yourself.

## Opening the assistant

- Select **Diagnostic Assistant** in the menu bar (left of Design / Run), or
- choose **Help → Diagnostic Assistant**, or
- select **System → Diagnostic Assistant** in the Solution Explorer.

The assistant opens as a panel on the right. Like every panel, you can dock it, make it a tab or float it (see
[Designer workspace](workspace.html#docking-panels)). It is available to every signed-in user of the designer.

## Asking questions

1. Pick the **project** the questions are about (the selected or startup project is preselected).
2. Type a question and press <kbd>Enter</kbd>, or click one of the suggestions.
3. The answer appears within a second. The clear button starts a new conversation.

Help links in an answer open the help in a new browser tab. Under the chat, **sources** list what the last answer was
based on: the knowledge base, driver status, the service logs, the help sections.

Examples:

| Question | What the assistant does |
|---|---|
| *Why is my driver not connecting?* | Checks every driver that is in trouble: configuration, connection state, last error, and a network test of its port; then lists the likely reasons |
| *Why is PLC1 not connecting?* | The same, for that driver only |
| *Level_Tank1 shows ---* | The tag's type, driver, address and value, and its driver's state |
| *Why does alarm HighLevel not trigger?* | The alarm's enabled state, its tag's value, and which conditions are met right now |
| *Is Flow1 logged? The trend is empty.* | The tag's logging settings, its value and its driver |
| *Any problems with the services?* | Which MachineView programs are connected to the hub, and recent hub outages |
| *Test PLC1* | A network test and the driver's own **Test Connection** from the server |
| *Read Level_Tank1* | Reads the tag's address once from the server (its own short connection) and shows the device's value |
| *When did PLC1 drop out today?* | A timeline: each outage with start, end and length, reconnects, and the driver's state now |
| *What happened yesterday?* | Driver outages, program starts and errors, alarm activations and event log entries of that day |
| *Push fails with HTTP 403* | Git account and remote of the project, and the meaning of the error |
| *I get TARGET PORT NOT FOUND from my Beckhoff* | Recognises the ADS error and checks the project's Beckhoff drivers |
| *UaExpert cannot connect to the OPC UA server* | The OPC UA server's state, port and clients, and what to check on the network and security side |
| *E-mail alerts are not sent* | The SMTP settings (complete or not), the alerts, failed sends in the event log |
| *How do I add a deadband to an alarm?* | Quotes the best help section and links the related ones |

!!! tip
    Name things exactly as they are called in the project (drivers, tags, alarms). Paste an error message as it
    appears - the assistant recognises MachineView's error messages and explains them.

## How it answers

**Problems** (questions with words like *why*, *not*, *error*, *fails*, *missing*, *slow*):

1. **What I found** - the live state of what the question is about. For a driver that is not connected the assistant
   also opens a test connection to the device's IP address and port from the server (2 seconds). The result tells the
   causes apart:

    | Network test | Means |
    |---|---|
    | *accepts connections* | Network and address are fine: the problem is in the protocol (slot / rack, PLC model, protocol enabled, free connections) |
    | *refused* | The address answers, but nothing accepts that port (wrong port, protocol switched off in the device) |
    | *no answer* | Wrong address, device off, or a firewall drops the traffic |
    | *no route* | This server has no network path to that address |

2. **Most likely reasons** - entries of the knowledge base that match what was found, the warnings and errors of the
   last 24 hours, and any error message in the question. Each has its meaning, possible causes and what to do.
3. **Help** - links to the help sections.

**How-to questions** are answered from the help: the best matching section, quoted, and links to related sections.

The **knowledge base** was written from MachineView's code: for each error and log message, why the code raises it
and what fixes it. It covers the drivers (network, Allen-Bradley CIP and PCCC, Siemens S7, Modbus, Omron FINS,
Mitsubishi MC, Beckhoff ADS, OPC UA client, MQTT client, Sparkplug B), tags, alarms, logging, the services and the hub,
databases, disk, files and ports, certificates, redundancy, backups, Git, e-mail, MQTT broker, OPC UA server,
expressions, recipes, reports, sign-in and the runtime. It is built into MachineView and updated with each version.

What the assistant reads:

| Source | What |
|---|---|
| **Device tests** | A TCP test of the device's port, the driver's Test Connection, and a one-time read of a tag (see below) |
| **Live status** | The hub connection and the connected programs; each driver's connections, scan times, overruns and last error; tag values; current alarms; the OPC UA server and MQTT broker (running, port, clients, errors); the redundancy state; Git account, remote and changes; free disk space |
| **The project** | The drivers, tags, alarms and logged tags the question names (or the drivers of a make, or all drivers for a general driver question); SMTP settings and e-mail alerts; expressions (checked for errors); several drivers connected to the same device |
| **Logs** | Warnings and errors of the service logs and the event log of the last 24 hours (the same message counted once). Device problems count only from the HubService log, and only for drivers that exist and since their last change. |
| **Help documentation** | The help sections in `C:\MachineView\Documentation` |

Passwords, tokens and other secrets are never shown. Each question is noted in the Server log (question, time to
answer and the reasons found), so you can see which questions the assistant could not answer well.

## Testing the device

For a driver the question names (or *test PLC1*), the assistant also runs the driver's own **Test Connection** from
the server - with the protocol's handshake - when the network test does not already explain the problem. For a tag
that has no good value (or *read Level_1*), it **reads the tag's address once** with a short connection of its own and
shows the device's raw value (before scaling). Both are reads only and do not disturb the hub's connections.

The two results tell the causes apart:

| Result | Means |
|---|---|
| Test Connection works, the hub is not connected | The device is reachable; the hub's connection was refused or dropped (connection limit of the device), or it waits to reconnect |
| The read works, the hub has no good value | Address and data type are right; nothing needs the tag, or other tags of the driver make its block fail |
| The read fails | The address or data type is wrong, or the device refuses access to it |

## Timelines

Questions with *when*, *how often*, *what happened*, *timeline* or *outage* get a timeline instead of a diagnosis:

- **Drivers**: each outage (from the HubService log: the hub logs when a connection goes down and when it comes back,
  with the length of the outage), drops that reconnect within seconds counted together, the total and longest outage,
  and the state now.
- **MachineView programs**: starts, stops, connects to the hub and errors.
- **Alarms**: activations per alarm; every state change for an alarm the question names.
- **Event log**: warnings and errors (everything for *what happened*).

The period is **today** unless the question says *yesterday*, *last night*, *this morning*, *this week*, *last 24
hours* or *last 3 hours* (any number of minutes, hours or days).

## AI answers (optional)

Administrators choose how the assistant answers with the **settings** button (gear) at the top of the panel:

- **Knowledge base** (default): the answer comes at once from the live checks, the knowledge base and the help.
- **AI model (offline)**: the same checks run first; their findings and your question go to a small language model,
  which writes a short answer. The knowledge base's checks and help links follow it (**Show the knowledge base's
  checks...**). When the model is not available, the knowledge base answers and says why.

The model runs in **MachineView.AIService** on the server (it must be running for AI answers). It loads a `.gguf`
model file from `C:\MachineView\AI\Models`. Download one on a computer with internet access and copy it there:

| Model | Size | Notes |
|---|---|---|
| [Llama 3.2 1B Instruct, Q4_K_M](https://huggingface.co/bartowski/Llama-3.2-1B-Instruct-GGUF/resolve/main/Llama-3.2-1B-Instruct-Q4_K_M.gguf) | about 0.8 GB | Fastest; recommended |
| [Qwen2.5 1.5B Instruct, Q4_K_M](https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct-GGUF/resolve/main/qwen2.5-1.5b-instruct-q4_k_m.gguf) | about 1.1 GB | A little better wording, a little slower |

Use Q4_K_M files: IQ-type files (IQ4_XS ...) are smaller but noticeably slower on a CPU.

| Setting | Default | Meaning |
|---|---|---|
| **Model file** | the first `.gguf` file | The model in the Models folder |
| **Context window** | 1,024 | Tokens the model sees at once (instructions, question, findings and answer). Smaller is faster. |
| **Maximum output tokens** | 128 | The longest answer; the model stops there |
| **Target normal answer tokens** | 50 | The length the model is asked for |
| **Approx. normal answer words** | 37 | About ¾ of the target tokens (shown, not set) |
| **Temperature** | 0.2 | 0 = plain and repeatable; higher = more varied wording |
| **CPU threads** | 0 (automatic) | Threads the model uses |

**Test / load model** loads the chosen model now and shows its state (Ready, Loading, or why it failed). The settings
are kept in `C:\MachineView\AI\AiSettings.json`. The first question after the service starts may wait for the model
to load (a few seconds); later answers start within a second or two on a modern CPU.

## Troubleshooting

| Symptom | Fix |
|---|---|
| *AI answer not available (MachineView.AIService is not running)* | Start MachineView.AIService, or switch the assistant to Knowledge base |
| *No .gguf model file* | Copy a model into `C:\MachineView\AI\Models` and choose it in the settings |
| AI answers are slow | Use a 1B - 1.5B Q4_K_M model and keep the default context window (1,024) and output (128) |
| The answer does not fit the question | Name the exact driver, tag or alarm; paste the error message; ask one thing at a time |
| A driver is reported as *not running* | Normal when nothing needs its tags (no open screen, alarm or logging). Open a screen with its tags and ask again. |
| A question about a make ("my Beckhoff") lists nothing | The project has no driver of that make; name the driver instead |
