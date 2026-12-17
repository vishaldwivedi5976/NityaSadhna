# NityaSadhna – A Journey of Devotion

NityaSadhna is a Hindi-first, local-first devotional app built with Expo SDK 54, React Native and TypeScript. The same source runs on Android, iOS and the web. The profile icon at the top right opens favourites, practice history, language, name and daily reminder settings.

## Run locally

Install Node 22 or newer and run `npm ci` in the project directory. Use `npm run web` for a browser preview, `npm run android` for an Android device or emulator, or `npm run ios` on a Mac with Xcode and CocoaPods. Native builds require the corresponding platform SDK.

`npm run typecheck` checks TypeScript. `npm run build` exports the web app to `dist/` with an offline cache. Serve that directory from the root of an HTTPS origin or localhost. Offline browser access starts after the first successful cache installation. Native builds include the devotional text and media in the application bundle.

## Signed Android releases

Run `npx expo prebuild --platform android` if the native project is missing. The Expo plugin adds `scripts/sign-release.gradle` to the app module.

For a new app without an upload key, run `bash scripts/generate-upload-key.sh` once. For an existing app, restore its registered upload key and credentials. Back up both files securely outside the repository before regenerating the Android folder, especially before `expo prebuild --clean`.

The signing script reads these Gradle properties, environment variables or entries in `android/app/credentials.txt`, in that order.

- `NITYASADHNA_UPLOAD_STORE_FILE` points to the PKCS12 keystore. Update the absolute path if you move the project.
- `NITYASADHNA_UPLOAD_STORE_PASSWORD`
- `NITYASADHNA_UPLOAD_KEY_ALIAS` defaults to `nityasadhna-upload` in the generator.
- `NITYASADHNA_UPLOAD_KEY_PASSWORD`

Run `(cd android && ./gradlew :app:assembleRelease :app:bundleRelease)` from the project root. Find the signed files under `android/app/build/outputs/apk/release/` and `android/app/build/outputs/bundle/release/`.

## Practice and content

- Open My Mandir from the Mandir tab or Paths of devotion on Home. Customize Mandir offers 32 idol portraits in eight sections and three shrine backgrounds. Popular Deities links to the same forms as the category rows. Forms of the same deity share a chant counter. These preferences are stored on this device. Mala Jap opens the digital chant counter for the selected deity. Flowers, prasad, incense, the lamp and aarti belong to the current visit. Reset offerings clears them without changing your deity or background.
- The bell, conch and 12-second aarti chimes are mixed from recorded instruments and bundled with the app. Audio works offline. Leaving My Mandir stops playback.
- Home follows the device’s local weekday. The seven-day selector and weekly calendar let the reader explore other days.
- The library contains 14 mantra categories, 12 Hindi aarti editions, 13 related chalisas and nine meditation practices. Mantras include transliteration and meanings. Aarti readings retain the source stanzas and spell out sung refrains for recitation. The Vishnu aarti includes the traditional “तेरा तुझको अर्पण” verse documented by [Vermont Mandir](https://vermontmandir.org/aarti/om-jai-jagdish-hare/).
- The jap counter stores each mantra’s current target and count. Resetting a mala retains the repetitions in daily and lifetime history. Completed meditation sessions appear in the same history.
- The mobile app schedules local daily notifications. Browser reminders run while the tab is open. Optional spoken mantras use the device’s speech synthesizer. Meditation ambience is an original synthesized instrumental loop.
- Favorites, settings, counts and completed sessions are stored on the device with AsyncStorage. Changing the interface language leaves the original devotional text intact.

## Sources and artwork

The ten Nitya texts use its public-domain Devanagari data exports. The Saraswati and Surya texts follow the Amritvaani editions. Every aarti has an individual source link in `src/data/aartis.json`. [Nitya open data](https://getnitya.com/en/about/data/) · [Nitya source notes](https://getnitya.com/en/about/sources/) · [Amritvaani Saraswati](https://amritvaani.in/aarti/saraswati-aarti.php) · [Amritvaani Surya](https://amritvaani.in/aarti/surya-dev-aarti.php)

The related chalisa reader preserves the Hindi verses and section order of the Vedalok editions, with source links stored in `src/data/chalisas.json`. [Vedalok Granth Library](https://www.vedalok.in/granth.html)

The Ganesha reader includes a separately labeled Ganapati Vandana invocation credited to Shri Hari Om Sharan and listed as CC0 by Wikimedia Commons. Other aartis are available as text. [Recording and license](https://commons.wikimedia.org/wiki/File:Aarti_Puja,_Ganpati_Vandana.ogg)

The built-in image generator produced the artwork in `assets/`. The set includes a wide Vishnu temple painting, devotional deity portraits, and practice photographs of a rudraksha mala, a brass diya and riverside meditation. The paintings are devotional illustrations. The generation prompts are recorded in [the artwork notes](assets/ARTWORK.md).
