# JARVIS AI – Future-ready HTML/JS + Capacitor starter

## Build a debug APK using GitHub

1. Create a GitHub repository and upload all files from this project, including hidden `.github` folder.
2. Open **Actions** → **Build JARVIS Android APK**.
3. Press **Run workflow** (or push to `main`).
4. Open the completed workflow run and download `jarvis-ai-debug-apk`.
5. Extract the artifact ZIP and install `app-debug.apk` on your Android device.

## Included
- Responsive futuristic assistant UI.
- Text commands and Web Speech API voice input where Android WebView supports it.
- Hindi text-to-speech response.
- Open official web/app links for YouTube, WhatsApp, Gmail, Instagram and Chrome.
- Gemini API text chat (user enters key locally).
- Permission request prototypes for microphone, camera and location using browser APIs.
- Android manifest declarations for internet, microphone, camera, location, contacts and notification permission.
- GitHub Actions APK build.

## Important: permission declarations are not feature implementations
Android permissions are requested at runtime only when the matching feature is used. This starter does not yet implement native contacts reading, notification listener, background wake-word, call placement, SMS sending, WhatsApp message sending, Gmail OAuth, or accessibility automation.

- Calls should use the Android dialer (`ACTION_DIAL`) and show a confirmation step; this normally avoids requesting direct call permission.
- SMS should use the system SMS composer (`ACTION_SENDTO`) with a preview and confirmation, rather than silently sending.
- Gmail requires Google OAuth and Gmail API scopes.
- WhatsApp workflows should use supported share/deep links; arbitrary private chat automation is not guaranteed or endorsed.
- Accessibility services require a separate, clearly disclosed user-enabled service and must not be used to bypass app security or user consent.
- Android notification access requires the user to enable Notification Access in system settings.
- Background microphone/wake-word operation has strict Android foreground-service, privacy-indicator, battery and store-policy requirements.

Do not request every permission at install or ask for permissions unrelated to an active feature. Android and Google Play may restrict SMS, call-log, accessibility and background microphone use.

## Gemini API key
The key is stored in localStorage for this prototype. Do not commit keys to GitHub or distribute an APK containing your personal key. For a production app, move AI requests behind a secure backend with authentication and rate limits.

## Future modules (recommended order)
1. Native voice recognition with Hindi/English selector.
2. Contacts picker and dialer intent.
3. SMS composer with preview.
4. Gmail OAuth integration.
5. WhatsApp share sheet/deep-link workflow.
6. Notification access module with clear disclosure.
7. Optional accessibility service for narrow, user-authorized UI assistance.
8. Foreground voice service only after privacy, battery and Android policy review.
9. Command history, local preferences, offline commands and update channel.
