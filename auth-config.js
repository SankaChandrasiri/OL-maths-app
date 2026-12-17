/* Sign-in settings for EduLab OL.
   Leave a value empty to switch that option off; the app then works with on-device profiles only.
   These are public client IDs, not secrets. See docs/sign-in-setup.md for how to get them. */
window.EDULAB_AUTH = {
  google: {
    webClientId: '',   // OAuth client ID of type "Web application" (used by the website and by Android)
    iOSClientId: ''    // OAuth client ID of type "iOS" (bundle ID lk.olapp.maths)
  },
  apple: {
    ios: false,        // set to true after adding "Sign in with Apple" in Xcode (Signing & Capabilities)
    clientId: '',      // Services ID for the website, e.g. lk.olapp.maths.web (the iOS app needs nothing here)
    redirectUrl: ''    // the website address registered with that Services ID, e.g. https://you.github.io/OL-maths-app/
  },
  contact: {
    email: ''         // where students and parents can send privacy questions and deletion requests (shown in the privacy notice)
  },
  firebase: {
    apiKey: '',        // Firebase project settings → Web API key. With apiKey and projectId set,
    projectId: ''      // progress is backed up to the student's account and restored on any device.
  }
};
