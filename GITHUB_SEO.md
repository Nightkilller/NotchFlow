# GitHub Repository SEO Guide — NotchFlow

Ready-to-paste metadata and templates to maximize discoverability on GitHub and Google Search for [`https://github.com/Nightkilller/NotchFlow`](https://github.com/Nightkilller/NotchFlow).

---

## 1. Recommended Repository About Settings

- **Description** *(146 characters — under 160-char limit)*:
  `Free, open source speech-synced teleprompter for MacBook notch. Native SwiftUI for Apple Silicon (macOS 14+), 100% on-device via Apple Speech.`

- **Website**:
  `https://notchflow.vercel.app/`

---

## 2. Recommended Repository Topics

Paste these exact lowercase topics into the repository **About → Topics** field:

```text
macos
teleprompter
macbook-notch
swiftui
swift
apple-silicon
speech-recognition
voice-activated
zoom
open-source
offline-first
productivity
```

---

## 3. Recommended `README.md` Outline

Structure `README.md` so visitors immediately understand what NotchFlow solves, see the app under a notch, and click back to the documentation and DMG download:

1. **Hero Banner / Animated GIF & Quick Badges**
   - Full-width banner image or short looping GIF showing NotchFlow docked beneath a MacBook Pro notch with live orange active-word highlighting.
   - Shields.io badges: macOS 14+, Swift 6.0, Apple Silicon (M1–M4), 100% On-Device, MIT License, and Website (`https://notchflow.vercel.app/`).
   - Direct link bar:
     `Download v1.0.0 DMG (131 MB)` | `Website & Live Demo` | `Documentation` | `FAQ`

2. **What NotchFlow Solves (2-sentence summary)**
   - Docks directly underneath the MacBook camera notch (or top-center on external monitors) so you look toward the lens while speaking.
   - Follows your voice locally using Apple Speech with zero cloud audio uploads or subscriptions.

3. **Key Capabilities**
   - Hardware notch alignment (`NSScreen.safeAreaInsets`) & top-center fallback
   - Voice-activated speech sync with automatic pause + lookahead recovery
   - Idle Auto-Shrink (2-line glance bar when cursor leaves) & hover expand
   - Live border/corner resizing (`380 pt – 950 pt` wide, `180 pt – 650 pt` tall)
   - Import `.txt`, `.md`, and `.pdf` scripts cleanly
   - Pure Black (`#000000`) & Studio White themes + horizontal Mirror Mode

4. **Installation Options**
   - **Direct DMG (`v1.0.0`, 131 MB):** Link to GitHub Releases (`NotchFlow-Installer.dmg`), drag to `/Applications`.
   - **Build from Source:** `git clone`, `./build.sh release`, `./build.sh package`, `./build.sh dmg`.
   - *(Optional once published)*: Homebrew Cask command `brew install --cask notchflow`.

5. **Quick FAQ**
   - Does it work on Macs without a notch or external screens? (Yes — anchors top-center.)
   - Does audio leave my Mac? (No — 100% on-device via Apple Speech.)
   - Minimum macOS & hardware? (Apple Silicon M1–M4, macOS 14+.)

6. **Use-Case Guides & Links Back to `notchflow.vercel.app`**
   - [Notch Teleprompter for Mac](https://notchflow.vercel.app/notch-teleprompter)
   - [Voice-Activated Teleprompter Sync](https://notchflow.vercel.app/voice-activated-teleprompter-mac)
   - [Teleprompter for Zoom & Video Calls](https://notchflow.vercel.app/teleprompter-for-zoom)
   - [Documentation Hub](https://notchflow.vercel.app/docs)

---

## 4. Release Notes Template (Copy for Future Tags)

```markdown
## NotchFlow vX.Y.Z — Release Notes

NotchFlow is a free, open source, speech-synchronized teleprompter anchored under your MacBook camera notch (100% on-device via Apple Speech).

### Download
- **Installer:** `NotchFlow-Installer.dmg` (Apple Silicon Universal, macOS 14+)
- **SHA-256:** `<paste shasum -a 256 dist/NotchFlow-Installer.dmg output here>`
- **Full Documentation:** https://notchflow.vercel.app/docs/installation

### What's New
- **[Feature]:** Clear summary of new capability or UX improvement.
- **[Fix]:** Specific bug fixed (e.g., speech matching edge case or notch geometry on Display Scaling X).
- **[Performance]:** Memory, animation, or speech latency improvements.

### Requirements
- Apple Silicon Mac (M1, M2, M3, or M4)
- macOS 14.0 (Sonoma) or macOS 15.0 (Sequoia) or newer
- Microphone permission (processed strictly on-device)

### Upgrade Notes
Drag the new `NotchFlow.app` from `NotchFlow-Installer.dmg` into `/Applications` and choose **Replace**. Existing dimensions, fonts, and theme preferences are preserved automatically.
```
