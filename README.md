
# Welcome to Ubiq

![Picture of Avatars Waving](Documentation/docs/images/0f1c2fc3-2615-4f15-93c4-7533af6697eb.png)

Ubiq is a Unity networking library for research, teaching and development, maintained by the Virtual Environments and Computer Graphics group at UCL.
Ubiq is 100% free and open source.

## Features

Ubiq's goal is to enable your networked project. It includes message passing, room management, rendezvous and matchmaking, object spawning, shared binary blobs, multiple synchronisation models, lighweight XR interaction examples, customisable avatars and voice chat across Windows, Linux, Android, MacOS, and Javascript running in the browser.

## For Researchers

Instructions for setting up your own server are included. Ubiq does not rely on any third-party services, making it GDPR-safe for your experiments. The server and core messaging library are also available on npm as [`@ucl-vr/ubiq-server`](https://www.npmjs.com/package/@ucl-vr/ubiq-server) and [`@ucl-vr/ubiq`](https://www.npmjs.com/package/@ucl-vr/ubiq).

## Supported Unity Versions

Ubiq supports Unity 2021.3.22 LTS or later. The samples and default avatars support the Universal Render Pipeline. 

If you are building for WebXR, we recommend using Unity 6. If your project requires Unity 2022, bear in mind there is an [issue](https://github.com/De-Panther/unity-webxr-export/issues/367) with minor releases after 2022.3.16.

## Quick Start

1. Add Ubiq using the UPM, with the ["Install package from git url..."]((https://docs.unity3d.com/Manual/upm-ui-giturl.html)) option:
```
https://github.com/UCL-VR/ubiq.git#upm
```

2. Select Ubiq from the package list and import the *Demo (XRI)* sample.

3. Open the `Assets/Samples/Ubiq/x.y.z/Demo (XRI)/Demo.unity` scene.

4. Click `Play`.

You're connected! For next steps see the Getting Started guide in our docs at https://ucl-vr.github.io/ubiq/.

## Getting Help

Ask questions on the Ubiq [Discord](https://discord.gg/cZYzdcxAAB). Report bugs and request features in the [issue tracker](https://github.com/UCL-VR/ubiq/issues).

## Contributing

To contribute, open a pull request against `master`. [CONTRIBUTING.md](CONTRIBUTING.md) describes how to build and test each part of the repository.

## Citing Ubiq

If you use Ubiq in research, please cite:

Sebastian J. Friston, Ben J. Congdon, David Swapp, Lisa Izzouzi, Klara Brandstätter, Daniel Archer, Otto Olkkonen, Felix Johannes Thiel and Anthony Steed. 2021. Ubiq: A System to Build Flexible Social Virtual Reality Experiences. In *Proceedings of the 27th ACM Symposium on Virtual Reality Software and Technology* (VRST '21), pages 1-11. ACM. https://doi.org/10.1145/3489849.3489871

[CITATION.cff](CITATION.cff) holds the same reference, and the "Cite this repository" button on GitHub exports it as BibTeX or APA.

## Awards

<img src="Documentation/docs/images/8e9dfe00-e9d5-4980-8373-e264c7f4c1e1.png" width=20%/>

## Do you use Ubiq?

Having a list of projects using Ubiq helps when applying for funding.

If you use Ubiq in any way, please consider telling us using the form below. It only takes 30 seconds, all responses are anonymous, all fields optional, and the data will only be used in aggregate for applications.

https://forms.gle/DsnFZVA3RvtNhge37
