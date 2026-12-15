# Linux Lab Tutor

**[Try the live demo](https://jcarter-dev.github.io/linux-lab-tutor/)** · [Back to the portfolio](https://github.com/jcarter-dev)

Four interactive labs cover permissions, filesystem capacity, systemd service state, and paths. Choose the read-only command, then compare your own pasted output to the expected shape. The app cannot execute commands and does not determine whether your system is healthy. systemd is necessary for the real service-status command, not for the browser lab.

## Try a lab

1. Pick a lab and choose the command you would use.
2. Select **Load sample** or paste your own command output.
3. Select **Inspect output** to see what the tutor recognized and what to check next.

## Run offline

Download and unzip the repository, then open `index.html` in a modern browser. Keep the files together. No build, account, or network required.

## Test

With Node.js 18 or newer installed, run `node --test` from this folder. Node is not needed to use the app. Inputs are rendered as text and never sent or stored by the app.

## Scope

The tutor checks a few expected patterns in the selected lab. It doesn’t diagnose a machine or grade arbitrary shell commands.

