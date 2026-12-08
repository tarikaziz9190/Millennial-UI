/* Millennial live chat config.
   Leave firebase = null to run in DEMO mode (chat works only inside one browser, for testing).
   For real customer<->support chat, paste your Firebase web config (see FIREBASE-SETUP.md). */
window.MC_CONFIG = {
  firebase: null
  /* firebase: {
       apiKey: "...", authDomain: "...firebaseapp.com",
       databaseURL: "https://YOUR-PROJECT-default-rtdb.firebaseio.com",
       projectId: "...", appId: "..."
     } */,
  adminEmail: "support@millennial.example",   // must match the email in the Firebase rules
  demoPassword: "demo123"                       // used only in DEMO mode
};
