# Contributing to Ubiq

## Questions and Bug Reports

Ask questions on the Ubiq [Discord](https://discord.gg/cZYzdcxAAB). Report bugs in the [issue tracker](https://github.com/UCL-VR/ubiq/issues) and include the Ubiq version, the Unity version, the target platform, the steps to reproduce, and the expected and actual behaviour.

## Pull Requests

Fork the repository, create a branch from `master`, and open the pull request against `master`. Describe the change and how you tested it.

## Unity

The Unity project is in `Unity/`, and the package itself is in `Unity/Assets/Ubiq`. Open the project with a supported Unity version (see [Supported Unity Versions](README.md#supported-unity-versions)).

## Node.js

The server and the messaging library are in `Node/`. Some Jest tests connect to a running server, and the server needs a certificate for secure WebSockets. From `Node/`:

```
npm ci
openssl req -nodes -new -x509 -keyout key.pem -out cert.pem
npm start
```

Then run `npm test` in a second terminal. `npm run build` compiles the packages.

## Documentation

The documentation in `Documentation/` is published at https://ucl-vr.github.io/ubiq/. To preview it:

```
pip install mkdocs-material
mkdocs serve --config-file Documentation/mkdocs.yml
```
