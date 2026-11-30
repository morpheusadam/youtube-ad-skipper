# YouTube Ad Skipper: auto-skip YouTube ads in Chrome

A tiny, open-source **Chrome extension that skips YouTube ads automatically**. It clicks the **"Skip ad"** button the moment it shows up. Ads you can't skip get **muted and played at 16x speed**, so they're over in a second or two. It also closes overlay banner ads.

No account, no tracking, no network requests, no background service worker. It's one content script of about 40 lines that you can read in a minute.

## Features

- **Auto-click "Skip ad" / "Skip ads"**. Works with both the classic and the modern skip buttons.
- **Fast-forwards unskippable ads**: mutes them and plays them at 16x. Your volume and playback speed come back once the ad ends.
- **Closes overlay ads** (the banners at the bottom of the player).
- Works on regular videos, live streams and embedded YouTube players opened on youtube.com.
- **Privacy-friendly**: it runs only on `youtube.com`, asks for no permissions and collects no data.
- Lightweight Manifest V3. It works in Chrome, Edge, Brave, Opera, Vivaldi and other Chromium browsers.

## Install (1 minute)

1. Download this repo: **Code > Download ZIP**, then unzip it (or run `git clone https://github.com/morpheusadam/youtube-ad-skipper.git`).
2. Open `chrome://extensions` (Edge: `edge://extensions`).
3. Turn on **Developer mode** (top right).
4. Click **Load unpacked** and select the folder that holds `manifest.json`.
5. Open any YouTube video. Ads are skipped on their own.

## How it works

`skip.js` checks the YouTube player every 300 ms and on every DOM change:

| Situation | What it does |
|---|---|
| Skip button visible | Clicks it |
| Ad playing (`.ad-showing`), no skip button | Mutes, sets `playbackRate = 16` |
| Ad finished | Restores your mute state and speed |
| Overlay banner ad | Clicks its close button |

## FAQ

**Is this an ad blocker?**
No. It doesn't block network requests. It does what you would do yourself: press Skip, or sit through the ad quickly with the sound off. That keeps it simple and hard for YouTube to break.

**YouTube changed something and it stopped working.**
Open an issue. The selectors live at the top of `skip.js`, so fixes are usually one line.

**Does it work on mobile?**
Not as a Chrome extension. On Android you need a separate app built on an accessibility service.

## Keywords

youtube ad skipper, skip youtube ads automatically, auto skip youtube ads chrome extension, youtube auto skip, youtube ad skip extension, chrome extension skip ads, unskippable youtube ads, manifest v3 youtube extension

## License

MIT