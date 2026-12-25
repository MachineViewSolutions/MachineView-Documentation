# Expressions

An *expression* computes a value from other tags and writes the result to a tag. Examples are a total flow from
three meters, a tank volume from a level, a running state from several bits, or a text built from a batch number.
Expressions run in the hub. They are evaluated again whenever one of their input tags changes.

## Creating an expression

1. Right-click **Expressions** → **Add New Expression...**, or open **Expressions** and select **New Expression**.
2. Fill in:

    | Field | Description |
    |---|---|
    | **Name** | Unique in the project |
    | **Description** | Free text |
    | **Tag that receives the result** | The result tag. A memory tag simply takes the value; a device tag is written to the device. |
    | **Expression** | The formula |

3. Build the formula in the editor at the bottom of the panel:
    - **Insert tag...** puts a tag name at the cursor.
    - **Insert function...** puts a function with its arguments, for example `round(, )`.
    - The operator buttons insert `+ - * / % ^ & == != < <= > >= && ||` and parentheses.
    - **IF** and **CASE** insert the condition templates.
4. The editor checks the formula as you type. Syntax errors and unknown tag names are shown below it.
5. Use the **Test** area: type a value for each input tag and select **Evaluate** to see the result.
6. Select **Save** (or **Revert** to discard your changes).

The grid lists every expression with its result tag and formula. Use **Duplicate** and **Delete** there.

## Syntax

Tags are used **by name**, without quotes: `Flow1 + Flow2`. Names are not case-sensitive. Text is written in double
quotes: `"Running"`.

### Operators

| Operator | Meaning | Example |
|---|---|---|
| `+ - * /` | Add, subtract, multiply, divide | `(Level / 100) * TankVolume` |
| `%` | Remainder | `Counter % 10` |
| `^` | Power | `Radius ^ 2 * pi` |
| `&` | Join text | `"Batch " & BatchNo` |
| `==` `!=` | Equal, not equal | `State == 3` |
| `<` `<=` `>` `>=` | Comparisons | `Temp > 80` |
| `&&` `\|\|` | And, or | `Pump1_Run && Pump2_Run` |
| `-x`, `+x` | Negative, positive | `-Offset` |
| `( )` | Grouping | `(A + B) / 2` |

### Constants

`true`, `false`, `pi` (3.14159...), `e` (2.71828...).

### IF and CASE

```
IF(condition, value if true, value if false)
IF(Level > 90, "High", IF(Level < 10, "Low", "Normal"))

CASE(value, match1, result1, match2, result2, ..., default)
CASE(Mode, 0, "Off", 1, "Manual", 2, "Auto", "Unknown")
```

## Functions

Function names are not case-sensitive. **Insert function...** shows each function's arguments.

### Math

| Function | Result |
|---|---|
| `abs(x)` | Absolute value |
| `round(x, digits)` | Rounded to *digits* decimals |
| `floor(x)`, `ceiling(x)`, `int(x)` | Rounded down, rounded up, whole part |
| `mod(x, y)` | Remainder of x / y |
| `power(x, y)`, `sqrt(x)`, `exp(x)` | xʸ, square root, eˣ |
| `ln(x)`, `log10(x)` | Natural and base-10 logarithm |
| `fact(n)` | Factorial |
| `min(a, b, ...)`, `max(a, b, ...)` | Smallest, largest |
| `sum(a, b, ...)`, `average(a, b, ...)` | Total, mean |
| `rand()` | Random number from 0 to 1 |
| `pi()` | π |

### Trigonometry

`sin`, `cos`, `tan`, `cot`, `sec`, `csc`, `asin`, `acos`, `atan`, `acot`, `atan2(y, x)`, `sinh`, `cosh`, `tanh`,
`coth`. These work in radians. `degrees(x)` and `radians(x)` convert between radians and degrees.

### Logic and bits

| Function | Result |
|---|---|
| `and(a, b, ...)`, `or(a, b, ...)`, `xor(a, b)`, `not(a)` | Logical functions |
| `bool(x)` | x as true / false |
| `bitand(a, b)`, `bitor(a, b)`, `bitxor(a, b)`, `bitnot(a)` | Bitwise operations on whole numbers |
| `bitlshift(a, n)`, `bitrshift(a, n)` | Shift left / right by *n* bits |

Example: `bitand(StatusWord, 4) != 0` is true while bit 2 of `StatusWord` is set.

### Text

| Function | Result |
|---|---|
| `concat(a, b, ...)` | Joined text |
| `len(t)` | Number of characters |
| `left(t, n)`, `right(t, n)`, `mid(t, start, n)` | Part of the text (`mid` counts from 1) |
| `upper(t)`, `lower(t)`, `proper(t)` | Change case |
| `trim(t)` | Spaces removed from both ends |
| `lpad(t, n, c)`, `rpad(t, n, c)` | Padded to *n* characters with *c* |
| `rept(t, n)` | Repeated *n* times |
| `reverse(t)` | Reversed |
| `find(what, t[, start])`, `search(what, t)` | Position of *what*, counting from 1 (find is case-sensitive) |
| `replace(t, start, n, new)`, `substitute(t, old, new)` | Replace by position, or by text |
| `char(n)`, `code(t)` | Character of a code, code of the first character |
| `text(x, format)` | A number formatted as text, for example `text(Speed, "0.0")` |
| `value(t)` | Text converted to a number |
| `isnumber(x)`, `isblank(x)` | Tests |

### Date

`today()` gives the current date.

## Examples

| Purpose | Expression | Result tag |
|---|---|---|
| Total flow | `Flow1 + Flow2 + Flow3` | `Flow_Total` (Float) |
| Volume from level (m³) | `round(Level / 100 * 25.0, 2)` | `Tank1_Volume` |
| Any pump running | `Pump1_Run \|\| Pump2_Run \|\| Pump3_Run` | `Pumps_Any` (Bool) |
| Mode text | `CASE(Mode, 0, "Off", 1, "Manual", 2, "Auto", "?")` | `Mode_Text` (String) |
| Degrees F | `TempC * 9 / 5 + 32` | `TempF` |
| Fault bit 3 | `bitand(FaultWord, 8) != 0` | `Fault_Overload` (Bool) |
| Batch label | `"Batch " & text(BatchNo, "0000")` | `Batch_Label` (String) |

## Good practice

- Write results to **memory tags** unless the PLC really needs the value. A result written to a device tag is a PLC
  write on every change.
- Avoid loops: an expression must not use its own result tag, directly or through other expressions.
- Guard divisions: `IF(Count == 0, 0, Total / Count)`.
- If a result never appears, check that the input tags have values (for example in **Diagnostics → Runtime** or on a test
  screen).
- Renaming a tag does **not** change expressions that use it (they use names). MachineView warns you when you rename
  a tag that expressions use. Use **Tools → Replace** (*Replace tag*) to update formulas.
