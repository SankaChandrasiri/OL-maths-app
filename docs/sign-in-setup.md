# Turning on Google and Apple sign-in

EduLab OL Maths works without any accounts: students make profiles on the device. Sign-in with Google or Apple is ready in the code, but it stays hidden until you add your own IDs to `auth-config.js`. These IDs are public client IDs, not passwords, so they can go in the repository.

What students get when it is on:

- **Continue with Google** on the website, Android and iOS.
- **Continue with Apple** on iOS and on the website. Apple sign-in on Android needs a server, so it is not offered there.
- **Backup** of each signed-in student's details, progress, timetable and paper results to their account, if you also set up Firebase (step 2). A student can sign in on another phone or computer and carry on. **Disconnect** (in *My details*) deletes the backup.

You need:

- a Google account (free);
- an Apple Developer account (USD 99 a year) for anything on iPhone or Sign in with Apple.

---

## 1. Create a Firebase project

Firebase is Google's service for sign-in and storage, and its free plan is enough for this app.

1. Go to <https://console.firebase.google.com> and choose **Create a project**, for example *EduLab OL Maths*. Google Analytics is not needed.
2. **Build → Authentication → Get started → Sign-in method**:
   - Turn on **Google**. Choose a support email, then **Save**. Open Google again and copy the **Web client ID** from *Web SDK configuration*; this is `google.webClientId`.
   - Turn on **Apple** (only if you will use Apple sign-in; see step 5).
3. **Authentication → Settings → Authorized domains**: add `sankachandrasiri.github.io` (where GitHub Pages publishes the website).
4. **Project settings (gear) → General**: copy the **Web API key** (`firebase.apiKey`) and the **Project ID** (`firebase.projectId`).

## 2. Turn on the backup (Firestore)

1. **Build → Firestore Database → Create database**, in production mode, location `asia-south1` (Mumbai) or any near Sri Lanka.
2. Open the **Rules** tab, replace everything with the contents of `firestore.rules` from this repository, and **Publish**. The rules let each student read and write only their own backup.

Leave `firebase.apiKey` empty if you want sign-in without backup.

## 3. Google sign-in for the website

1. Go to <https://console.cloud.google.com/apis/credentials> and pick the same project (Firebase made it).
2. Open the OAuth client called **Web client (auto created by Google Service)**. Under **Authorized JavaScript origins** add `https://sankachandrasiri.github.io` and `http://localhost` (for testing), then **Save**.
3. **OAuth consent screen**: set the app name *EduLab OL Maths*, a support email, the logo, and a link to your privacy policy. Then publish the app (move it from *Testing* to *In production*) so that any Google account can sign in.

## 4. Google sign-in for Android and iOS

**Android**

1. Google checks the key the app is signed with. Make a release key once, on your computer (keep the file and passwords safe; you need the same key for every Play Store update):
   ```
   keytool -genkeypair -v -keystore edulab-release.jks -alias edulab -keyalg RSA -keysize 2048 -validity 10000
   keytool -list -v -keystore edulab-release.jks -alias edulab
   ```
   The second command shows the **SHA-1** fingerprint.
2. In Google Cloud **Credentials → Create credentials → OAuth client ID → Android**: package name `lk.olapp.maths`, and that SHA-1. Nothing from this client goes in `auth-config.js`; Android uses `google.webClientId`.
3. Let GitHub sign the release build. In the repository: **Settings → Secrets and variables → Actions → New repository secret**, and add:
   - `ANDROID_KEYSTORE_BASE64`: the key file as text (`base64 -w0 edulab-release.jks` on Linux, or `certutil -encode` on Windows, without the header lines)
   - `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` (`edulab`), `ANDROID_KEY_PASSWORD`

   The **Build Android app** workflow then also makes a signed release APK and an AAB for the Play Store. Test sign-in with the signed release APK; the debug APK uses a different key, so Google sign-in will not work in it.
4. When the app is on Google Play, open **App integrity → App signing** in Play Console and add Play's **App signing key SHA-1** as another Android OAuth client in Google Cloud, because Play re-signs the app.

**iOS**

1. In Google Cloud **Credentials → Create credentials → OAuth client ID → iOS**: bundle ID `lk.olapp.maths`. Copy its client ID into `google.iOSClientId`.
2. Run `node tools/native-auth.js` (the iOS workflow does this for you). It adds the URL scheme Google needs to the iOS app's `Info.plist`.

## 5. Sign in with Apple

**iOS app**

1. In Xcode, open `ios/App/App.xcworkspace`, select the **App** target, open **Signing & Capabilities**, choose your team, and add **Sign in with Apple** (**+ Capability**).
2. Set `apple.ios` to `true` in `auth-config.js`.
3. For backup: in Firebase **Authentication → Sign-in method → Apple**, turn it on. For iOS-only use, nothing else is needed there.

App Store rule 4.8: an iPhone app that offers Google sign-in must also offer a sign-in option that collects no more than name and email and lets people hide their email; Sign in with Apple meets this. Do this before submitting to the App Store.

**Website (optional)**

1. In <https://developer.apple.com/account/resources/identifiers> create a **Services ID**, for example `lk.olapp.maths.web`, and enable **Sign in with Apple**. Under *Configure*, add the domain `sankachandrasiri.github.io` and the return URL `https://sankachandrasiri.github.io/OL-maths-app/`.
2. Put the Services ID in `apple.clientId` and the return URL in `apple.redirectUrl`.
3. For backup, also fill in the Apple provider in Firebase with that Services ID, your Team ID, a Sign in with Apple key ID and the private key (Firebase shows where each one comes from).

## 6. Fill in `auth-config.js` and publish

```js
window.EDULAB_AUTH = {
  google: { webClientId: '1234…-abcd.apps.googleusercontent.com', iOSClientId: '1234…-ios.apps.googleusercontent.com' },
  apple: { ios: true, clientId: 'lk.olapp.maths.web', redirectUrl: 'https://sankachandrasiri.github.io/OL-maths-app/' },
  firebase: { apiKey: 'AIza…', projectId: 'edulab-ol-maths' }
};
```

Commit and push. The website, Android and iOS builds pick it up.

## Children's privacy

Most users are 15–16 years old. Before you turn on sign-in and backup:

- **Privacy policy.** Publish one, and link it in the consent screen and the stores. It should say what is stored (name, school, class, district, exam year, study progress), where (Google Firebase), why (to restore progress), and how to delete it (*My details → Disconnect*, or *Delete this profile*).
- **Google Play.** Fill in the *Data safety* form, and the *Target audience and content* form for an audience that includes under-18s. Apps for children under 13 fall under Google Play's Families policy.
- **App Store.** Fill in the privacy *nutrition label*. Apple requires that an account can be deleted inside the app (*Disconnect* and *Delete this profile* do this).
- **Sri Lanka.** The Personal Data Protection Act No. 9 of 2022 applies. Ask for a parent's consent for younger students, and do not collect more than the app needs (the app asks only for a name; everything else is optional).
