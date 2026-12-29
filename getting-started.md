# Getting started

This topic takes you from a new installation to a working operator screen with live values. Allow about 30 minutes.

## Before you begin

- MachineView is installed and its programs are running: **MachineView.Server**, **MachineView.HubService**,
  **MachineView.AlarmService** and **MachineView.HistoricalService**. See
  [Installing, upgrading and removing](installation.html) and [System architecture](architecture.html).
- You know the address of the MachineView server, for example `https://mv-server:5001`. In this help it is called
  *the server address*.
- For live data you need a PLC or device on the network that MachineView can reach. Without one, you can still follow
  every step with *memory tags* (internal tags that need no device).

## Step 1 – Create the administrator account

The first time a browser opens the server address, MachineView has no users. Every page goes to the **setup** window.

1. Enter a **Username** for the first administrator.
2. Enter a **Password** and confirm it. Passwords need at least 8 characters, with an upper-case letter, a lower-case
   letter and a digit.
3. Enter a 6-digit **Recovery PIN**. With the PIN you can reset a forgotten password later at `/reset`. Keep it safe.
4. Select **Create account**.

This account gets access level 10 (Administrator). You are signed in, and the designer opens with the MachineView
welcome window in the middle.

!!! tip
    Create a second administrator account as soon as possible (**File → Users**). The last administrator can never be
    removed or demoted, but a forgotten password plus a lost PIN would leave you locked out.

## Step 2 – Create a project

1. Choose **File → New Project...**, or right-click **Projects** in the Solution Explorer and choose **New Project...**.
2. Enter a **Name**, for example `Line1`. The name becomes a folder name, so keep it short and leave out
   `\ / : * ? " < > |`.
3. Enter a **Description** (optional).
4. Tick **Set as startup project**. The startup project is the one that **Run** opens.
5. Leave **Automatic backup** and **Redundancy** as they are for now. You can change them later on the project page.
6. Select **Create**.

The project appears under **Projects** in the Solution Explorer, with its sections: Diagrams, Reports, Images,
Drivers, MQTT Broker, OPC UA Server, Tags, Alarms, Historical, Recipes, Expressions, Email Alerts and Changelog.
Every new project gets a diagram named **Main**. It is the first screen operators see.

## Step 3 – Add a driver (live data)

Skip this step if you only want to try MachineView with memory tags.

1. In the Solution Explorer, right-click **Drivers** and choose **Add New Driver...**.
2. Enter a **Name**, for example `PLC1`, and pick the **Protocol**, for example
   *Allen-Bradley ControlLogix / CompactLogix (CIP)*.
3. Fill in the **Connection** fields. Required fields are marked with an asterisk; for most PLCs this is the IP
   address, plus the slot or station where the protocol needs it.
4. Set the **Poll rate (ms)**, for example 500. No tag of this driver is read faster than this.
5. Select **Test Connection**. MachineView connects, reports the result and disconnects.
6. Select **Save**.

See [Communication drivers](drivers.html) for every protocol and its address formats.

## Step 4 – Create tags

1. Right-click **Tags** and choose **Add New Tag...**.
2. Enter a **Name**, for example `Tank1_Level`. Tag names may use letters, digits and `_`, and must not start with a
   digit.
3. Choose the **Tag type**:
    - **Device**: pick the **Driver** and enter the **Address**, for example `Program:MainProgram.Tank1Level`. For
      Logix, TwinCAT and S7 Plus drivers, select **Browse** to pick the tag from the controller.
    - **Memory**: no driver; the value is held by MachineView.
4. Choose the **Data type**, for example *Float*.
5. Optional: fill in **Scaling** to turn raw counts into engineering units (for example 0–32767 → 0–100 %).
6. Select **Save**.

Add a second tag, `Pump1_Run` (Bool), for the next step.

## Step 5 – Design the Main screen

1. In the Solution Explorer, open **Diagrams** and click **Main**. The diagram opens in the middle of the designer.
2. In the **Toolbox** (right side), open **Tanks** and drag a tank onto the diagram, or click it and then click on the
   diagram.
3. With the tank selected, look at the **Properties** window. Under **Tags**, select **Add Tag**, pick `Tank1_Level`
   and tick **Fill**. The tank now shows its level from the tag.
4. From **Pumps**, add a pump. Add the tag `Pump1_Run` and tick **Run Animation** and **Color**. The pump turns and
   changes color while the tag is 1.
5. From **Numeric**, add a **Value** next to the tank. Set its **Tag** to `Tank1_Level`, **Label** to *Level* and
   **Units** to *%*.
6. From **Buttons**, add a pushbutton. Under **Tags** add `Pump1_Run`; set **Mode** to *Maintained*. Each click
   switches the pump on or off.
7. Press <kbd>Ctrl</kbd>+<kbd>S</kbd> to save.

## Step 6 – Run it

Select **Run** at the top right. The Main diagram fills the browser window, with live values. Click the pushbutton to
start the pump. Select **Design** to go back to the designer.

!!! note
    In Run mode anyone may *view* screens without signing in (this can be switched off). To *operate*, which means
    writing values, acknowledging alarms or downloading recipes, the operator must sign in. See
    [Users and security](security.html).

## Next steps

- Add more screens and link them with **Navigation Buttons**, or tick **Navigation diagram** so they show in the
  runtime **Navigation** menu. See [Diagram design](diagrams.html).
- Define [alarms](alarms.html) and put an **Alarm Banner** on the Main screen.
- Log tags in [Historical](historical.html) and show them in a **Live Trend**.
- Set up a daily automatic [backup](projects.html#automatic-backup).
- Give each operator their own user account with a suitable [access level](security.html).
