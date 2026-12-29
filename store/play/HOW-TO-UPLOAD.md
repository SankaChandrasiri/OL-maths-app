# How to put EduLab OL on Google Play

## What is in this folder
| File | Where it goes |
|---|---|
| `icon-512.png` | Main store listing → App icon |
| `en/feature-graphic.png` | Main store listing → Feature graphic |
| `en/phone-1.png` … `phone-8.png` | Phone screenshots |
| `en/tablet7-*.png`, `en/tablet10-*.png` | 7-inch and 10-inch tablet screenshots |
| `si/`, `ta/` | The same pictures for the Sinhala and Tamil listings |
| `listing.md` | App name, descriptions and release notes in three languages |
| `play-console-answers.md` | Answers for the App content forms |

To make the pictures again after a change: `node tools/build.js && node tools/pack-web.js && python3 tools/play-assets.py`.

## 1. Signing key (once)
Google Play accepts only a bundle (`.aab`) signed with your own upload key. Make one on a computer that has Java:

```
keytool -genkeypair -v -keystore EduLab-OL-upload-key.jks -alias upload -keyalg RSA -keysize 4096 -validity 10000
```

Keep the `.jks` file and its password in two safe places. Never put them in the repository.

Then add four secrets on GitHub: **Settings → Secrets and variables → Actions → New repository secret**.

| Name | Value |
|---|---|
| `KEYSTORE_BASE64` | the key file as text. Mac or Linux: `base64 -i EduLab-OL-upload-key.jks`. Windows PowerShell: `[Convert]::ToBase64String([IO.File]::ReadAllBytes("EduLab-OL-upload-key.jks"))` |
| `KEYSTORE_PASSWORD` | the password you chose |
| `KEY_PASSWORD` | the same password |
| `KEY_ALIAS` | `upload` |

## 2. Get the file
Run **Actions → Build Android app**. Then open **Releases → Android app (newest build)**:
- `EduLab-OL-<number>.aab`: upload this to Google Play
- `EduLab-OL-<number>.apk`: install it on a phone to test

A file with `test-key` in its name was built without your key. You can install that APK, but Google Play refuses that AAB. Every build gets a higher version number by itself.

## 3. Put the privacy policy online
Google needs a web address for `privacy.html`. Switch on **Settings → Pages → Source: GitHub Actions**, then run **Actions → Publish website**. Put your support email in `auth-config.js` first.

## 4. Play Console
1. **Create app** with the values in `play-console-answers.md`.
2. **Grow users → Store presence → Main store listing**: copy the texts and add the pictures. Under **Manage translations** add Sinhala (si-LK) and Tamil (ta-IN).
3. **Policy → App content**: fill in each form.
4. **Test and release → Testing → Closed testing**: create a release, upload the `.aab`, paste the release notes, add testers. New personal developer accounts must keep a closed test running with at least 12 testers for 14 days in a row before they can ask for production. Check the current rule in Play Console.
5. **Production**: apply for access if asked, then release the same bundle.

The package name `lk.olapp.maths` cannot be changed after the first upload.
