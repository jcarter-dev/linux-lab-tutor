# Linux Lab Tutor

**[Try the live demo](https://jcarter-dev.github.io/linux-lab-tutor/)** · [Back to the portfolio](https://github.com/jcarter-dev)

Practice reading the output of Linux commands for permissions, disk space, service status, and paths. Try the samples first or paste output from your own terminal. The browser lab doesn’t run commands or need systemd.

## Try a lab

1. Pick a lab and choose the command you would use.
2. Select **Load sample** or paste your own command output.
3. Select **Inspect output** to see what the tutor recognized and what to check next. Editing the output or changing a checked command clears the previous result until you inspect or check again.

## A look at the lab

The green terminal layout puts the command choice and output side by side on desktop. They stack on phones. Higher-contrast mode drops the background grid, and there are no animations.

[Desktop screenshot](docs/images/linux-interface-desktop.webp) · [Phone screenshot](docs/images/linux-interface-mobile.webp)

## Run offline

Download and unzip the repository, then open `index.html` in a modern browser. Keep the files together. No build, account, or network required.

## Test

With Node.js 18 or newer installed, run `node --test` from this folder. Node is not needed to use the app. Inputs are rendered as text and never sent or stored by the app.

## Scope

The tutor checks a few expected patterns in the selected lab. It doesn’t diagnose a machine or grade arbitrary shell commands.

