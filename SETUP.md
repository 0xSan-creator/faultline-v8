# Run FAULTLINE V8

Download the ZIP from the Code menu, extract it and open index.html in a modern desktop browser. The animation repeats automatically. No install, credentials or network connection is required.

For a reproducible audit, use Node.js 20 or later. From the extracted folder run

```sh
node audit.cjs
node audit.cjs --export
```

The second command creates ledger.json in the current directory. It will not overwrite an existing file. To inspect the SOL stop, look for the entry with i equal to 112. Dollar prices are unrounded. The b and pnl fields use integer cents.

The browser version is silent. The soundtrack was mixed separately for the video.
