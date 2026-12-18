# HushFlow: free voice dictation for Windows

**Hold a key. Speak. Let go.** Clean text lands wherever your cursor is.
Use it for essays, code, and talking to your AI. You speak about 3x faster than you type.

## [⬇ Download for Windows](../../releases/latest)

Click the link, then download **HushFlow-Windows.zip** under *Assets*.

## Features

Hold to talk · Hands-free (double-tap to lock) · Auto clean-up · Backtrack ("2, actually 3") · Smart lists · Voice commands ("new line", "press enter") · Command Mode ("Hey HushFlow, make this formal") · Styles · Dictionary · Snippets · Any language · Mic picker · Usage bar

## Setup (2 minutes)

1. **Unzip** the download and open `HushFlow.exe`.
   If Windows shows a blue warning, click **More info**, then **Run anyway**. It shows because the app isn't code-signed.
2. **Paste a free Groq key** into Settings. Get one at [console.groq.com/keys](https://console.groq.com/keys).
3. **Pick your talk key.** Click the Talk key box and press the key you want. That key stops typing while it's bound, so choose one you never use.
4. **Hold the key, speak, release.** Your text pastes at the blinking cursor in any app.

Closing the window keeps HushFlow running in the system tray. Right-click the tray icon to quit.

## Privacy

HushFlow has no accounts, no analytics and no servers of its own. Your settings, history and dictionary stay on your PC.

- **Groq Cloud (default):** your recording, and the text for AI clean-up and Command Mode, go straight from your PC to Groq using your own API key.
- **Local Whisper (optional, offline):** HushFlow runs speech-to-text on your PC instead, using `whisper-cli` from [whisper.cpp](https://github.com/ggml-org/whisper.cpp) by default. You install whisper.cpp and download a model yourself, then pick Local Whisper in Settings. In this mode nothing is sent to Groq, and AI clean-up and Command Mode are turned off.

## Build it yourself

```
npm install
npm start          # run
npm run dist       # build (run on Windows)
```

## License

MIT. See [LICENSE](LICENSE).
