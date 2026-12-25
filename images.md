# Images

Each project has its own image files: logos, photos of machines, plant layouts and background drawings. The
**Image** object (Toolbox → Drawing), Multistate Indicator states and reports use them.

## Supported files

PNG, JPG / JPEG, GIF, BMP, WebP, SVG, ICO, AVIF and APNG, up to 20 MB each. Images are kept as plain files in
`C:\MachineView\Projects\{Project}\Images`. Files that you copy into that folder by hand show up as well.

!!! note
    SVG files are served with a policy that blocks scripts, so an SVG cannot run code in the operator's browser.
    Reports print JPEG and PNG images; use one of those formats for images on reports.

## Adding images

Use any of these:

- Open **Images** and drop files on the drop area, or select **Import Images**.
- Right-click **Images** → **Add New Image...**.
- Import a .zip of images with **Image Import / Export...** (see [Import and export](import-export.html)).

When a file name is already in use, the new image gets *" (2)"*, *" (3)"* and so on.

## Managing images

The Images panel lists the project's images:

- **Double-click** an image to preview it.
- **Rename**: changes the name. The extension is kept.
- **Delete**: removes the file. Check first that no diagram or report still uses it (**Tools → Find** with the file
  name).
- Images can be organised in folders, copied and pasted like other items. See
  [Solution Explorer](solution-explorer.html).

## Using an image on a diagram

1. From **Toolbox → Drawing**, add an **Image**.
2. In Properties, choose the **Image**. The picker shows the project's images with a preview.
3. Set **Fit**:

    | Fit | Result |
    |---|---|
    | **Contain** | The whole image fits inside the node, keeping its proportions |
    | **Cover** | Fills the node, keeping proportions; the edges may be cut off |
    | **Stretch** | Fills the node exactly; the image may be distorted |
    | **Original** | Shown at its own size |

4. Set **Opacity** for watermarks or faded backgrounds.

For a background drawing, put the image at the back (**Send to Back**) and **Lock** it.

## Images in diagram exports

**Diagram Import / Export** includes the images that the exported diagrams use, and an import adds them to the
target project when it does not already have an image of that name.
