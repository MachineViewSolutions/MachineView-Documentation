# Recipes

A *recipe* is a named set of values for a group of tags, for example the setpoints of one product. Operators pick a
recipe on a screen, check or edit its values, and download it to the controller in one step.

## Creating a recipe

1. Right-click **Recipes** → **Add New Recipe...**, or open **Recipes** and select **Add Recipe**.
2. Enter the recipe's **Name** and **Description**.
3. Select **Add Ingredient** for each value:

    | Column | Description |
    |---|---|
    | **Name** | The ingredient's name, for example *Mix time* |
    | **Description** | Free text, for example the unit |
    | **Tag** | The tag the value is written to (numeric or Bool) |
    | **Min** / **Max** | The allowed range |
    | **Value** | The recipe's value; it must be within Min..Max |

4. Use the arrows to put the ingredients in order, and the delete button to remove one.
5. Select **Save**. Every value is checked against its range.

The Recipes list shows the recipes, with the selected recipe's ingredients below. Use **Edit**, **Duplicate** (a
quick way to make a new product from an existing one) and **Delete**.

## Recipes on a screen

A typical recipe screen has a **Recipe Selection**, a **Recipe Table** and the four recipe buttons (Toolbox →
Recipe):

| Object | What the operator does |
|---|---|
| **Recipe Selection** | Clicks a recipe to select it. Its values are loaded into the table. |
| **Recipe Table** | Sees each ingredient's tag, recipe value, min, max, the controller's live value and description. Edits values; an out-of-range value turns red, and *edited* shows in the header. |
| **Read Recipe Button** | Reads the recipe again and drops the edits |
| **Save Edits Button** | Saves the table's values into the recipe |
| **Upload Button** | Copies the controller's current values into the table. Use **Save Edits** to keep them in the recipe. |
| **Download Button** | Writes the table's values to the controller's tags, after a confirmation |

The table and buttons belong to the Recipe Selection named in their **Recipe selection** property. Empty means the
first one on the diagram. A diagram can have several independent recipe areas.

### Rules in Run mode

- **Save Edits** and **Download** need a signed-in user.
- **Download** refuses if any value is outside its Min..Max.
- Every download is written to the event log, with the user and the recipe.
- Give the Download button a **Security** level so that only qualified operators can change setpoints (see
  [Control security](security.html#control-security)).

!!! warning
    A download can change many process settings at once. Make sure the machine is in a state where the new values are
    safe, and let the PLC check and accept the values (for example with a *recipe loaded* handshake).

## Typical workflow

1. Engineering creates one recipe per product with its setpoints and ranges.
2. The operator selects the product's recipe and checks the values against the live values in the table.
3. The operator selects **Download** and confirms.
4. To keep a fine-tuned setting, the operator selects **Upload**, then **Save Edits**.

## Import and export

**Tools → Recipe Import / Export...** saves selected recipes to a .json file and reads them back. Tags are written by
name, so recipes can move to another project that has tags of the same names. See
[Import and export](import-export.html).
