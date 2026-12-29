# Run Project Sentinel locally

The local app runs on one computer with Python 3.10 or newer and stores project history in SQLite.

## Windows

1. Confirm Python 3.10+ is installed by running `py -3 --version` in Command Prompt.
2. Download and extract the GitHub repository.
3. Open `projects/project-sentinel` and double-click `start-windows.bat`.
4. Keep that window open and visit **http://127.0.0.1:8765** on the laptop.

If the Python command is missing, install Python from [python.org](https://www.python.org/downloads/) and retry.

## macOS or Linux

In a terminal opened in `projects/project-sentinel`:

```sh
python3 --version
python3 app.py
```

Then open **http://127.0.0.1:8765** on the same laptop. You can also run `sh start-mac-linux.sh`.

## Daily use

- Leave the process running while monitoring is needed. The browser may be closed.
- Monitoring pauses when the laptop sleeps or turns off. Keeping it plugged in does not by itself prevent sleep.
- Stop with Ctrl+C. Restarting restores projects and alert states from `data/sentinel.sqlite3`.
- For a backup, stop the application and copy the `data` directory to your chosen backup location.
- Start with the included synthetic projects, then create your own project or import an export.
- Change the interval with `--interval 120` for a two-minute scan. The default is 60 seconds.

## Deployment limits

The server accepts connections from the same computer only. Keep it bound to the loopback interface. A shared deployment would need authenticated access, HTTPS, operational monitoring, backups and an update process.

## Optional local AI

The core monitor works without a GPU or language model. For optional draft summaries, install a compatible local Ollama model and pass its name with `--model`. Review the [local model instructions](README.md) before use. All risk checks run independently of the draft.
