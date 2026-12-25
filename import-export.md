# Import and export

With import and export you can move items between projects or servers. You can also keep a copy of selected items,
or edit tags and alarms in bulk in Excel. One dialog does it for every section. The items are listed with check boxes,
so you pick exactly what to export or import.

## Opening the dialog

| From | Opens with |
|---|---|
| **Tools → {Section} Import / Export...** | The section, and the project selected in the Solution Explorer |
| Right-click a **section** → **Export...** / **Import...** | That section, every item ticked |
| Right-click a **folder** or a **selection** → **Export Selected (n)...** | The folder's items (sub folders included), or the selected items ticked |
| Right-click an **item** → **Export Selected (1)...** | That item ticked |
| Right-click a **project** → **Export...** / **Import...** | Diagrams of that project; choose another section in the dialog |

At the top of the dialog, choose the **Project** and the **Section**, and switch between **Export** and **Import**.

## Formats

| Section | File | Contents |
|---|---|---|
| **Tags** | Excel `.xlsx` | One row per tag; the driver is given by name |
| **Alarms** | Excel `.xlsx` | One row per condition; rows with the same Name are one alarm; the tag is given by name |
| **Diagrams** | `.zip` | `Diagrams\{Name}.json` for each diagram, `Images\` with the images they use, and `References.json` with the names of the tags and alarms they use |
| **Images** | `.zip` | `Images\{file}` |
| **Historical** | `.json` | Logged-tag settings, by tag name |
| **Recipes** | `.json` | Recipes with their ingredients, by tag name |
| **Expressions** | `.json` | Expressions with their result tag name |
| **Email Alerts** | `.json` | Alerts with their tag and alarm names |

The export file is named `{Project}-{Section}`, for example `Line1-Tags.xlsx`. It downloads in your browser.

## Exporting

1. Choose **Export**.
2. Tick the items to export. Use **Select all**, **Deselect all**, and the **Filter** box for long lists. The header
   shows how many items are selected, for example *12 of 59 selected*.
3. Select **Export**. The file downloads.

## Importing

1. Choose **Import**, and the target **Project**.
2. Select **Choose file...** and pick the file. The dialog lists what the file holds. Each item is marked **new** or
   **replaces** (an item of that name already exists).
3. Tick the items to import (**Select all** / **Deselect all**).
4. Select **Import**. The result shows how many items were added and updated, and lists any problems.

Imports need an administrator and are written to the event log.

### How imported items are matched

- Items are matched **by name**. An existing item of the same name is **replaced**, keeping its identity, so screens,
  navigation and other references to it keep working. Other items are added.
- **Tags and alarms** are checked like the editors check them. Rows with problems are skipped and listed with their
  row number.
- **Diagrams**: every tag and alarm binding is pointed to the tag or alarm **of the same name** in the target
  project. Names that do not exist there are listed, and those bindings are left as they were. Import the tags first
  when you move screens to a new project. Images that the diagrams use are added, unless the project already has an
  image of that name.
- **Historical, recipes, expressions, e-mail alerts**: tag and alarm references are found by name. An item whose tag
  or alarm does not exist in the target project is not imported, and the reason is listed.

!!! tip
    To copy a complete area to another project: export its **Tags** first and import them, then do the same for
    **Alarms**, **Diagrams**, **Historical**, **Recipes**, **Expressions** and **Email Alerts**. To copy a whole
    project, use [backup and restore](projects.html#backup-and-restore) instead.

## Editing tags in Excel

1. Export the tags.
2. Edit the workbook: change addresses, descriptions or scaling, or add rows for new tags. Keep the first row (the
   column names) as it is.
3. Import the workbook. Changed tags are updated, and new rows are added.

Useful for:

- creating hundreds of similar tags (copy a row, change the name and address),
- moving tags to another driver (change the Driver column),
- reviewing the whole tag list.

The tag sheet has columns for the name, description, tag type, data type, driver, address and scaling. The alarm
sheet has columns for the alarm, its tag, class, group, deadband, enabled and one condition per row (condition,
setpoint, priority, message, and Reference, ReferenceTag and RatePeriodSeconds for deviation and rate-of-change
conditions). Export a file first to see the exact columns.

!!! warning
    Export a copy before you import a large change, so that you can import the copy again if something goes wrong.
