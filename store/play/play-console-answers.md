# Answers for the Play Console forms

These match EduLab OL 5.0 **as it is built now: sign-in is switched off** (`auth-config.js` is empty), so everything stays on the phone.
If you later fill in `auth-config.js`, use the second Data safety table before you release that version.
You are responsible for the answers you submit, so read each one before you tick it.

Replace `SITE` with the web address where the app is published, for example your GitHub Pages address.

## Create app
| Field | Answer |
|---|---|
| App name | EduLab OL: Maths & Science |
| Default language | English (United Kingdom) – en-GB |
| App or game | App |
| Free or paid | Free (a free app cannot be changed to paid later) |

## Privacy policy
`SITE/privacy.html`. The page must be online before you send the app for review. First put your support email in `auth-config.js` (`contact.email`); the policy must show a way to contact you.

## App access
**All functionality is available without special access.** There is no login to give to the reviewers. If they ask: open the app, choose a language and tap “Study without a profile”.

## Ads
**No**, my app does not contain ads.

## Content rating (IARC)
- Email: your support email. Category: **All other app types** (or Reference, News or Educational if it is offered).
- Violence, fear, sexuality, language, drugs, gambling, crude humour: **No**. The science lessons include human reproduction and body systems as in the O/L textbook, for teaching only. If a question asks about educational or medical content of this kind, answer that truthfully.
- Can users interact or exchange content with each other: **No**
- Shares the user's location with other users: **No**
- Digital purchases: **No**

## Target audience and content
- Age groups: **13–15** and **16–17**. Do not tick any group under 13.
- Could the store listing unintentionally appeal to children under 13? The colourful islands may. **Yes** is the safe answer; Google may then add a “not designed for children” label. It does not stop the release.

## Data safety: version 5.0 (sign-in off)
Does your app collect or share any of the required user data types? **No**.

Google counts data as collected only when it leaves the phone. Names, marks and progress are kept on the phone. Papers a student opens and reports a student shares are handled only on the phone, by the student's own action.

Google then asks nothing more. The app has no account creation, so no account deletion link is needed.

## Data safety: only if you switch on sign-in and backup
Collects data: **Yes**. Encrypted in transit: **Yes**. Users can ask for deletion: **Yes**, `SITE/privacy.html`. Account creation: **Username and password** and **OAuth**.

| Data type | Collected | Shared | Required or optional | Purpose |
|---|---|---|---|---|
| Personal info: Name | Yes | No | Optional | Account management |
| Personal info: Email address | Yes | No | Optional | Account management |
| Personal info: User IDs | Yes | No | Optional | Account management |
| App activity: Other actions (marks and progress) | Yes | No | Optional | App functionality |

The profile can also hold a school, class and district. If backup sends them, add **Personal info: Other info**, Optional, App functionality.

## Other declarations
| Declaration | Answer |
|---|---|
| Advertising ID | No, the app does not use it (the permission is removed in the build) |
| Government app | No. Do not suggest that the app comes from the Ministry of Education, NIE, EPD or the Department of Examinations |
| Financial features | My app doesn't provide any financial features |
| Health | My app does not have any health features |
| News | Not a news app |

## Store settings
Category: **Education**. Contact email: your support email. Website: `SITE`.
