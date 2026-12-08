# Live chat + Support Dashboard setup

Files: chat-widget.js (customer chat), chat-backend.js, chat-config.js, support-dashboard.html (open /support-dashboard.html).

Right now it runs in DEMO mode (chats stay in one browser only). For real chat:

1. https://console.firebase.google.com -> create project -> Add Web app -> copy the config.
2. Build -> Realtime Database -> Create database.
3. Build -> Authentication -> Email/Password -> enable, then add ONE user (your support email + password).
4. Paste the config into chat-config.js (`firebase: {...}`) and set `adminEmail` to that email.
5. Realtime Database -> Rules, paste (replace the email):

{
  "rules": {
    "chats": {
      ".read": "auth != null && auth.token.email == 'support@millennial.example'",
      "$id": {
        ".write": "true",
        ".validate": "$id.matches(/^c[a-z0-9]{8,30}$/)"
      }
    },
    "messages": {
      "$id": {
        ".read": "true",
        ".write": "true"
      }
    }
  }
}

Customers can only access a chat by its random ID (stored in their browser); only your support login can list all chats.
Also add your domain under Authentication -> Settings -> Authorized domains.
Keep support-dashboard.html unlinked from the public menu.
