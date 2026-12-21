<p align="center">
  <img src="./docs/assets/printer.png"
     alt="Printer"
/>
</p>

|  [![npm version](https://badge.fury.io/js/react-native-esc-pos-printer.svg)](https://badge.fury.io/js/react-native-esc-pos-printer)  |
|---|

## Features
 - Supports **BLE, LAN, USB** and **Wi-Fi** connection methods
 - Print receipts natively and from React Native views
 - Compatible with the **new architecture**
 - Build-in **queue mechanism**
 - **Clear errors descriptions**
 - Proxy-like API makes it **easy to add new commands**


## Installation

### React Native

> [!WARNING]  
> For react-native lower than 0.76.x version, use react-native-esc-pos-printer 4.3.3 or lower

```sh
yarn add react-native-esc-pos-printer
```

### Expo

```sh
npx expo install react-native-esc-pos-printer
npx expo prebuild
```

### Also complete [this required steps](./docs/INSTALLATION.md)

## Usage

### Discover printers

```tsx
import { usePrintersDiscovery } from 'react-native-esc-pos-printer';

function App() {
  const { start, isDiscovering, printers } =
    usePrintersDiscovery();

    useEffect(() => {
      start();
    }, []);
}
```

### Print

```tsx
import { Printer } from 'react-native-esc-pos-printer';

function App() {
  const { start, isDiscovering, printers } =
    usePrintersDiscovery();

    useEffect(() => {
      start();
    }, []);

    const print = () => {
      // printing on all discovered printers
      printers.forEach(printersData => {
          const printerInstance = new Printer({
            target: printersData.target,
            deviceName: printersData.deviceName,
          });

          const res = await printerInstance.addQueueTask(async () => {
            await Printer.tryToConnectUntil(
              printerInstance,
              (status) => status.online.statusCode === PrinterConstants.TRUE
            );
            await printerInstance.addText('DUDE!');
            await printerInstance.addFeedLine();
            await printerInstance.addCut();
            const result = await printerInstance.sendData();
            await printerInstance.disconnect();
            return result;
        })
      })
  }

  return <Button title="Print" onPress={print} />;
}

```

## Printer emulator (beta)

No printer at hand? Try [react-native-esc-pos-printer-emulator](https://github.com/tr3v3r/react-native-esc-pos-printer-emulator), a virtual Epson TM printer (beta) that the ePOS SDK discovers, connects to and prints to. Receipts appear in a viewer in your browser or in the desktop app.

<img width="700" src="https://raw.githubusercontent.com/tr3v3r/react-native-esc-pos-printer-emulator/main/docs/images/viewer.png" alt="Printer emulator showing a printed receipt" />

## Documentation

**[https://tr3v3r.github.io/react-native-esc-pos-printer](https://tr3v3r.github.io/react-native-esc-pos-printer)**

## Sponsor this project
If you like what I'm doing and want to support me, you can:

<p align="left">
  <a href="https://buymeacoffee.com/tr3v3r" target="_blank">
    <img width="500"  src="./docs/assets/coffee.png" alt="Buy me a coffee" />
  </a>
</p>

## Known issues

1. It's not possible to print and discover on Android simulator.

2. If you have an issue with using Flipper on iOS real device, [try this](./docs/flipperWorkaround.md) workaround.

## License

MIT
