# Git and GitHub

MachineView can keep each project in a **Git repository**. Every change to the configuration can then be committed as
a version with a message, compared, restored, branched, and pushed to **GitHub** (or another Git server, a network
share or a folder). Working with a remote on GitHub needs an internet connection; committing, history, branches and
restoring work offline.

## How it works

- **One repository per project.** It lives in `C:\MachineView\Git\{Project}` (the *working copy*), not in the project
  folder itself. The project folder's databases are kept open by the services, and the folder also holds the logged
  history.
- **What goes in.** The project's whole configuration: Project.json, diagrams, reports and their saved PDFs, images,
  drivers, tags, alarm definitions, logged-tag settings, recipes, expressions, e-mail alerts, alarm sounds, MQTT broker
  and OPC UA server settings, the changelog and the folder layout.
- **What stays out.**
    - The logged values (`Historical\History_*.db`), the alarm history (`AlarmHistory.db`) and this server's storage
      choice (`DataLocation.json`).
    - SQLite side files (`-wal`, `-shm`).
    - The OPC UA server's certificate. It holds the server's private key, which must never be published.
- **Empty folders.** Git stores files, not folders, so an empty section folder (Images, Recipes ... with nothing in
  it yet) is kept with an empty `.gitkeep` file. The folder comes back with a pull or clone.
- **Databases as text.** `Tags.db`, `Alarms.db` and `HistoryConfig.db` are stored as SQL text (`Tags.db.sql` ...), one
  line per row. That way you can read on GitHub which tag changed, and changes from two sides can be merged.
- **Applying a version.** A pull, a branch switch or a restore puts the version back into the project the same way a
  [redundancy](redundancy.html) replication does. Files are written and deleted, database tables are replaced in one
  transaction, and the history is kept. The services and open screens then reload the project.

## The Git node

Every project has a **Git** node at the end of its sections in the Solution Explorer, with the Git icon. Its badge shows the
current branch, for example **main**, or **off** when the project has no repository yet. Click it to open the Git
panel. Right-click for **Open**, **Create Repository**, **Commit...**, **Fetch**, **Pull** and **Push**.

Changing anything needs an administrator. Other users see the Git panel read-only. On a project's redundancy
secondary, Git is read-only too.

## Setting up the GitHub account

MachineView uses **one GitHub account for the whole server**. Every project and every user pushes, pulls and fetches
with it. Open any project's Git panel and go to **GitHub Account**:

| Field | Description |
|---|---|
| **GitHub user name** | The account's login |
| **Personal access token** | Create it on GitHub: **Settings → Developer settings → Personal access tokens**. Give a classic token the **repo** scope (*public_repo* cannot push to private repositories). Give a fine-grained token **Repository access: All repositories**, with **Contents: Read and write** and, to create repositories from MachineView, **Administration: Read and write**. A fine-grained token limited to *selected repositories* cannot push to a repository created after the token, until you add that repository to the token. The token is stored encrypted for this computer. |
| **Commit author name** / **e-mail** | Written into every commit. They default to the user name and its GitHub *noreply* address. |
| **Branch of new repositories** | Default `main` |

Select **Test** to check the token with GitHub, then **Save**. **Remove Token** deletes the stored token. The
MachineView user who signed in is added to every commit message (*MachineView user: admin*), and every Git action is
written to the event log.

!!! warning
    The token gives access to the GitHub account. Use an account or token made for this server, with access only to
    the repositories it needs, and give it an expiry date. Anyone with administrator rights in MachineView can push and
    pull with it.

## Starting a repository

Open the project's Git panel. With no repository yet, it offers:

- **Create Repository**: a new repository with the project as its first version.
- **Clone**: enter the URL of an existing repository (or **Pick from my GitHub repositories...**).
    - If it holds a MachineView project, **this project's configuration is replaced** by that version. The logged
      values and alarm history are kept.
    - If it is empty, the project is committed and pushed into it.

### Connecting to GitHub

On the **Remote** tab:

- **Create on GitHub and Push** creates a new GitHub repository (private by default) with the server's account. It
  becomes the remote, and the project is pushed to it.
- Or enter the URL of an existing repository (`https://github.com/owner/name.git`) in **Remote repository (origin)**
  and select **Save**, or pick one from **Pick from my GitHub repositories...**.

HTTPS remotes sign in with the server's account. A network share or a folder path also works as a remote, with no
account needed.

## Daily work

### Commit

The **Changes** tab lists every file changed since the last commit: **A** added, **M** modified, **D** deleted. Write
a **Commit message** that says what changed and why, then select **Commit**, or **Commit and Push** to send it to the
remote straight away.

!!! tip
    Commit after each finished piece of work, for example *"Line 2: added the filler screens and their alarms"*. Small
    commits with clear messages make the history easy to follow and to restore from.

### Fetch, Pull and Push

| Button | What it does |
|---|---|
| **Fetch** | Gets the remote's new commits without changing the project. The toolbar then shows ↑ commits to push and ↓ commits to pull. |
| **Pull** | Gets the remote's commits and applies them to the project. Your own commits are merged with them. |
| **Push** | Sends your commits to the remote |

A pull needs every change committed first, so that nothing uncommitted can be lost. If the remote changed the same
item that you changed, nothing is merged: the pull is undone and reported. Resolve it on one side, for example by
restoring a version and committing again, then pull again.

### History and restoring a version

The **History** tab lists every commit with its version id, date, author and message. **Restore** puts the project
back to that version and commits the result as a new version (*Restored version 1b4a05e*), so the history keeps
everything and the restore itself can be undone.

### Branches

On the **Branches** tab, create a branch (tick **Switch to it** to work on it at once), or **Switch to** another local
or remote branch. Switching applies that branch's version to the project. Use branches to try out a change, such as a
new screen layout, without touching the main version. Then switch back, or merge it on GitHub.

### Removing Git from a project

**Remove Git from this project...** (bottom of the panel) deletes the working copy on this server. The project and the
remote repository stay as they are. Commits that were never pushed are lost.

## Good practice

- Pull before you start working, and push when you finish, especially when several engineers or servers share a
  repository.
- Do not edit the same diagram on two servers at the same time. Diagram files are merged by Git as text, and if both
  sides change the same part, the pull stops with a conflict.
- Keep the repositories **private** unless the project is meant to be public. A project holds addresses of PLCs and
  other details of your plant.
- Git does not replace [backups](projects.html#backup-and-restore). Backups also hold the logged values and alarm
  history.

## Technical notes

- MachineView uses **LibGit2Sharp**, so nothing has to be installed on the server. A build made with
  `-p:MvLibGit2=false` uses `git.exe` (Git for Windows) instead. The **GitHub Account** tab shows which engine runs.
- The server-wide settings are in `C:\MachineView\Git.json`, with the token encrypted. The working copies are in
  `C:\MachineView\Git\{Project}`.
- Renaming or deleting a project leaves its working copy in place. Remove Git first, or delete the folder by hand.
