# Niclers v0.3 test project

- 4 learning tracks, 30 distinct lessons each (120 total).
- Each lesson separates explanation/example from the mini-test.
- Lesson sequence unlocks progressively after a correct answer.
- Separate Home, Learning, Lesson and Settings screens.
- Bottom navigation and centered hearts counter.
- Local progress/settings stored on device.
- This is a prototype: no account backend, cloud sync, real AI, payments or production VIP.

## Build
`npm install`
`npm run build`
`npx cap add android`
`npx cap sync android`
Then build the Android debug APK from `android/` using Gradle, or use the included GitHub Actions workflow.
