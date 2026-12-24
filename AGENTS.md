# Workspace Rules

- Always use **`D:\test02`** (and drive **`D:`**) for all project files, scripts, builds, logs, and temporary files (`TEMP`, `TMP`, `TMPDIR`).
- Do **not** write files, caches, or temporary data to drive **`C:`** (which is nearly full).
- When running commands that create temporary files or caches, set `TEMP`, `TMP`, and `TMPDIR` to `D:\test02\.git\tmp` (or another directory on `D:`).
- Do **not** stage or commit `Common-Template/`, which is a separate nested git repository.
