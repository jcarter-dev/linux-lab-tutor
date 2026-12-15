# Linux Lab Tutor

**[Try the live demo](https://jcarter-dev.github.io/linux-lab-tutor/)**

Four interactive labs cover permissions, filesystem capacity, systemd service state, and paths. Choose the read-only command, then compare your own pasted output to the expected shape. The app cannot execute commands and does not determine whether your system is healthy. systemd is necessary for the real service-status command, not for the browser lab.

## Run

Unzip, keep the files together, and open `index.html` in a modern browser. No build, account, or network required. Start with **Load sample**. You can also serve the folder as a static site without adding a backend.

## Test

With Node.js 18 or newer installed, run `node --test` from this folder. Node is not needed to use the app. Inputs are rendered as text and never sent or stored by the app.

## Scope

Version 0.1 is a small rule-based starter. It gives hints for supported inputs, not a complete diagnosis. The next release should expand based on real examples rather than adding a cloud dependency.

